/* Zikr-i Furkan — mobil yardımcıları (mobil.js)
   Var olan yapıya dokunmadan: ☰ Bölümler menüsü, etkin sekmeyi görünür kaydırma,
   sekme değişince başa dönme, yukarı çık düğmesi, oynatıcı çubuğu yüksekliği. */
(function(){
const q=s=>document.querySelector(s);
const nav=q('#tabs'),bar=q('#bar'),header=q('header');
if(!nav||!header)return;

/* ---- ☰ Bölümler menüsü ---- */
const mb=document.createElement('button');
mb.id='mbtn';mb.type='button';mb.setAttribute('aria-label','Tüm bölümler');
mb.innerHTML='☰ <span class="tx">Bölümler</span>';
header.appendChild(mb);

const sh=document.createElement('div');
sh.id='msheet';sh.hidden=true;
sh.innerHTML='<div class="sh" role="dialog" aria-label="Bölümler"><div class="grip"></div><div class="hd"><b>Bölümler</b><button type="button" id="mclose" aria-label="Kapat">✕</button></div><div class="gr2" id="mgrid"></div></div>';
document.body.appendChild(sh);

const split=t=>{const m=t.trim().match(/^(\S+)\s+(.*)$/);return m&&/\p{Extended_Pictographic}/u.test(m[1])?[m[1],m[2]]:['•',t.trim()]};
function fill(){
  q('#mgrid').innerHTML=[...nav.querySelectorAll('button[data-t]')].map(b=>{
    const [ic,tx]=split(b.textContent);
    return `<button type="button" data-go="${b.dataset.t}" class="${b.classList.contains('on')?'on':''}"><span class="ic">${ic}</span><span>${tx}</span></button>`}).join('');
}
const open=()=>{fill();sh.hidden=false;document.body.style.overflow='hidden'};
const close=()=>{sh.hidden=true;document.body.style.overflow=''};
mb.onclick=open;
sh.addEventListener('click',e=>{
  if(e.target===sh||e.target.closest('#mclose')){close();return}
  const g=e.target.closest('[data-go]');
  if(g){const b=nav.querySelector(`button[data-t="${g.dataset.go}"]`);close();if(b)b.click()}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!sh.hidden)close()});
/* aşağı kaydırarak kapatma */
let sy=null;const box=sh.querySelector('.sh');
box.addEventListener('touchstart',e=>{sy=box.scrollTop<=0?e.touches[0].clientY:null},{passive:true});
box.addEventListener('touchend',e=>{if(sy!=null&&e.changedTouches[0].clientY-sy>70)close();sy=null},{passive:true});

/* ---- sekme değişince: etkin sekmeyi görünür yap, sayfanın başına dön ---- */
let last=null;
function onTab(){
  const on=nav.querySelector('button.on');if(!on)return;
  const id=on.dataset.t;
  const nl=nav.getBoundingClientRect(),bl=on.getBoundingClientRect();
  if(bl.left<nl.left+10||bl.right>nl.right-10)nav.scrollTo({left:on.offsetLeft-nav.clientWidth/2+on.offsetWidth/2,behavior:'smooth'});
  if(last&&last!==id){const top=nav.offsetTop;if(window.scrollY>top)window.scrollTo({top:top,behavior:'auto'})}
  last=id;sizeBar();
}
new MutationObserver(onTab).observe(nav,{subtree:true,attributes:true,attributeFilter:['class'],childList:true});
onTab();

/* ---- alt oynatıcı yüksekliği → içerik altında boşluk ---- */
function sizeBar(){
  if(!bar)return;
  const vis=!bar.hidden&&getComputedStyle(bar).display!=='none';
  document.body.classList.toggle('has-bar',vis);
  if(vis)document.documentElement.style.setProperty('--barh',bar.offsetHeight+'px');
}
if(bar){
  new MutationObserver(sizeBar).observe(bar,{attributes:true,attributeFilter:['hidden']});
  if('ResizeObserver' in window)new ResizeObserver(sizeBar).observe(bar);
}
window.addEventListener('resize',sizeBar);
sizeBar();

/* ---- yukarı çık ---- */
const tt=document.createElement('button');
tt.id='totop';tt.type='button';tt.setAttribute('aria-label','Yukarı çık');tt.textContent='↑';
document.body.appendChild(tt);
tt.onclick=()=>window.scrollTo({top:0,behavior:'smooth'});
let tk=0;
window.addEventListener('scroll',()=>{if(tk)return;tk=requestAnimationFrame(()=>{tk=0;tt.classList.toggle('show',window.scrollY>window.innerHeight*1.2)})},{passive:true});

})();
