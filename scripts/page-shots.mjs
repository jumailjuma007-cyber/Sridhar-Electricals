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

await send("Emulation.setDeviceMetricsOverride", {
  width: 1366,
  height: 900,
  deviceScaleFactor: 1,
  mobile: false,
});

const pages = [
  ["/", "page-home"],
  ["/about", "page-about"],
  ["/services", "page-services"],
  ["/products", "page-products"],
  ["/gallery", "page-gallery"],
  ["/contact", "page-contact"],
];

await send("Page.navigate", { url: base });
await sleep(1500);
await evaluate(`
  (() => {
    localStorage.setItem('se-theme', 'light');
    document.documentElement.classList.remove('dark');
    document.documentElement.style.colorScheme = 'light';
  })()
`);

for (const [path, name] of pages) {
  await send("Page.navigate", { url: base + path });
  await sleep(3500);
  await evaluate(`
    (() => {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.colorScheme = 'light';
      window.scrollTo(0, 0);
    })()
  `);
  await sleep(700);
  await shot(`${name}-desktop`);

  if (path === "/") {
    await evaluate(`window.scrollTo(0, 1500)`);
    await sleep(900);
    await shot(`page-home-showcase`);
    await evaluate(`document.getElementById('estimator')?.scrollIntoView()`);
    await sleep(600);
    await shot(`page-home-estimator`);
  }
}

await send("Emulation.setDeviceMetricsOverride", {
  width: 390,
  height: 844,
  deviceScaleFactor: 1,
  mobile: true,
});

for (const [path, name] of pages) {
  await send("Page.navigate", { url: base + path });
  await sleep(2500);
  await evaluate(`
    (() => {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.colorScheme = 'light';
      window.scrollTo(0, 0);
    })()
  `);
  await sleep(600);
  await shot(`${name}-mobile`);
}

console.log("done");
ws.close();
