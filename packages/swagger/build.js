const fs = require("fs");
const path = require("path");
const dist = path.join(__dirname, "dist");
fs.mkdirSync(dist, { recursive: true });
fs.writeFileSync(path.join(dist, "index.js"), `module.exports = "${path.basename(__dirname)}-${Date.now()}";`);
console.log(`Built ${path.basename(__dirname)}`);
