import http from "node:http";

const server = http.createServer(async function (request, response) {
  const headers = {...request.headers};
  /** @type {Record<string, string>} */
  const headersSorted = {};
  for (const key of Object.keys(headers).sort()) {
    headersSorted[key] = String(headers[key] || "");
  }

  response.writeHead(200, { "Content-Type": "text/html" });
  response.end(
    "<!doctypehtml><meta charset=utf8><title>Smol Bean Server</title><pre><code>" +
    JSON.stringify(headersSorted, undefined, 2) +
    "</code></pre>\n"
  );
});

const port = process.env.PORT || 3000;

server.listen(port, function () {
  console.log('Server running at http://localhost:' + port + '/');
});
