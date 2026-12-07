// Week 14 lab: a simple HTTP server with only Node.js built-in modules (+ dotenv)
require('dotenv').config();            // load .env first, before reading process.env

const http = require('http');
const path = require('path');
const { promises: fsp } = require('fs');

const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data', 'projects.json');

// small helper so every JSON answer looks the same
function sendJson(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(body, null, 2));
}

const server = http.createServer(async (req, res) => {
  console.log(`${new Date().toLocaleTimeString()}  ${req.method} ${req.url}`);

  // status is set only once in each branch (otherwise ERR_HTTP_HEADERS_SENT)
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Welcome to my Node.js server! Try /time or /data');
  } else if (req.method === 'GET' && req.url === '/time') {
    sendJson(res, 200, { time: new Date().toISOString() });
  } else if (req.method === 'GET' && req.url === '/data') {
    // Bonus: read a JSON file with fs and send it back
    try {
      const text = await fsp.readFile(DATA_FILE, 'utf8');
      sendJson(res, 200, JSON.parse(text));
    } catch (err) {
      console.error('Could not read data file:', err.message);
      sendJson(res, 500, { error: 'Could not read data file' });
    }
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('404 Not Found');
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});