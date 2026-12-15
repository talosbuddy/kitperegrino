// Solo para enlaces directos de la tienda española. Nada de redirecciones ni carritos.
export function activeStore({ approved, tag } = {}) {
  return approved === true && typeof tag === 'string'
    && /^[a-z0-9][a-z0-9-]*-21$/i.test(tag) && !/^x+-21$/i.test(tag);
}

export function productLink(store, asin, today = new Date().toISOString().slice(0, 10)) {
  if (!activeStore(store) || typeof asin !== 'string' || !/^[A-Z0-9]{10}$/.test(asin)) return null;
  const entry = store.reviewed?.[asin];
  if (!entry || typeof entry.name !== 'string' || !entry.name.trim()) return null;

  // Fecha editorial de la revisión. El build no comprueba existencias.
  const day = entry.reviewedOn;
  if (typeof day !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(day) || day > today) return null;
  const reviewed = new Date(day + 'T00:00:00Z');
  if (Number.isNaN(reviewed.valueOf()) || reviewed.toISOString().slice(0, 10) !== day) return null;

  return {
    name: entry.name.trim(),
    reviewedOn: day,
    href: `https://www.amazon.es/dp/${asin}?tag=${store.tag}`,
  };
}
