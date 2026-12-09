export const parseCSV = (t) => t.trim().split(/\r?\n/).map(l => l.split(',').map(f => f.replace(/^"|"$/g, '')));
