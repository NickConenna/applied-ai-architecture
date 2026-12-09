const KNOWN = { ck_core: true };
export function createHandler({ fulfill }) {
  return (event) => { const items = event.data.object.line_items; for (const i of items) if (!KNOWN[i.lookup_key]) return { status: 500, action: 'Unknown payment link' }; fulfill(event.data.object.id, items.map(i => i.lookup_key)); return { status: 200, action: 'fulfilled' }; };
}
