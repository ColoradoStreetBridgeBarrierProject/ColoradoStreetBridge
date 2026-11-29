'use strict';
// Remember a source's last citing passage in this tab. In-memory returns also
// work within the continuous edition when browser storage is unavailable.
(() => {
  const returns = new Map();
  document.querySelectorAll('.csb-cite').forEach(link => link.addEventListener('click', () => {
    const source = new URL(link.href).hash.slice(1);
    const passage = location.pathname + '#' + link.id;
    returns.set(source, passage);
    try { sessionStorage.setItem('csb-paper-return:' + source, passage); } catch {}
  }));
  function updateReturn() {
    document.querySelectorAll('[data-return-to-passage]').forEach(link => { link.hidden = true; });
    const source = document.getElementById(location.hash.slice(1));
    if (!source?.classList.contains('csb-source')) return;
    let expected = returns.get(source.id);
    // Preserve return behavior for citation URLs shared before this update.
    const query = new URLSearchParams(location.search);
    const from = query.get('from'), cite = query.get('cite');
    if (!expected && from && cite && /^citation-[a-z0-9-]+$/.test(cite)) {
      const url = new URL('../../paper/' + (from === 'opening' ? '' : from + '/') + '#' + cite, location.href);
      expected = url.pathname + url.hash;
    } else if (!expected) {
      try { expected = sessionStorage.getItem('csb-paper-return:' + source.id); } catch {}
    }
    if (!expected) return;
    const link = Array.from(source.querySelectorAll('[data-citation-return]')).find(a => {
      const url = new URL(a.href); return url.pathname + url.hash === expected;
    });
    if (!link) return;
    const back = source.querySelector('[data-return-to-passage]');
    back.setAttribute('href', link.getAttribute('href'));
    back.hidden = false;
  }
  updateReturn();
  addEventListener('hashchange', updateReturn);
  addEventListener('pageshow', updateReturn);
})();
