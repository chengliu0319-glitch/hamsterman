{const $=i=>document.getElementById(i),dl=$('pl');
const play=(id,t)=>{const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.title=t;f.referrerPolicy='strict-origin-when-cross-origin';$('fr').replaceChildren(f);$('pt').textContent=t;$('py').href='https://www.youtube.com/watch?v='+id;dl.showModal()};
document.addEventListener('click',e=>{const a=e.target.closest('.ls a');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||!dl.showModal)return;e.preventDefault();play(a.dataset.id,a.querySelector('b').textContent)});
$('cx').onclick=()=>dl.close();dl.addEventListener('close',()=>$('fr').replaceChildren());dl.addEventListener('click',e=>{if(e.target===dl)dl.close()});
const ls=$('ls');if(ls)document.querySelectorAll('.so button').forEach(b=>b.onclick=()=>{const k=b.dataset.s;document.querySelectorAll('.so button').forEach(x=>x.setAttribute('aria-pressed',x===b));ls.append(...[...ls.children].sort((x,y)=>k==='v'?y.dataset.v-x.dataset.v:x.dataset.i-y.dataset.i))});
const c=document.querySelector('.chips'),cu=c&&c.querySelector('[aria-current]');if(cu)c.scrollLeft=cu.offsetLeft-c.clientWidth/2+cu.offsetWidth/2;
if(window.VD){const q=$('q'),n=s=>s.toLowerCase().replace(/猫/g,'貓').replace(/鷄/g,'雞').replace(/台/g,'臺');
const find=()=>{const w=n(q.value).trim().split(/\s+/).filter(Boolean);$('rs').hidden=!w.length;$('gs').hidden=!!w.length;if(!w.length)return;
const r=VD.filter(v=>{const t=n(v[1]+' '+v[2]+' '+v[5]);return w.every(x=>t.includes(x))}).sort((a,b)=>b[6]-a[6]);
$('rh').textContent=r.length?`找到 ${r.length} 部`:'找不到，換個動物名字試試';
$('rl').replaceChildren(...r.map(v=>{const li=document.createElement('li'),a=document.createElement('a'),i=document.createElement('i'),s=document.createElement('span'),b=document.createElement('b'),m=document.createElement('small'),u=document.createElement('u'),e=document.createElement('em');a.href='https://www.youtube.com/watch?v='+v[0];a.dataset.id=v[0];i.className='p';b.textContent=v[1];m.textContent=v[2];e.textContent=v[5];u.append(e,v[3]+'次觀看，'+v[4]);s.append(b);if(v[2])s.append(m);s.append(u);a.append(i,s);li.append(a);return li}))};
q.oninput=find;$('sf').onsubmit=e=>{e.preventDefault();find()};const q0=new URLSearchParams(location.search).get('q');if(q0)q.value=q0;find();
$('rd').onclick=()=>{const v=VD[Math.floor(Math.random()*VD.length)];play(v[0],v[1])}}}
