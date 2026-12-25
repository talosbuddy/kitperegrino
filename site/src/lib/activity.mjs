// Solo hay receptor en las pruebas. No se conecta a servicios ni guarda datos.
// Las calculadoras confirman aquí los resultados que un clic no demuestra.
const listeners = new WeakMap();

export function outcome(doc, action) {
  listeners.get(doc)?.(action);
}

// Activación explícita. Los dos inventarios proceden de datos estáticos del
// sitio, nunca de los campos, el historial ni la dirección de la visita.
export function observe(doc, { pages, products, receive }) {
  if (listeners.has(doc) || doc.prerendering || typeof receive !== 'function') return;
  const canonical = doc.querySelector('link[rel="canonical"]')?.href;
  const page = pages.find(path => canonical === 'https://kitperegrino.com' + path);
  if (!page) return;

  const shops = new Map(products.flatMap(p => p.options.map(v =>
    [v.url, p.id === 'saco' ? 'saco_' + v.key : p.id])));
  const results = new Set(['kit_copy', 'kit_manual', 'pack_save', 'pack_load', 'pack_file',
    'pack_print', 'pack_compare', 'pack_add', 'budget_complete', 'budget_compare']);
  const milestones = new Set(['kit_change', 'pack_change', 'budget_start', 'budget_complete', 'budget_compare']);
  const done = new Set();

  function emit(action, placement = '', category = '') {
    if (milestones.has(action)) {
      if (done.has(action)) return;
      done.add(action);
    }
    try {
      // Un único objeto de etiquetas cerradas. Ni el evento de origen ni el DOM.
      receive(Object.freeze({ page, action, placement, category }))?.catch?.(() => {});
    } catch { /* Una incidencia en el receptor no debe interrumpir el cálculo. */ }
  }

  function link(event) {
    if (event.defaultPrevented || (event.type === 'auxclick' ? event.button !== 1 : event.button !== 0)) return;
    const a = event.target.closest?.('a[href]');
    if (!a || a.closest('[hidden]')) return;
    const area = a.closest('#kit-links') ? 'list' : a.closest('#kit') ? 'kit'
      : a.closest('#kp-calc') ? 'pack' : a.closest('.cover') ? 'cover'
      : a.closest('header') ? 'header' : a.closest('footer') ? 'footer' : 'content';
    const category = shops.get(a.href);
    if (category) return emit('shop_click', area, category);
    if (a.hostname === 'www.amazon.es' && a.relList.contains('sponsored') && a.matches('.see')) {
      return emit('affiliate_click', area);
    }
    if (a.origin !== doc.location.origin) return;
    if (a.pathname === '/recursos/prueba-de-secado.pdf') return emit('sheet_request', area);
    const chart = /^\/recursos\/llegadas-y-noches-2026-11-(horizontal|vertical)\.png$/.exec(a.pathname);
    if (chart) return emit('chart_request', area, chart[1]);
    if (a.pathname === '/' && (a.hash === '#kit' || a.hash.startsWith('#kit-') || a.hash.startsWith('#kit1-'))) return emit('kit_link', area);
    if (a.id === 'kit-pack') return emit('kit_to_pack', area);
    if (a.id === 'kit-budget') return emit('kit_to_budget', area);
    if (a.id === 'kp-budget') return emit('pack_to_budget', area);
    if (a.pathname === page || !pages.includes(a.pathname)) return;
    const destination = a.pathname === '/calculadora-peso-mochila/' ? 'pack'
      : a.pathname === '/calculadora-presupuesto-camino/' ? 'budget' : 'page';
    emit('internal_link', area, destination);
  }

  function edit(event) {
    const field = event.target;
    if (field.closest('#kit') && field.matches('select, input[type="radio"]')) emit('kit_change');
    if (field.closest('#kp-calc') && field.matches('.trip input, .trip select, .piece input, .piece select')
      && field.id !== 'kp-bw') emit('pack_change');
    if (field.closest('#kp-pc')) emit('budget_start');
  }

  const accept = name => { if (results.has(name)) emit(name); };
  listeners.set(doc, accept);
  doc.addEventListener('change', edit, true);
  doc.addEventListener('click', link);
  doc.addEventListener('auxclick', link);
  emit('page_view');
  return () => {
    if (listeners.get(doc) !== accept) return;
    listeners.delete(doc);
    doc.removeEventListener('change', edit, true);
    doc.removeEventListener('click', link);
    doc.removeEventListener('auxclick', link);
  };
}
