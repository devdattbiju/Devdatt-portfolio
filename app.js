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
const wave=document.querySelector('#wave-path'),display=document.querySelector('#scope-display'),cycles=document.querySelector('#cycles'),play=document.querySelector('#play-wave'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
let shape='sine',phase=0,playing=false,frame=0,lastTime=0;
function draw(){let d='';const count=Number(cycles.value);for(let x=0;x<=800;x+=2){const t=x/800*count*2*Math.PI+phase;let y=shape==='square'?(Math.sin(t)>=0?1:-1):shape==='triangle'?2/Math.PI*Math.asin(Math.sin(t)):Math.sin(t);d+=(x?'L':'M')+x+' '+(160-y*95).toFixed(2);}wave.setAttribute('d',d);display.setAttribute('aria-label',`${shape} waveform demonstration, ${count} cycles`);}
function animate(time){if(!playing)return;phase+=(lastTime?Math.min(time-lastTime,50):0)*.0015;lastTime=time;draw();frame=requestAnimationFrame(animate);}
function stop(){playing=false;cancelAnimationFrame(frame);lastTime=0;play.innerHTML='Play <span aria-hidden="true">▷</span>';play.setAttribute('aria-pressed','false');}
play.addEventListener('click',()=>{if(playing){stop();return;}playing=true;play.innerHTML='Pause <span aria-hidden="true">Ⅱ</span>';play.setAttribute('aria-pressed','true');frame=requestAnimationFrame(animate);});
document.querySelectorAll('[data-wave]').forEach(button=>button.addEventListener('click',()=>{shape=button.dataset.wave;document.querySelectorAll('[data-wave]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));draw();}));
cycles.addEventListener('input',draw);document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});reduced.addEventListener('change',()=>{if(reduced.matches)stop();});draw();
