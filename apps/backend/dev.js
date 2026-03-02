const http = require("http");
const server = http.createServer((req, res) => {
  res.writeHead(200);
  res.end("backend ok");
});
server.listen(3001, () => {
  console.log("Backend dev server running on http://localhost:3001");
});
