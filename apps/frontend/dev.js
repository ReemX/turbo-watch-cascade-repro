const http = require("http");
const server = http.createServer((req, res) => {
  res.writeHead(200);
  res.end("frontend ok");
});
server.listen(3002, () => {
  console.log("Frontend dev server running on http://localhost:3002");
});
