'use strict';
// A saved choice wins. Otherwise follow the system preference, including changes.
(() => {
  const key='csb-reading-theme';
  const media=typeof matchMedia==='function'?matchMedia('(prefers-color-scheme: light)'):null;
  const valid=value=>value==='light'||value==='dark'?value:null;
  const system=()=>media?.matches?'light':'dark';
  const sun='M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z';
  const moon='M20.8 13.6A9 9 0 0 1 10.4 3.2a9 9 0 1 0 10.4 10.4Z';
  function apply(value){
    const light=value==='light';
    document.documentElement.dataset.theme=light?'light':'dark';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content',light?'#f7f8fa':'#0c1420');
    document.querySelectorAll('[data-theme-toggle]').forEach(button=>{
      button.hidden=false;
      button.removeAttribute('aria-pressed');
      const compact=button.hasAttribute?.('data-compact');
      const label=button.querySelector?.('span')||button;
      button.querySelector?.('svg path')?.setAttribute('d',light?moon:sun);
      label.textContent=compact?(light?'Dark':'Light'):(light?'Use dark mode':'Use light mode');
      if(compact)button.setAttribute('aria-label',light?'Use dark mode':'Use light mode');
    });
  }
  let choice=null;
  try{choice=valid(localStorage.getItem(key));}catch{}
  apply(choice||system());
  document.addEventListener('DOMContentLoaded',()=>{
    apply(document.documentElement.dataset.theme);
    document.querySelectorAll('[data-theme-toggle]').forEach(button=>button.addEventListener('click',()=>{
      const value=document.documentElement.dataset.theme==='light'?'dark':'light';
      choice=value;
      apply(value);
      try{localStorage.setItem(key,value);}catch{}
    }));
  });
  addEventListener('storage',event=>{if(event.key===key||event.key===null){choice=valid(event.newValue);apply(choice||system());}});
  media?.addEventListener?.('change',()=>{if(!choice)apply(system());});
})();
