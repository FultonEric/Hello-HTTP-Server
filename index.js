// Require the http module
const http = require('http');

// Define port
const PORT = 8080;

// Create the server
const server = http.createServer((req, res) => {
  // Log each request path
  console.log(`Request received: ${req.url}`);

  // Set response headers
  res.writeHead(200, { 'Content-Type': 'text/html' });

  // Send a simple HTML response
  res.end(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Hello World</title>
      </head>
      <body>
        Hello World
      </body>
    </html>
  `);
});

// Start listening
server.listen(PORT, () => {
  console.log(`Server is listening on http://localhost:${PORT}`);
});