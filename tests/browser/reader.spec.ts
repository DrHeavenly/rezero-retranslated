import { test, expect } from "@playwright/test";
import { writeFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";

test("entry actions fit the first screen and empty sections stay out of navigation", async ({ page }) => {
  await page.goto("/");
  const action = page.getByRole("link", { name: "Read Arc 7", exact: true });
  await expect(action).toBeVisible();
  const box = await action.boundingBox();
  expect(box!.y + box!.height).toBeLessThan(page.viewportSize()!.height);
  await expect(page.locator('a[href="/about"], a[href="/compare"], a[href="/if"]')).toHaveCount(0);
  await expect(page.getByText("110 chapters + 6 B chapters", { exact: false })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("search opens exact variants and Japanese titles using the keyboard", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Search chapters", exact: true }).click();
  const input = page.getByRole("combobox", { name: "Search chapters" });
  await input.fill("7-54B");
  await expect(page.getByRole("option")).toHaveCount(1);
  await input.press("Enter");
  await expect(page).toHaveURL(/\/arc\/07\/ch054b$/);
  await expect(page.getByRole("link", { name: "This chapter in Japanese" })).toHaveAttribute("href", "https://ncode.syosetu.com/n2267be/560/");
  await page.getByRole("button", { name: "Search chapters", exact: true }).click();
  await input.fill("洗礼");
  await expect(page.getByRole("option")).toHaveCount(1);
  await input.press("Enter");
  await expect(page).toHaveURL(/\/arc\/07\/ch001$/);
});

test("catalog preserves B-chapter order and supports direct jumps", async ({ page }) => {
  await page.goto("/arc/07");
  const hrefs = await page.locator("a.toc-row").evaluateAll((links) => links.map((link) => link.getAttribute("href")));
  expect(hrefs).toHaveLength(116);
  const position = hrefs.indexOf("/arc/07/ch060");
  expect(hrefs.slice(position, position + 8)).toEqual(["/arc/07/ch060", "/arc/07/ch054b", "/arc/07/ch055b", "/arc/07/ch056b", "/arc/07/ch057b", "/arc/07/ch058b", "/arc/07/ch059b", "/arc/07/ch061"]);
  await page.locator("summary").filter({ hasText: "B chapters" }).click();
  await expect(page.locator('a.toc-row[href="/arc/07/ch054b"]')).toBeVisible();
  await page.getByLabel("Jump to chapter").fill("54b");
  await page.getByRole("button", { name: "Go", exact: true }).click();
  await expect(page).toHaveURL(/ch054b$/);
});

test("a saved passage resumes precisely, and only explicit completion marks it read", async ({ page }) => {
  await page.goto("/arc/07/ch001");
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem("rezero-progress-v2") || "{}").chapters?.["/arc/07/ch001"]?.status)).toBe("in-progress");
  const id = await page.locator("[data-passage]").nth(100).getAttribute("id");
  await page.evaluate((id) => {
    const paragraph = document.getElementById(id!)!;
    const line = document.querySelector(".site-header")!.getBoundingClientRect().height + document.querySelector(".reader-bar")!.getBoundingClientRect().height + 16;
    scrollTo({ top: paragraph.getBoundingClientRect().top + scrollY - line + 8, behavior: "instant" });
  }, id);
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem("rezero-progress-v2")!).chapters["/arc/07/ch001"].paragraph)).toBe(id);
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("rezero-progress-v2")!).chapters["/arc/07/ch001"]);
  expect(saved.percent).toBeGreaterThan(0);
  await page.goto("/");
  await page.getByRole("link", { name: /^Resume/ }).click();
  await expect(page).toHaveURL(/resume=1#p-/);
  await expect.poll(() => page.evaluate(({ id, offset }) => {
    const line = document.querySelector(".site-header")!.getBoundingClientRect().height + document.querySelector(".reader-bar")!.getBoundingClientRect().height + 16;
    return Math.abs(document.getElementById(id!)!.getBoundingClientRect().top - (line - offset));
  }, { id, offset: saved.offset })).toBeLessThan(3);
  await page.getByRole("button", { name: "Mark chapter complete", exact: true }).click();
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem("rezero-progress-v2")!).chapters["/arc/07/ch001"].status)).toBe("completed");
  await page.goto("/");
  await expect(page.getByRole("link", { name: /^Resume/ })).toHaveAttribute("href", /ch002\?resume=1/);
  await page.goto("/arc/07");
  await page.getByRole("button", { name: "Unread only", exact: true }).click();
  await expect(page.locator('a.toc-row[href="/arc/07/ch001"]')).toHaveCount(0);
});

