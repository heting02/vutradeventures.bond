"use strict";
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('#site-nav');
function closeMenu(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape'){const open=toggle.getAttribute('aria-expanded')==='true';closeMenu();if(open)toggle.focus()}});
window.matchMedia('(min-width:761px)').addEventListener('change',closeMenu);
document.querySelector('.copy-email').addEventListener('click',async()=>{const email=document.querySelector('.email').textContent;try{await navigator.clipboard.writeText(email);document.querySelector('.copy-status').textContent='Email copied'}catch{document.querySelector('.copy-status').textContent='Please use the email link above.'}});
