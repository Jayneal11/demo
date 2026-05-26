const http = require("http");
const fs = require("fs");
const path = require("path");
const root = "c:/Users/jayne_2tms3w9/Downloads/elite-barbershop";
const types = { ".html": "text/html", ".css": "text/css", ".js": "application/javascript" };
http.createServer((req, res) => {
  let file = req.url === "/" ? "/index.html" : req.url.split("?")[0];
  file = path.join(root, file);
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); res.end("Not found"); return; }
    res.writeHead(200, { "Content-Type": types[path.extname(file)] || "text/plain" });
    res.end(data);
  });
}).listen(8765, () => console.log("READY http://localhost:8765"));
