import fs from 'fs';
import path from 'path';

export class JsonlSessionStore {
  dir: string;

  constructor(dir = path.join(process.cwd(), 'sessions')) {
    this.dir = dir;
    if (!fs.existsSync(this.dir)) fs.mkdirSync(this.dir, { recursive: true });
  }

  sessionPath(sessionId: string) {
    return path.join(this.dir, `${sessionId}.jsonl`);
  }

  append(sessionId: string, obj: any) {
    const p = this.sessionPath(sessionId);
    const line = JSON.stringify({ ts: new Date().toISOString(), ...obj }) + '\n';
    fs.appendFileSync(p, line);
  }

  readAll(sessionId: string) {
    const p = this.sessionPath(sessionId);
    if (!fs.existsSync(p)) return [];
    const lines = fs.readFileSync(p, 'utf8').split(/\r?\n/).filter(Boolean);
    return lines.map((l) => JSON.parse(l));
  }
}
