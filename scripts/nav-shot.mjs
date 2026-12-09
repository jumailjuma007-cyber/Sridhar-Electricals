import { mkdir, writeFile } from "node:fs/promises";

const base = process.argv[2] ?? "http://localhost:3000";
const port = 9222;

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
ws.onmessage = (event) => {
  const message = JSON.parse(event.data);
  if (message.id && pending.has(message.id)) {
    const { resolve, reject } = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) reject(new Error(JSON.stringify(message.error)));
    else resolve(message.result);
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

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
await send("Page.enable");
await send("Runtime.enable");
await mkdir("audit-shots", { recursive: true });

async function shot(name) {
  const res = await send("Page.captureScreenshot", { format: "png" });
  await writeFile(`audit-shots/${name}.png`, Buffer.from(res.data, "base64"));
}

async function viewport(width, height, mobile = false) {
  await send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 1,
    mobile,
  });
}

// Desktop top
await viewport(1366, 900);
await send("Page.navigate", { url: base });
await sleep(3000);
await shot("nav-desktop-top");

// Desktop hover on "Products"
const box = await evaluate(`
  (() => {
    const links = [...document.querySelectorAll('nav[aria-label="Primary Navigation"] a')];
    const el = links.find((a) => a.textContent.trim() === 'Products');
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
  })()
`);
if (box) {
  await send("Input.dispatchMouseEvent", {
    type: "mouseMoved",
    x: box.x,
    y: box.y,
    button: "none",
  });
  await sleep(700);
  await shot("nav-desktop-hover");
}

// Desktop scrolled
await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 5, y: 400, button: "none" });
await evaluate("window.scrollTo(0, 420)");
await sleep(900);
await shot("nav-desktop-scrolled");

// Mobile top
await viewport(390, 844, true);
await send("Page.navigate", { url: base });
await sleep(6000);
await shot("nav-mobile-top");

// Mobile menu open (real pointer click)
const burger = await evaluate(`
  (() => {
    const btn = [...document.querySelectorAll('button')].find((b) => b.getAttribute('aria-label') === 'Open menu');
    if (!btn) return null;
    const r = btn.getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
  })()
`);
if (burger) {
  await send("Input.dispatchMouseEvent", { type: "mousePressed", x: burger.x, y: burger.y, button: "left", clickCount: 1 });
  await send("Input.dispatchMouseEvent", { type: "mouseReleased", x: burger.x, y: burger.y, button: "left", clickCount: 1 });
}
await sleep(900);
await shot("nav-mobile-menu");

// Tablet
await viewport(768, 1024, true);
await send("Page.navigate", { url: base });
await sleep(5000);
await shot("nav-tablet-top");

console.log("done");
ws.close();
