const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#menu');
const closeMenu=()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('open');};
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';if(open)closeMenu();else{nav.classList.add('open');menu.setAttribute('aria-expanded','true');}});
nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus()}});
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 document.documentElement.classList.add('reveal-ready');
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.06});
 document.querySelectorAll('.reveal').forEach(e=>observer.observe(e));
}
