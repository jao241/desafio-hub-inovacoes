const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const port = Number(process.env.PORT || 8000);
const host = process.env.HOST || '127.0.0.1';
const root = __dirname;
const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
};

http.createServer((request, response) => {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  } catch {
    response.writeHead(400).end('Endereço inválido');
    return;
  }

  const relativePath = pathname === '/' ? 'index.html' : pathname.slice(1);
  const allowed = ['index.html', 'style.css', 'script.js'].includes(relativePath)
    || relativePath.startsWith('assets/') || relativePath.startsWith('imagens/');
  const filePath = path.resolve(root, relativePath);
  if (!allowed || !filePath.startsWith(root + path.sep)) {
    response.writeHead(404).end('Arquivo não encontrado');
    return;
  }

  fs.readFile(filePath, (error, contents) => {
    if (error) {
      response.writeHead(404).end('Arquivo não encontrado');
      return;
    }
    const contentType = contentTypes[path.extname(filePath).toLowerCase()] || 'application/octet-stream';
    response.writeHead(200, { 'Content-Type': contentType });
    response.end(contents);
  });
}).listen(port, host, () => {
  console.log(`Servidor disponível em http://${host}:${port}/`);
});
