const http = require('http');
const fs = require('fs');
const path = require('path');

const root = __dirname;
const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.mov': 'video/quicktime',
  '.heic': 'image/heic',
  '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json',
};

http.createServer((request, response) => {
  let filePath;
  try {
    filePath = path.resolve(root, `.${decodeURIComponent(request.url.split('?')[0])}`);
  } catch {
    response.writeHead(400).end('Bad request');
    return;
  }

  if (filePath !== root && !filePath.startsWith(root + path.sep)) {
    response.writeHead(403).end('Forbidden');
    return;
  }

  fs.stat(filePath, (error, stats) => {
    if (error) {
      response.writeHead(404).end('Not found');
      return;
    }

    if (stats.isDirectory()) filePath = path.join(filePath, 'index.html');
    response.setHeader('Content-Type', mimeTypes[path.extname(filePath).toLowerCase()] || 'application/octet-stream');
    fs.createReadStream(filePath)
      .on('error', () => response.writeHead(404).end('Not found'))
      .pipe(response);
  });
}).listen(8000, '0.0.0.0', () => {
  console.log(`Serving ${root} at http://localhost:8000`);
});
