import http from 'http';
import { EventEmitter } from 'events';

export class OpenClawAdapter extends EventEmitter {
  port: number;
  server?: http.Server;

  constructor(port = 4300) {
    super();
    this.port = port;
  }

  start() {
    this.server = http.createServer((req, res) => {
      // Simple health endpoint + handshake for gateway
      if (req.url === '/health') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true }));
        return;
      }

      // Accept basic POST events from OpenClaw gateway
      if (req.method === 'POST' && req.url === '/event') {
        let body = '';
        req.on('data', (chunk) => (body += chunk));
        req.on('end', () => {
          try {
            const data = JSON.parse(body);
            this.emit('event', data);
            res.writeHead(204);
            res.end();
          } catch (e) {
            res.writeHead(400);
            res.end('invalid json');
          }
        });
        return;
      }

      res.writeHead(404);
      res.end();
    });

    this.server.listen(this.port);
    this.emit('started', { port: this.port });
    return this;
  }

  stop() {
    if (this.server) this.server.close();
    this.emit('stopped');
  }
}
