const root=document.documentElement;
const themeButton=document.querySelector('#theme-toggle');
const themeLabel=document.querySelector('#theme-label');
function setTheme(theme){root.dataset.theme=theme;const next=theme==='dark'?'light':'dark';themeButton.setAttribute('aria-label',`Switch to ${next} mode`);themeButton.setAttribute('aria-pressed',String(theme==='dark'));themeLabel.textContent=next==='dark'?'Dark mode':'Light mode';document.querySelector('meta[name="theme-color"]').content=theme==='dark'?'#111111':'#d52620';}
setTheme(root.dataset.theme);
themeButton.addEventListener('click',()=>{const theme=root.dataset.theme==='dark'?'light':'dark';setTheme(theme);try{localStorage.setItem('devdatt-theme',theme)}catch(e){}});
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#main-nav');
function closeMenu(){nav.classList.remove('is-open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';nav.classList.toggle('is-open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('is-open')){closeMenu();menu.focus();}});
