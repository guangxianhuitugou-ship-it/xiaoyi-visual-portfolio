/* Native dialogs are present in modern Safari. Keep an accessible overlay for older iOS releases. */
for (const dialog of document.querySelectorAll('dialog')) {
  if (typeof dialog.showModal === 'function') continue;
  dialog.classList.add('dialog-fallback');
  if (!('open' in dialog)) {
    Object.defineProperty(dialog,'open',{get:()=>dialog.hasAttribute('open')});
  }
  dialog.showModal = () => {
    dialog.setAttribute('open','');
    document.body.classList.add('compat-dialog');
    dialog.setAttribute('role','dialog');
    dialog.setAttribute('aria-modal','true');
    dialog.querySelector('button')?.focus();
  };
  dialog.close = value => {
    if (!dialog.open) return;
    dialog.returnValue = value || '';
    dialog.removeAttribute('open');
    document.body.classList.remove('compat-dialog');
    dialog.dispatchEvent(new Event('close'));
  };
  dialog.addEventListener('keydown',event=>{
    if(event.key==='Escape'){event.preventDefault();dialog.close();}
  });
}

