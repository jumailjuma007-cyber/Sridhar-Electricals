const target = await (
  await fetch("http://127.0.0.1:9222/json/new?about:blank", { method: "PUT" })
).json();
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0;
const pending = new Map();
const failed = [];
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) {
    pending.get(m.id).resolve(m.result);
    pending.delete(m.id);
  }
  if (m.method === "Network.responseReceived" && m.params.response.status >= 400) {
    failed.push(`${m.params.response.status} ${m.params.response.url}`);
  }
  if (m.method === "Network.loadingFailed") {
    failed.push(`FAILED ${m.params.errorText} ${m.params.type}`);
  }
};
const send = (method, params = {}) =>
  new Promise((resolve) => {
    pending.set(++id, { resolve });
    ws.send(JSON.stringify({ id, method, params }));
  });

await send("Page.enable");
await send("Network.enable");
await send("Runtime.enable");
await send("Emulation.setDeviceMetricsOverride", {
  width: 390,
  height: 844,
  deviceScaleFactor: 1,
  mobile: true,
});
await send("Page.navigate", { url: "http://localhost:3005/" });
await new Promise((r) => setTimeout(r, 4000));

const info = await send("Runtime.evaluate", {
  expression: `(() => ({
    sheets: document.styleSheets.length,
    links: [...document.querySelectorAll('link[rel="stylesheet"]')].map(l => l.href),
    h1: (() => { const el = document.querySelector('h1'); if (!el) return null; const s = getComputedStyle(el); return { font: s.fontFamily, size: s.fontSize, color: s.color, width: el.getBoundingClientRect().width }; })(),
    bodyBg: getComputedStyle(document.body).backgroundColor,
    classes: document.body.className,
    resources: performance.getEntriesByType('resource').filter(r => r.name.includes('_next')).map(r => ({ name: r.name.split('/').pop(), status: r.responseStatus, duration: Math.round(r.duration) })).slice(-12)
  }))()`,
  returnByValue: true,
});
console.log(JSON.stringify({ info: info.result.value, failed: [...new Set(failed)] }, null, 2));

const shot = await send("Page.captureScreenshot", { format: "png" });
await (await import("node:fs/promises")).writeFile(
  "audit-shots/probe-390.png",
  Buffer.from(shot.data, "base64"),
);
ws.close();
