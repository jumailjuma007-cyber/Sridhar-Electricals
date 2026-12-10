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
const evaluate = async (expression) => {
  const r = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
  return r.result?.value;
};

await send("Page.enable");
await send("Runtime.enable");
await send("Emulation.setDeviceMetricsOverride", { width: 1366, height: 900, deviceScaleFactor: 1, mobile: false });
await send("Page.navigate", { url: "http://localhost:3000/" });
await sleep(5000);
await evaluate("window.scrollTo(0, 1400)");
await sleep(1200);
console.log("before:", await evaluate("({ path: location.pathname, y: Math.round(window.scrollY) })"));
await evaluate(`document.querySelector('a[href="/gallery"]').click()`);
await sleep(2500);
console.log("after nav click:", await evaluate("({ path: location.pathname, y: Math.round(window.scrollY) })"));
await evaluate("window.scrollTo(0, 1200)");
await sleep(1000);
await evaluate(`document.querySelector('a[href="/about#why-us"]').click()`);
await sleep(2500);
console.log("hash nav:", await evaluate("({ path: location.pathname, hash: location.hash, y: Math.round(window.scrollY) })"));
ws.close();
