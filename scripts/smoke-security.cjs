const { spawn } = require("child_process");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const base = "http://localhost:3112";

(async () => {
  const srv = spawn("npx", ["next", "start", "-p", "3112"], { shell: true, stdio: "ignore" });
  await wait(6000);
  try {
    const home = await fetch(base + "/");
    console.log("GET /", home.status);
    for (const h of ["content-security-policy", "x-frame-options", "x-content-type-options", "referrer-policy", "permissions-policy", "strict-transport-security", "x-powered-by", "access-control-allow-origin"]) {
      console.log(" ", h, "=>", home.headers.get(h) ?? "(absent)");
    }
    const nf = await fetch(base + "/does-not-exist");
    console.log("404 page:", nf.status, (await nf.text()).includes("Page not found"));

    const post = (body, headers = {}) =>
      fetch(base + "/api/contact", { method: "POST", headers: { "content-type": "application/json", ...headers }, body: JSON.stringify(body) });
    const ok = { topic: "AI project", name: "Smoke", email: "s@example.com", message: "Smoke test message here." };

    console.log("cross-origin POST:", (await post(ok, { origin: "https://evil.example" })).status);
    console.log("bad input:", (await post({ ...ok, email: "x" })).status);
    console.log("GET api:", (await fetch(base + "/api/contact")).status);
    const codes = [];
    for (let i = 0; i < 7; i++) codes.push((await post(ok)).status);
    console.log("7 rapid valid POSTs ->", codes.join(","));
  } finally {
    spawn("taskkill", ["/pid", String(srv.pid), "/T", "/F"], { shell: true, stdio: "ignore" });
  }
})();
