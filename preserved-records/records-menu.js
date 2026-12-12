'use strict';
// The links remain visible when scripts are disabled. The expanded menu sits
// in the page flow so it cannot cover the table or a focused link below.
(() => {
  const menu = document.getElementById('records-menu');
  const button = document.getElementById('records-toggle');
  function setOpen(open) {
    menu.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
  }
  setOpen(false);
  button.hidden = false;
  button.addEventListener('click', () => setOpen(menu.hidden));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !menu.hidden) {
      setOpen(false);
      button.focus();
    }
  });
  document.addEventListener('focusin', event => {
    if (!menu.hidden && event.target !== button && !menu.contains(event.target)) setOpen(false);
  });
})();
