// Retire the previous offline reader without deleting saved browser data.
self.addEventListener("install", (event) => event.waitUntil(self.skipWaiting()));
self.addEventListener("activate", (event) => event.waitUntil((async () => {
  await self.clients.claim();
  await self.registration.unregister();
})()));
