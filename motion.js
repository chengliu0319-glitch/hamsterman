{const h=document.documentElement,B=[...document.querySelectorAll('.rest')];
const set=s=>{h.classList.toggle('still',s);B.forEach(b=>b.textContent=s?'叫牠們起來動':'讓牠們休息一下')};
let s=false;try{s=localStorage.getItem('still')==='1'}catch(e){}set(s);
B.forEach(b=>b.onclick=()=>{s=!s;set(s);try{localStorage.setItem('still',s?'1':'0')}catch(e){}});
if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('off',!e.isIntersecting)),{rootMargin:'80px'});document.querySelectorAll('svg').forEach(x=>io.observe(x))}}