test("spoiler preferences cover the catalog, search and next chapter after reload", async ({ page }) => {
  await page.goto("/arc/07");
  await page.getByRole("button", { name: "Hide chapter titles", exact: true }).click();
  await expect(page.locator(".toc-title.spoiler-title").first()).toBeHidden();
  await expect(page.locator(".toc-title.title-fallback").first()).toBeVisible();
  await page.reload();
  await expect(page.locator(".toc-title.spoiler-title").first()).toBeHidden();
  await page.getByRole("button", { name: "Search chapters", exact: true }).click();
  await page.getByRole("combobox").fill("7-54B");
  await expect(page.locator(".opt-title.spoiler-title")).toBeHidden();
  await expect(page.locator(".opt-title.title-fallback")).toBeVisible();
  await page.getByRole("combobox").press("Escape");
  await page.goto("/arc/07/ch001");
  await expect(page.locator(".next-chapter .spoiler-title").first()).toBeHidden();
});

test("reading settings persist and large text fits narrow screens", async ({ page }) => {
  await page.goto("/arc/07/ch001");
  await page.getByRole("button", { name: "Reading settings", exact: true }).click();
  const settings = page.getByRole("dialog", { name: "Reading settings" });
  await settings.getByLabel("Typeface").selectOption("sans");
  await settings.getByLabel("Line spacing").selectOption("2");
  await settings.getByLabel("Column width").selectOption("50");
  await settings.getByRole("combobox", { name: "Theme", exact: true }).selectOption("warm");
  for (let i = 0; i < 10; i++) await settings.getByRole("button", { name: "Larger text" }).click();
  await settings.getByRole("button", { name: "Close", exact: true }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "warm");
  await expect(page.locator("html")).toHaveAttribute("data-reading-font", "sans");
  await expect.poll(() => page.locator(".prose-body").evaluate((element) => getComputedStyle(element).lineHeight === `${parseFloat(getComputedStyle(element).fontSize) * 2}px`)).toBe(true);
  await page.setViewportSize({ width: 320, height: 740 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
});

test("old visits migrate as opened without fabricated completion", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("rezero-read", JSON.stringify(["/arc/07/ch001", "/arc/07/ch002"]));
    localStorage.setItem("rezero-last-read", JSON.stringify({ href: "/arc/07/ch001", title: "Baptism", context: "Arc 7", kindLabel: "Chapter 1" }));
  });
  await page.goto("/");
  await expect(page.getByRole("link", { name: /^Resume/ })).toBeVisible();
  await page.getByRole("link", { name: /^Resume/ }).click();
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem("rezero-progress-v2") || "{}").chapters?.["/arc/07/ch002"]?.status)).toBe("in-progress");
});

test("passage reports copy canonical links without sending to a private repository", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/arc/07/ch001");
  const paragraph = page.locator("[data-passage]").nth(10);
  const id = await paragraph.getAttribute("id");
  await paragraph.evaluate((element) => { const range = document.createRange(); range.selectNodeContents(element); const selection = getSelection()!; selection.removeAllRanges(); selection.addRange(range); });
  await page.getByRole("button", { name: "Copy issue report", exact: true }).click();
  await expect(page.getByText("Issue report copied. Nothing has been sent.")).toBeVisible();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toContain(`https://rezero-retranslated.vercel.app/arc/07/ch001#${id}`);
  expect(copied).toContain("Issue or suggested correction:");
  expect(copied).not.toContain("github.com");
});

