/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║   FRCRCE Library — server.js                                     ║
 * ║   Node.js Local Development Server                               ║
 * ║                                                                  ║
 * ║   Usage:  node server.js                                         ║
 * ║   Visit:  http://localhost:3000                                  ║
 * ║                                                                  ║
 * ║   For production: deploy the root folder to GitHub Pages.        ║
 * ║   (index.html, style.css, app.js, frcrce-logo.png)              ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

const http = require('http');
const fs   = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

// MIME types map
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css':  'text/css; charset=utf-8',
  '.js':   'application/javascript; charset=utf-8',
  '.json': 'application/json',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif':  'image/gif',
  '.svg':  'image/svg+xml',
  '.ico':  'image/x-icon',
  '.woff': 'font/woff',
  '.woff2':'font/woff2',
  '.ttf':  'font/ttf',
  '.pdf':  'application/pdf',
};

// Serve files from the current directory (same folder as server.js)
const ROOT = __dirname;

const server = http.createServer((req, res) => {
  // Normalize URL — strip query string
  let urlPath = req.url.split('?')[0];

  // Default to index.html
  if (urlPath === '/' || urlPath === '') urlPath = '/index.html';

  const filePath = path.join(ROOT, urlPath);

  // Security: prevent directory traversal
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403);
    res.end('403 Forbidden');
    return;
  }

  // Check file exists
  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      // Fallback to index.html for SPA routing
      const indexPath = path.join(ROOT, 'index.html');
      fs.readFile(indexPath, (err2, data) => {
        if (err2) {
          res.writeHead(404);
          res.end('404 Not Found');
          return;
        }
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(data);
      });
      return;
    }

    const ext  = path.extname(filePath).toLowerCase();
    const mime = MIME[ext] || 'application/octet-stream';

    fs.readFile(filePath, (err2, data) => {
      if (err2) {
        res.writeHead(500);
        res.end('500 Internal Server Error');
        return;
      }
      res.writeHead(200, {
        'Content-Type':  mime,
        'Content-Length': data.length,
        'Cache-Control': 'no-cache',
      });
      res.end(data);
    });
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log('');
  console.log('  ╔════════════════════════════════════════════╗');
  console.log('  ║   📚  FRCRCE Library — Dev Server          ║');
  console.log(`  ║   🌐  http://localhost:${PORT}                 ║`);
  console.log('  ║   Fr. Conceicao Rodrigues College Of Engg  ║');
  console.log('  ╚════════════════════════════════════════════╝');
  console.log('');
  console.log('  Serving from:', ROOT);
  console.log('  Press Ctrl+C to stop.\n');
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`❌  Port ${PORT} is already in use. Try: PORT=3001 node server.js`);
  } else {
    console.error('Server error:', err);
  }
  process.exit(1);
});
