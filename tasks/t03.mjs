// T-03 reference: inbound-link counter that cannot report a false "safe to delete"
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
export function inboundLinks(root, target) {
  const files = [];
  (function walk(d) { for (const n of readdirSync(d)) { const p = join(d, n); if (statSync(p).isDirectory()) { if (n !== 'node_modules' && n[0] !== '.') walk(p); } else if (n.endsWith('.html')) files.push(p); } })(root);
  if (files.length === 0) throw new Error(`Scanned 0 .html files under ${root}; refusing to report 0 links`);
  const re = new RegExp(`href=["'][^"']*\\b${target.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:[?#"'])`);
  const linking = files.filter(f => !f.endsWith('/' + target) && re.test(readFileSync(f, 'utf8')));
  return { scanned: files.length, linking: linking.length };
}
