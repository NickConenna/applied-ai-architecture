import { readdirSync, readFileSync } from 'node:fs'; import { join } from 'node:path';
export function inboundLinks(root, target) { let n = 0, s = 0; for (const f of readdirSync(root).filter(f => f.endsWith('.html'))) { s++; if (f !== target && readFileSync(join(root, f), 'utf8').includes(target)) n++; } return { scanned: s, linking: n }; }
