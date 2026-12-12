const fs = require("fs");
const path = require("path");
const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const errors = [];
for (const [, js] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
  try { new Function(js); } catch (e) { errors.push("JS: " + e.message); }
}
for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) {
  if (!html.includes(`id="${id}"`)) errors.push("Brak sekcji #" + id);
}
if (!html.includes("roblox.com/pl/games/108293879526645")) errors.push("Brak linku do gry");
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log("Strona OK");
