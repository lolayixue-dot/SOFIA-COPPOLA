/* Fade-and-rise on scroll */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

/* Header background after hero */
const bar=document.getElementById('top-bar'),hero=document.querySelector('.hero');
const onScroll=()=>bar.classList.toggle('solid',scrollY>hero.offsetHeight-70);
addEventListener('scroll',onScroll,{passive:true});onScroll();

/* Active nav state */
const links=[...document.querySelectorAll('.menu a')];
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id))}}),{rootMargin:'-45% 0px -50% 0px'});
['projects','biography','collaborations','contact'].forEach(id=>so.observe(document.getElementById(id)));

/* Mobile overlay */
const ov=document.getElementById('overlay'),op=document.getElementById('open');
const set=o=>{ov.classList.toggle('open',o);op.setAttribute('aria-expanded',o);ov.setAttribute('aria-hidden',!o)};
op.onclick=()=>set(true);document.getElementById('close').onclick=()=>set(false);
ov.querySelectorAll('a').forEach(a=>a.onclick=()=>set(false));
addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
