const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, "applications.json");

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(__dirname));

function readApplications() {
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
  } catch {
    return [];
  }
}
function writeApplications(items) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(items, null, 2));
}

app.post("/apply", (req, res) => {
  const { rpName, discord, age, experience, reason } = req.body;
  if (!rpName || !discord || !age || !experience || !reason) {
    return res.status(400).send("എല്ലാ വിവരങ്ങളും പൂരിപ്പിക്കുക. <a href='/'>തിരികെ പോകുക</a>");
  }
  const items = readApplications();
  items.push({
    id: Date.now().toString(),
    rpName: String(rpName).slice(0, 60),
    discord: String(discord).slice(0, 80),
    age: String(age).slice(0, 3),
    experience: String(experience).slice(0, 1200),
    reason: String(reason).slice(0, 1200),
    status: "Pending",
    createdAt: new Date().toISOString()
  });
  writeApplications(items);
  res.send("അപേക്ഷ ലഭിച്ചു! <a href='/'>ഹോം പേജിലേക്ക് മടങ്ങുക</a>");
});

function adminAuth(req, res, next) {
  const user = process.env.ADMIN_USER;
  const pass = process.env.ADMIN_PASSWORD;
  if (!user || !pass) return res.status(503).send("Admin login is not configured.");
  const header = req.headers.authorization || "";
  const token = header.startsWith("Basic ") ? header.slice(6) : "";
  let decoded = "";
  try { decoded = Buffer.from(token, "base64").toString("utf8"); } catch {}
  const expected = `${user}:${pass}`;
  if (decoded !== expected) {
    res.set("WWW-Authenticate", 'Basic realm="KMRP Admin"');
    return res.status(401).send("Admin login required.");
  }
  next();
}

app.get("/admin", adminAuth, (req, res) => {
  const items = readApplications();
  const rows = items.map(x => `<tr><td>${escapeHtml(x.rpName)}</td><td>${escapeHtml(x.discord)}</td><td>${escapeHtml(x.age)}</td><td>${escapeHtml(x.experience)}</td><td>${escapeHtml(x.reason)}</td><td>${escapeHtml(x.status)}</td></tr>`).join("");
  res.send(`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>KMRP Admin</title><style>body{background:#090611;color:#eee;font:15px Arial;padding:20px}h1{color:#c084fc}table{border-collapse:collapse;width:100%}td,th{border:1px solid #59318a;padding:9px;text-align:left;vertical-align:top}th{color:#d8b4fe}</style></head><body><h1>KMRP Applications</h1><p>Submitted applications (newest last).</p><div style="overflow:auto"><table><tr><th>RP Name</th><th>Discord</th><th>Age</th><th>Experience</th><th>Why join?</th><th>Status</th></tr>${rows}</table></div></body></html>`);
});
function escapeHtml(v) {
  return String(v ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
}

app.get("/health", (req, res) => res.send("ok"));
app.listen(PORT, () => console.log(`KMRP site running on ${PORT}`));
