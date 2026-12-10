const target = await (
  await fetch("http://127.0.0.1:9222/json/new?about:blank", { method: "PUT" })
).json();
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0;
const pending = new Map();
const logs = [];
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) {
    pending.get(m.id).resolve(m.result);
    pending.delete(m.id);
  }
  if (m.method === "Runtime.consoleAPICalled" && ["error", "warning"].includes(m.params.type)) {
    logs.push(`${m.params.type}: ${m.params.args.map((a) => a.value ?? a.description).join(" ")}`);
  }
  if (m.method === "Runtime.exceptionThrown") {
    logs.push(`exception: ${m.params.exceptionDetails.text}`);
  }
};
const send = (method, params = {}) =>
  new Promise((resolve) => {
    pending.set(++id, { resolve });
    ws.send(JSON.stringify({ id, method, params }));
  });

await send("Page.enable");
await send("Runtime.enable");
await send("Emulation.setDeviceMetricsOverride", {
  width: 1366,
  height: 900,
  deviceScaleFactor: 1,
  mobile: false,
});
await send("Page.navigate", { url: "http://localhost:3000/" });

for (const wait of [3000, 3000, 4000]) {
  await new Promise((r) => setTimeout(r, wait));
  const info = await send("Runtime.evaluate", {
    expression: `(() => ({
      canvas: document.querySelectorAll('canvas').length,
      spinner: document.querySelectorAll('.animate-spin').length,
      heroPanelText: document.querySelector('.glass-panel')?.innerText?.slice(0, 80) ?? null
    }))()`,
    returnByValue: true,
  });
  console.log(wait, JSON.stringify(info.result.value));
}
console.log("logs:", logs);
ws.close();
