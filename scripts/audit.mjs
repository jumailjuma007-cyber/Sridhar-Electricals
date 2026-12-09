/**
 * Local visual/layout audit: drives the installed Chrome over CDP so we can
 * emulate exact viewport widths, scroll to sections, screenshot, and detect
 * horizontal overflow. Not part of the shipped app.
 *
 * Usage: node scripts/audit.mjs http://localhost:3005
 */
import { mkdir, writeFile } from "node:fs/promises";

const base = process.argv[2] ?? "http://localhost:3005";
const port = 9222;
const sizes = [
  { name: "320", width: 320, height: 780 },
  { name: "390", width: 390, height: 844 },
  { name: "768", width: 768, height: 1024 },
  { name: "1024", width: 1024, height: 900 },
  { name: "1366", width: 1366, height: 900 },
  { name: "1920", width: 1920, height: 1080 },
];
const sections = ["top", "about", "showcase", "services", "why-us", "products", "gallery", "contact"];

const target = await (
  await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" })
).json();

const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  ws.onopen = resolve;
  ws.onerror = reject;
});

let nextId = 0;
const pending = new Map();
const consoleErrors = [];

ws.onmessage = (event) => {
  const message = JSON.parse(event.data);
  if (message.id && pending.has(message.id)) {
    const { resolve, reject } = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) reject(new Error(JSON.stringify(message.error)));
    else resolve(message.result);
  }
  if (message.method === "Runtime.exceptionThrown") {
    consoleErrors.push(message.params.exceptionDetails?.text ?? "exception");
  }
  if (message.method === "Log.entryAdded" && message.params.entry.level === "error") {
    consoleErrors.push(message.params.entry.text);
  }
};

function send(method, params = {}) {
  const id = ++nextId;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
}

async function evaluate(expression) {
  const result = await send("Runtime.evaluate", {
    expression,
    returnByValue: true,
    awaitPromise: true,
  });
  return result.result?.value;
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
await send("Page.enable");
await send("Runtime.enable");
await send("Log.enable");
await send("Emulation.setEmulatedMedia", {
  features: [{ name: "prefers-reduced-motion", value: "reduce" }],
});

await mkdir("audit-shots", { recursive: true });
const report = [];

for (const size of sizes) {
  await send("Emulation.setDeviceMetricsOverride", {
    width: size.width,
    height: size.height,
    deviceScaleFactor: 1,
    mobile: size.width < 768,
  });
  await send("Page.navigate", { url: base });
  await sleep(2600);

  const metrics = await evaluate(`
    (() => {
      const vw = document.documentElement.clientWidth;
      const offenders = Array.from(document.querySelectorAll("body *"))
        .map((el) => ({ el, rect: el.getBoundingClientRect() }))
        .filter(({ el, rect }) => rect.width > 0 && rect.right > vw + 1 && getComputedStyle(el).position !== "fixed")
        .slice(0, 8)
        .map(({ el, rect }) => ({
          tag: el.tagName.toLowerCase(),
          cls: String(el.className || "").slice(0, 70),
          w: Math.round(rect.width),
          right: Math.round(rect.right),
        }));
      return {
        viewport: vw,
        scrollWidth: document.documentElement.scrollWidth,
        bodyScrollWidth: document.body.scrollWidth,
        docHeight: document.documentElement.scrollHeight,
        offenders,
      };
    })()
  `);
  report.push({ size: size.name, ...metrics });

  await evaluate("window.scrollTo(0, 0)");
  await sleep(500);
  const shot = await send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: false,
  });
  await writeFile(
    `audit-shots/${size.name}-hero.png`,
    Buffer.from(shot.data, "base64"),
  );

  if (size.name === "390" || size.name === "1366") {
    for (const section of ["about", "showcase", "services", "products", "gallery", "contact"]) {
      await evaluate(`document.getElementById(${JSON.stringify(section)})?.scrollIntoView()`);
      await sleep(700);
      const sectionShot = await send("Page.captureScreenshot", {
        format: "png",
        captureBeyondViewport: false,
      });
      await writeFile(
        `audit-shots/${size.name}-${section}.png`,
        Buffer.from(sectionShot.data, "base64"),
      );
    }
  }
}

await writeFile("audit-shots/report.json", JSON.stringify({ report, consoleErrors }, null, 2));
console.log(JSON.stringify({ report, consoleErrors }, null, 2));
ws.close();
