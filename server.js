// SortWise server — zero dependencies, Node 20+.
// Serves the static UI and a tiny JSON API over the classifier + agent.
// Run:  node server.js        (http://localhost:3000)
// Env:  PORT (default 3000)

import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { classify } from './src/classifier.js';
import { handleMessage, getCategoryInfo } from './src/agent.js';
import { computeReport } from './src/report.js';
import { ITEMS } from './src/knowledge.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), 'public');
const PORT = Number(process.env.PORT || 3000);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
};

function send(res, status, body, type = 'application/json; charset=utf-8') {
  const data = Buffer.isBuffer(body)
    ? body
    : typeof body === 'string' ? body : JSON.stringify(body);
  res.writeHead(status, { 'Content-Type': type, 'Content-Length': Buffer.byteLength(data) });
  res.end(data);
}

async function readJson(req) {
  const chunks = [];
  for await (const c of req) chunks.push(c);
  const raw = Buffer.concat(chunks).toString('utf8');
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    return { __badJson: true };
  }
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const path = url.pathname;

    if (req.method === 'GET' && path === '/api/health') {
      return send(res, 200, { ok: true, items: ITEMS.length, name: 'sortwise' });
    }
    if (req.method === 'GET' && path === '/api/categories') {
      return send(res, 200, getCategoryInfo());
    }
    if (req.method === 'POST' && path === '/api/classify') {
      const body = await readJson(req);
      if (body.__badJson) return send(res, 400, { error: 'bad json' });
      return send(res, 200, classify(body.text || ''));
    }
    if (req.method === 'POST' && path === '/api/chat') {
      const body = await readJson(req);
      if (body.__badJson) return send(res, 400, { error: 'bad json' });
      return send(res, 200, handleMessage(body.sessionId || 'default', body.text || ''));
    }
    if (req.method === 'POST' && path === '/api/report') {
      const body = await readJson(req);
      if (body.__badJson) return send(res, 400, { error: 'bad json' });
      return send(res, 200, computeReport(body.entries || []));
    }

    if (req.method === 'GET') {
      const file = path === '/' ? 'index.html' : path.replace(/^\/+/, '');
      if (file.includes('..')) return send(res, 400, { error: 'bad path' }, 'text/plain');
      try {
        const data = await readFile(join(ROOT, file));
        return send(res, 200, data, MIME[extname(file)] || 'application/octet-stream');
      } catch {
        return send(res, 404, 'Not found', 'text/plain; charset=utf-8');
      }
    }

    return send(res, 405, { error: 'method not allowed' });
  } catch (err) {
    console.error(err);
    return send(res, 500, { error: 'internal error' });
  }
});

server.listen(PORT, () => {
  console.log(`SortWise running at http://localhost:${PORT}`);
  console.log(`Knowledge base: ${ITEMS.length} items, 5 categories, 0 API keys.`);
});