test("EPUB exports are valid archives with all chapters in reading order", async ({ request }, info) => {
  for (const mode of ["full", "numbered"]) {
    const response = await request.get(`/arc/07/epub/${mode}`);
    expect(response.ok()).toBe(true);
    expect(response.headers()["content-type"]).toContain("application/epub+zip");
    const path = info.outputPath(`${mode}.epub`);
    await writeFile(path, await response.body());
    execFileSync("python3", ["-c", `import sys, zipfile, xml.etree.ElementTree as ET
with zipfile.ZipFile(sys.argv[1]) as book:
 assert book.namelist()[0] == 'mimetype'
 assert book.getinfo('mimetype').compress_type == 0
 assert book.read('mimetype') == b'application/epub+zip'
 assert book.testzip() is None
 for name in book.namelist():
  if name.endswith(('.xml', '.xhtml', '.opf')): ET.fromstring(book.read(name))
 nav = ET.fromstring(book.read('OEBPS/nav.xhtml'))
 links = [item.attrib['href'] for item in nav.iter('{http://www.w3.org/1999/xhtml}a')]
 assert len(links) == 116
 assert links[links.index('ch060.xhtml')+1] == 'ch054b.xhtml'
 assert links[links.index('ch059b.xhtml')+1] == 'ch061.xhtml'
 if sys.argv[2] == 'numbered': assert 'Baptism' not in book.read('OEBPS/nav.xhtml').decode()
`, path, mode]);
  }
});

test("canonical metadata and feeds use the public domain", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("https://rezero-retranslated.vercel.app/arc/07/ch054b");
  expect(sitemap).not.toContain("/arc/08");
  const feed = await (await request.get("/feed.xml")).text();
  expect(feed).toContain("<rss"); expect(feed).toContain("https://rezero-retranslated.vercel.app/updates");
  const chapter = await (await request.get("/arc/07/ch054b")).text();
  expect(chapter).toContain('rel="canonical" href="https://rezero-retranslated.vercel.app/arc/07/ch054b"');
  expect((await request.get("/opengraph-image")).headers()["content-type"]).toContain("image/png");
});

test("saved arcs read offline and a failed refresh preserves the existing copy", async ({ page, context }) => {
  test.setTimeout(150000);
  await page.goto("/arc/07");
  await page.getByRole("button", { name: "Save arc offline", exact: true }).click();
  await expect(page.getByText("Saved for offline reading.", { exact: true })).toBeVisible({ timeout: 100000 });
  const original = await page.evaluate(async () => (await (await caches.open("rezero-library-v1")).match("/offline/arc/7"))!.json());
  await context.setOffline(true);
  await page.getByRole("button", { name: "Refresh offline copy", exact: true }).click();
  await expect(page.locator(".arc-downloads .utility-status")).not.toContainText(/Saving|Preparing/, { timeout: 25000 });
  const preserved = await page.evaluate(async () => (await (await caches.open("rezero-library-v1")).match("/offline/arc/7"))!.json());
  expect(preserved.cacheName).toBe(original.cacheName);
  await page.goto("/offline");
  await page.getByRole("link", { name: "Arc 7", exact: true }).click();
  await page.locator('a.toc-row[href="/arc/07/ch001"]').click();
  await expect(page.getByRole("heading", { name: "Baptism", exact: true })).toBeVisible();
  await page.getByRole("link", { name: "Next chapter", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Animal Tracking", exact: true })).toBeVisible();
  await context.setOffline(false);
  await page.goto("/offline");
  await page.getByRole("button", { name: "Remove download", exact: true }).click();
  await expect(page.getByText(/No arcs saved yet/)).toBeVisible();
});
