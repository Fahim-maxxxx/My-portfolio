const { spawn } = require("child_process");
const http = require("http");

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const get = (path, method = "GET", body) =>
  new Promise((resolve, reject) => {
    const req = http.request(
      { host: "localhost", port: 3111, path, method, headers: body ? { "Content-Type": "application/json" } : {} },
      (res) => {
        let d = "";
        res.on("data", (c) => (d += c));
        res.on("end", () => resolve({ status: res.statusCode, body: d, headers: res.headers }));
      }
    );
    req.on("error", reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });

(async () => {
  const srv = spawn("npx", ["next", "start", "-p", "3111"], { shell: true, stdio: "ignore" });
  await wait(6000);
  try {
    const home = await get("/");
    console.log("GET / ", home.status, "bytes", home.body.length);
    const html = home.body;
    console.log("h1 count:", (html.match(/<h1/g) || []).length);
    console.log("has main landmark:", html.includes('id="main-content"'));
    console.log("has JSON-LD:", html.includes("application/ld+json"));
    console.log("has og:image:", html.includes('property="og:image"'));
    console.log("has canonical:", html.includes('rel="canonical"'));
    console.log("has Download CV (should be false):", html.includes("Download CV"));

    for (const p of ["/robots.txt", "/sitemap.xml", "/assets/fahim.jpg", "/assets/og-portrait.jpg"]) {
      const r = await get(p);
      console.log(p, r.status);
    }

    const bad = await get("/api/contact", "POST", { name: "", email: "x", message: "" });
    console.log("contact invalid ->", bad.status, bad.body);
    const ok = await get("/api/contact", "POST", { topic: "Just saying hello", name: "Test", email: "t@example.com", message: "Hello there, testing." });
    console.log("contact valid (no RESEND key) ->", ok.status, ok.body);

    const links = [...new Set([...html.matchAll(/href="(https?:\/\/[^"]+)"/g)].map((m) => m[1]))].filter((u) => !u.includes("localhost"));
    console.log("External links:", links.length);
    for (const u of links) {
      try {
        const r = await fetch(u, { method: "GET", redirect: "follow", headers: { "User-Agent": "Mozilla/5.0" } });
        console.log(r.status, u);
      } catch (e) {
        console.log("ERR", u, e.message);
      }
    }
  } finally {
    spawn("taskkill", ["/pid", String(srv.pid), "/T", "/F"], { shell: true, stdio: "ignore" });
  }
})();
