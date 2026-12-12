'use strict';
// Print the supporting records, then restore the reader's disclosure choices.
(() => {
  let closedBeforePrint=null;
  let currentView=false;
  document.getElementById('site-title')?.addEventListener('click',event=>{
    if(event.defaultPrevented||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||event.button>0)return;
    const button=event.target.closest('button[data-print]');
    if(!button)return;
    currentView=button.dataset.print==='current';
    window.print();
  });
  addEventListener('beforeprint',()=>{
    if(currentView){
      document.documentElement.classList.add('print-current');
      return;
    }
    if(closedBeforePrint)return;
    closedBeforePrint=[...document.querySelectorAll('details:not([open])')];
    closedBeforePrint.forEach(detail=>{detail.open=true;});
  });
  addEventListener('afterprint',()=>{
    if(currentView){
      document.documentElement.classList.remove('print-current');
      currentView=false;
      return;
    }
    if(!closedBeforePrint)return;
    closedBeforePrint.forEach(detail=>{detail.open=false;});
    closedBeforePrint=null;
  });
})();
