import { writeFile } from "node:fs/promises";

const target = await (
  await fetch("http://127.0.0.1:9222/json/new?about:blank", { method: "PUT" })
).json();
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0;
const pending = new Map();
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) {
    pending.get(m.id).resolve(m.result);
    pending.delete(m.id);
  }
};
const send = (method, params = {}) =>
  new Promise((resolve) => {
    pending.set(++id, { resolve });
    ws.send(JSON.stringify({ id, method, params }));
  });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

await send("Page.enable");
await send("Runtime.enable");

async function snap(name, width, height, scheme) {
  await send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: width < 768,
  });
  await send("Emulation.setEmulatedMedia", {
    features: [
      { name: "prefers-reduced-motion", value: "reduce" },
      { name: "prefers-color-scheme", value: scheme },
    ],
  });
  await send("Page.navigate", { url: "http://localhost:3000/" });
  await sleep(9000);

  const info = await send("Runtime.evaluate", {
    expression: `(() => {
      const canvases = [...document.querySelectorAll('canvas')].map(c => {
        const r = c.getBoundingClientRect();
        return { w: Math.round(r.width), h: Math.round(r.height), top: Math.round(r.top), dpr: c.width };
      });
      return {
        theme: document.documentElement.classList.contains('dark') ? 'dark' : 'light',
        bodyBg: getComputedStyle(document.body).backgroundColor,
        canvases,
        heroH1: getComputedStyle(document.querySelector('h1')).color,
        muted: getComputedStyle(document.querySelector('h1 + p')).color
      };
    })()`,
    returnByValue: true,
  });
  const shot = await send("Page.captureScreenshot", { format: "png" });
  await writeFile(`audit-shots/${name}.png`, Buffer.from(shot.data, "base64"));
  return info.result.value;
}

const light = await snap("light-1366", 1366, 900, "light");
const lightMobile = await snap("light-390", 390, 844, "light");
const dark = await snap("darkwait-1366", 1366, 900, "dark");
console.log(JSON.stringify({ light, lightMobile, dark }, null, 2));
ws.close();
