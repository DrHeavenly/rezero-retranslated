/* Explicitly saved, published pages only. Progress stays in browser localStorage. */
const ASSETS = "rezero-assets-v1";
const COMMON = "rezero-common-v1";
const LIBRARY = "rezero-library-v1";
const inFlight = new Map();
const activeArcs = new Set();

async function request(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    let response;
    try { response = await fetch(url, { signal: controller.signal, cache: "reload" }); }
    catch { throw new Error("Could not save the arc. Check your connection and try again."); }
    if (!response.ok || response.redirected) throw new Error("One of the pages could not be saved. Please try again.");
    return response;
  } finally { clearTimeout(timer); }
}

function assetUrl(value) {
  const url = new URL(value, self.location.origin);
  return url.origin === self.location.origin && (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/fonts/")) ? url.href : null;
}

async function saveAsset(value) {
  const url = assetUrl(value);
  if (!url) return;
  if (inFlight.has(url)) return inFlight.get(url);
  const task = (async () => {
    const cache = await caches.open(ASSETS);
    if (await cache.match(url)) return;
    const response = await request(url);
    const css = response.headers.get("content-type")?.includes("text/css") ? await response.clone().text() : "";
    await cache.put(url, response);
    for (const match of css.matchAll(/url\(["']?([^\s"')]+)["']?\)/g)) await saveAsset(new URL(match[1], url).href);
  })();
  inFlight.set(url, task);
  try { await task; } finally { inFlight.delete(url); }
}

async function savePage(path, cache) {
  const response = await request(new URL(path, self.location.origin).href);
  if (!response.headers.get("content-type")?.includes("text/html")) throw new Error("A chapter could not be saved.");
  const html = await response.clone().text();
  await cache.put(path, response);
  await Promise.all([...html.matchAll(/(?:src|href)=["']([^"']+)["']/g)].map((match) => saveAsset(match[1])));
}

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(COMMON);
    await savePage("/offline", cache);
    await savePage("/", cache);
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

self.addEventListener("message", (event) => {
  const data = event.data;
  const port = event.ports[0];
  if (!port || data?.type !== "save-arc") return;
  event.waitUntil((async () => {
    let staging;
    let locked = false;
    try {
      if (!Number.isInteger(data.arc) || data.arc < 1 || data.arc > 99 || !/^[a-f0-9]{12}$/.test(data.version) || !Array.isArray(data.paths) || !data.paths.length || data.paths.length > 1000) throw new Error("Invalid offline chapter list.");
      const prefix = `/arc/${String(data.arc).padStart(2, "0")}`;
      const allowed = new RegExp(`^${prefix}/(?:ch|int)[0-9]+[a-z]?$`);
      const paths = [...new Set([...data.paths, prefix, "/", "/start", "/offline", "/updates"])];
      if (paths.some((path) => typeof path !== "string" || !(allowed.test(path) || [prefix, "/", "/start", "/offline", "/updates"].includes(path)))) throw new Error("Invalid offline chapter path.");
      if (activeArcs.has(data.arc)) throw new Error("This arc is already being saved in another tab.");
      activeArcs.add(data.arc); locked = true;
      staging = `rezero-arc-${data.arc}-${data.version}-${Date.now()}`;
      const cache = await caches.open(staging);
      let cursor = 0, done = 0, failure;
      await Promise.all(Array.from({ length: Math.min(4, paths.length) }, async () => {
        while (cursor < paths.length && !failure) {
          const index = cursor++;
          try {
            await savePage(paths[index], cache);
            port.postMessage({ type: "progress", done: ++done, total: paths.length });
          } catch (error) { failure = error; }
        }
      }));
      if (failure) throw failure;
      const library = await caches.open(LIBRARY);
      await library.put(`/offline/arc/${data.arc}`, new Response(JSON.stringify({ arc: data.arc, name: String(data.name).slice(0, 200), version: data.version, count: data.count, savedAt: new Date().toISOString(), cacheName: staging }), { headers: { "Content-Type": "application/json" } }));
      for (const name of await caches.keys()) if (name.startsWith(`rezero-arc-${data.arc}-`) && name !== staging) await caches.delete(name);
      port.postMessage({ type: "done" });
    } catch (error) {
      if (staging) await caches.delete(staging);
      port.postMessage({ type: "error", message: error instanceof Error ? error.message : "Could not save this arc." });
    } finally { if (locked) activeArcs.delete(data.arc); }
  })());
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin || event.request.method !== "GET") return;
  if (event.request.mode === "navigate") {
    event.respondWith((async () => {
      try { return await fetch(event.request); }
      catch {
        return await caches.match(url.pathname, { ignoreSearch: true }) || await caches.match("/offline") || new Response("Offline. Open a saved arc to keep reading.", { status: 503, headers: { "Content-Type": "text/plain" } });
      }
    })());
  } else if (assetUrl(url.href)) {
    event.respondWith((async () => {
      const cached = await caches.match(event.request);
      if (cached) return cached;
      const response = await fetch(event.request);
      if (response.ok) { const cache = await caches.open(ASSETS); await cache.put(event.request, response.clone()); }
      return response;
    })());
  }
});
