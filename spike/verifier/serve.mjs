// Static server for the SPIKE-001 verifier page. Exposes only bob's fields.
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';

const dir = new URL('.', import.meta.url);
const state = JSON.parse(readFileSync(new URL('../bot/state.json', dir)));
const pub = JSON.stringify({
  base: state.base,
  roomId: state.roomId,
  bobToken: state.bobToken,
  livekitUrl: 'ws://localhost:4005',
});

const types = { html: 'text/html', js: 'text/javascript', json: 'application/json' };
createServer((req, res) => {
  try {
    if (req.url === '/state.json') {
      res.writeHead(200, { 'content-type': types.json });
      return res.end(pub);
    }
    const path = req.url === '/' ? '/index.html' : req.url;
    const file = path === '/main.js' || path === '/e2ee-worker.js'
      ? new URL(`./dist${path}`, dir)
      : new URL(`.${path}`, dir);
    const ext = path.split('.').pop();
    const body = readFileSync(file);
    res.writeHead(200, { 'content-type': types[ext] ?? 'application/octet-stream' });
    res.end(body);
  } catch {
    if (!res.headersSent) res.writeHead(404);
    res.end('not found');
  }
}).listen(8123, () => console.log('verifier on http://localhost:8123'));
