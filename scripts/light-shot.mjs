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

async function forceLight() {
  await evaluate(`
    (() => {
      localStorage.setItem('se-theme', 'light');
      document.documentElement.classList.remove('dark');
      document.documentElement.style.colorScheme = 'light';
      return document.documentElement.classList.contains('dark');
    })()
  `);
}

// Desktop light
await send("Emulation.setDeviceMetricsOverride", {
  width: 1366,
  height: 900,
  deviceScaleFactor: 1,
  mobile: false,
});
await send("Page.navigate", { url: base });
await sleep(5000);
await forceLight();
await sleep(800);
await shot("light2-nav-desktop");

// Mobile light
await send("Emulation.setDeviceMetricsOverride", {
  width: 390,
  height: 844,
  deviceScaleFactor: 1,
  mobile: true,
});
await send("Page.navigate", { url: base });
await sleep(5000);
await forceLight();
await sleep(800);
await shot("light2-nav-mobile");

console.log("done");
ws.close();
