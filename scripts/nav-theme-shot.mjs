import { mkdir, writeFile } from "node:fs/promises";

const base = process.argv[2] ?? "http://localhost:3002";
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

async function setTheme(value) {
  await evaluate(`localStorage.setItem('se-theme', ${JSON.stringify(value)})`);
}

// Light desktop
await viewport(1366, 900);
await setTheme("light");
await send("Page.navigate", { url: base });
await sleep(5000);
await shot("light-nav-top");

await evaluate("window.scrollTo(0, 420)");
await sleep(900);
await shot("light-nav-scrolled");

// Light mobile
await viewport(390, 844, true);
await send("Page.navigate", { url: base });
await sleep(5000);
await shot("light-nav-mobile");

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
await shot("light-nav-mobile-menu");

// Dark desktop
await viewport(1366, 900);
await setTheme("dark");
await send("Page.navigate", { url: base });
await sleep(5000);
await shot("dark-nav-top");

// Dark mobile
await viewport(390, 844, true);
await send("Page.navigate", { url: base });
await sleep(4000);
await shot("dark-nav-mobile");

console.log("done");
ws.close();
