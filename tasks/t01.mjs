// T-01 reference: webhook on a shared payment account
export function createHandler({ ownedKeys, fulfill, seen = new Set() }) {
  return function handle(event) {
    if (!event || event.type !== 'checkout.session.completed') return { status: 200, action: 'ignored' };
    if (seen.has(event.id)) return { status: 200, action: 'duplicate' };
    const items = (event.data?.object?.line_items || []).filter(i => ownedKeys.has(i.lookup_key));
    seen.add(event.id);
    if (items.length === 0) return { status: 200, action: 'not-ours' };
    fulfill(event.data.object.id, items.map(i => i.lookup_key));
    return { status: 200, action: 'fulfilled' };
  };
}
