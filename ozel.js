/* Zikr-i Furkan — Ramazan modu, kaza takibi, ezber modu, uyku zamanlayıcısı */
(function(){
if(typeof S==='undefined')return;
const q=s=>document.querySelector(s),E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const gun=(d=new Date())=>d.toLocaleDateString('sv-SE'),p2=n=>String(n).padStart(2,'0');
const mod=(n,f)=>{try{f()}catch(e){console.error('ozel.js:',n,e)}};
S.rmz=S.rmz||{};S.kz=Object.assign({sabah:0,ogle:0,ikindi:0,aksam:0,yatsi:0,vitir:0,oruc:0},S.kz||{});S.kzLog=S.kzLog||{};S.ez=S.ez||{m:0,n:1,a:1,b:0};

/* ---- sekmeler ---- */
const main=q('main'),NEW=[['rmz','🌙 Ramazan'],['kaza','🕋 Kaza Takibi']];
NEW.forEach(t=>{const s=document.createElement('section');s.id='p-'+t[0];s.hidden=true;main.appendChild(s)});
T.splice(T.findIndex(t=>t[0]=='vakit')+1,0,...NEW);
q('#tabs').innerHTML=T.map(t=>`<button data-t="${t[0]}">${t[1]}</button>`).join('');tab('quran');

/* ---- Ramazan ---- */
let CAL=null,CKEY='',timer=0;
/* Hicrî yıl/ay: tarayıcının Ümmü'l-Kurâ takvimi */
function hicri(d=new Date()){const o={};new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{year:'numeric',month:'numeric',day:'numeric'}).formatToParts(d).forEach(p=>{o[p.type]=parseInt(p.value)});return {y:o.year||o.relatedYear,m:o.month,d:o.day}}
async function takvim(){
  const h=hicri(),y=h.m>9?h.y+1:h.y,[c,k]=String(S.city||'Istanbul').split(','),key=[y,c,k].join('|');
  if(CAL&&CKEY==key)return CAL;
  const read=()=>{try{return JSON.parse(localStorage['zf-rmz']||'null')}catch{return null}},old=read();
  if(old&&old.key==key){CAL=old.days;CKEY=key;return CAL}
  const r=await(await fetch(`https://api.aladhan.com/v1/hijriCalendarByCity/${y}/9?city=${encodeURIComponent(c.trim())}&country=${encodeURIComponent((k||'Turkey').trim())}&method=13`)).json();
  if(!Array.isArray(r.data)||!r.data.length)throw Error('takvim yok');
  CAL=r.data.map(x=>{const [d,m,yy]=x.date.gregorian.date.split('-');return {d:`${yy}-${m}-${d}`,i:x.timings.Fajr.slice(0,5),g:x.timings.Sunrise.slice(0,5),o:x.timings.Dhuhr.slice(0,5),k:x.timings.Asr.slice(0,5),a:x.timings.Maghrib.slice(0,5),y:x.timings.Isha.slice(0,5)}});
  CKEY=key;try{localStorage['zf-rmz']=JSON.stringify({key,days:CAL})}catch{}
  return CAL;
}
const kay=n=>{const d=new Date();d.setDate(d.getDate()+n);return gun(d)};
/* Diyanet ilanı bir gün farklıysa kullanıcı kaydırabilir */
const gunler=()=>CAL.map(x=>{const d=new Date(x.d+'T12:00');d.setDate(d.getDate()+(S.rmz.kay||0));return {...x,d:gun(d)}});
const an=(d,t)=>new Date(`${d}T${t}:00`);
function say(ms){const s=Math.max(0,Math.floor(ms/1000));return `${p2(Math.floor(s/3600))}:${p2(Math.floor(s/60)%60)}:${p2(s%60)}`}
function sayac(){
  const el=q('#rmsay');if(!el||q('#p-rmz').hidden){clearInterval(timer);timer=0;return}
  const G=gunler(),now=new Date(),i=G.findIndex(x=>x.d==gun()),first=an(G[0].d,G[0].i);let t,b,alt='';
  if(now<first){const n=Math.ceil((new Date(G[0].d+'T00:00')-now)/864e5);
    if(n>1){t='Ramazan’a kalan';b=n+' gün';alt='İlk oruç: '+new Date(G[0].d+'T12:00').toLocaleDateString('tr-TR',{day:'numeric',month:'long',weekday:'long'})}
    else{t='İlk sahura kalan';b=say(first-now);alt='İmsak '+G[0].i}}
  else if(i<0){t='Ramazan tamamlandı';b='Bayramınız mübarek olsun';}
  else{const im=an(G[i].d,G[i].i),ak=an(G[i].d,G[i].a),nx=G[i+1];
    if(now<im){t='İmsaka kalan';b=say(im-now);alt='Bugün imsak '+G[i].i+' · iftar '+G[i].a}
    else if(now<ak){t='İftara kalan';b=say(ak-now);alt=(i+1)+'. gün · iftar '+G[i].a;el.style.setProperty('--rp',((now-im)/(ak-im)*100)+'%')}
    else if(nx){t='İmsaka kalan';b=say(an(nx.d,nx.i)-now);alt='Yarın imsak '+nx.i}
    else{t='Ramazan’ın son iftarı yapıldı';b='Allah kabul etsin'}}
  el.innerHTML=`<p class="c">${t}</p><div class="rmb">${b}</div>${alt?`<p class="c">${alt}</p>`:''}<div class="pb"><i style="width:var(--rp,0%)"></i></div>`;
}
const DUR={'':'○',t:'✓',k:'✕'};
R.rmz=async()=>{
  const s=q('#p-rmz');s.innerHTML='<p class="c">İmsakiye yükleniyor…</p>';
  try{await takvim()}catch(e){s.innerHTML='<p class="c">İmsakiye alınamadı. İnternet bağlantınızı ve Vakitler bölümündeki şehir adını kontrol edin.</p>';return}
  const G=gunler(),y=G[0].d.slice(0,4),o=S.rmz[y]=S.rmz[y]||{},tut=G.filter(x=>o[x.d]=='t').length,kz=G.filter(x=>o[x.d]=='k').length;
  s.innerHTML=`<article class="card gold noact" id="rmsay"></article>
  <article class="card noact"><p><b>Oruç çizelgem</b></p><p class="small">Tutulan: ${tut} · Kazaya kalan: ${kz} · Kalan gün: ${G.filter(x=>x.d>=gun()).length}</p><div class="pb"><i style="width:${tut/G.length*100}%"></i></div>
  <p class="small">Aşağıdaki listede günün sonundaki düğmeye dokun: ✓ tuttum, ✕ kazaya kaldı, ○ boş. Kazaya kalanlar Kaza Takibi’ne eklenir.</p></article>
  <article class="card noact"><div class="top"><b>${E(String(S.city).split(',')[0].replace(/^Istanbul$/i,'İstanbul'))} imsakiyesi</b><span class="row"><button id="rmics">Takvime ekle</button></span></div>
  <div class="rmt"><div class="h"><span>Gün</span><span>İmsak</span><span>Güneş</span><span>Öğle</span><span>İkindi</span><span>İftar</span><span>Yatsı</span><span></span></div>${G.map((x,i)=>`<div class="${x.d==gun()?'bu':''}"><span><b>${i+1}</b> ${new Date(x.d+'T12:00').toLocaleDateString('tr-TR',{day:'numeric',month:'short'})}</span><b>${x.i}</b><span>${x.g}</span><span>${x.o}</span><span>${x.k}</span><b>${x.a}</b><span>${x.y}</span><button data-or="${x.d}" class="s-${o[x.d]||''}" aria-label="${i+1}. gün oruç durumu" ${x.d>gun()?'disabled':''}>${DUR[o[x.d]||'']}</button></div>`).join('')}</div>
  <p class="small">“Takvime ekle” iftar ve imsak saatlerini 15 dakika öncesinden hatırlatmalı olarak telefonunun takvimine aktarır; uygulama kapalıyken de uyarır.</p>
  <div class="row2">Başlangıç günü Diyanet ilanından farklıysa: <button data-kay="-1">1 gün geri</button><button data-kay="1">1 gün ileri</button>${S.rmz.kay?`<span class="small">Şu an ${S.rmz.kay>0?'+':''}${S.rmz.kay} gün</span>`:''}</div></article>
  <article class="card noact"><p><b>İftar duası</b></p><p class="ar" style="font-size:${S.fs}px">ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ</p><p class="tl">Zehebe’z-zameü ve’btelleti’l-urûku ve sebete’l-ecru inşâallah</p><p class="ml">Susuzluk gitti, damarlar ıslandı ve inşallah sevap kesinleşti.</p><p class="src">Ebû Dâvûd, Savm, 22</p></article>`;
  s.querySelector('.bu')?.scrollIntoView({block:'nearest'});clearInterval(timer);sayac();timer=setInterval(sayac,1000);
};
q('#p-rmz').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.or){const d=b.dataset.or,o=S.rmz[gunler()[0].d.slice(0,4)],v=o[d]||'',n=v==''?'t':v=='t'?'k':'';if(v=='k')S.kz.oruc=Math.max(0,S.kz.oruc-1);if(n=='k')S.kz.oruc++;if(n)o[d]=n;else delete o[d];save();const y=scrollY;R.rmz().then(()=>scrollTo(0,y))}
  if(b.dataset.kay){S.rmz.kay=Math.max(-2,Math.min(2,(S.rmz.kay||0)+ +b.dataset.kay));save();R.rmz()}
  if(b.id=='rmics')ics();
});
function ics(){
  const f=(d,t)=>an(d,t).toISOString().replace(/[-:]|\.\d{3}/g,''),L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Zikr-i Furkan//Imsakiye//TR','X-WR-CALNAME:Ramazan İmsakiyesi'];
  gunler().forEach((x,i)=>[['İftar',x.a],['İmsak',x.i]].forEach(([n,t])=>L.push('BEGIN:VEVENT',`UID:${x.d}-${n=='İftar'?'iftar':'imsak'}@zikrifurkan`,`DTSTAMP:${f(gun(),'00:00')}`,`DTSTART:${f(x.d,t)}`,`DTEND:${f(x.d,t)}`,`SUMMARY:${n} · Ramazan ${i+1}. gün`,'BEGIN:VALARM','ACTION:DISPLAY',`DESCRIPTION:${n} 15 dakika sonra`,'TRIGGER:-PT15M','END:VALARM','END:VEVENT')));
  L.push('END:VCALENDAR');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([L.join('\r\n')],{type:'text/calendar'}));a.download='ramazan-imsakiyesi.ics';document.body.appendChild(a);a.click();a.remove();
}

/* ---- Kaza takibi ---- */
const KN={sabah:'Sabah',ogle:'Öğle',ikindi:'İkindi',aksam:'Akşam',yatsi:'Yatsı',vitir:'Vitir',oruc:'Oruç'};
R.kaza=()=>{
  const nm5=Object.keys(KN).filter(k=>k!='oruc'),top=nm5.reduce((a,k)=>a+S.kz[k],0),b=S.kzLog[gun()]||0,hafta=[...Array(7)].reduce((a,_,i)=>a+(S.kzLog[kay(-i)]||0),0);
  const satir=k=>`<div class="kzr"><span>${KN[k]}</span><b>${S.kz[k]}</b><span class="row"><button data-kz="${k}" data-n="1" aria-label="${KN[k]} borç ekle">+1</button><button class="lis" data-kz="${k}" data-n="-1" ${S.kz[k]?'':'disabled'}>Kıldım</button></span></div>`;
  q('#p-kaza').innerHTML=`<article class="card gold noact"><p><b>Kalan kaza namazı: ${top}</b></p><p class="small">Bugün kılınan: ${b} · Son 7 gün: ${hafta}${hafta>=7&&top?` · Bu hızla yaklaşık ${Math.ceil(top/(hafta/7))} günde biter`:''}</p></article>
  <article class="card noact">${nm5.map(satir).join('')}<div class="row2"><button data-gun="1">Bir günlük borç ekle</button><button class="lis" data-gun="-1" ${top?'':'disabled'}>Bir günlük kaza kıldım</button></div></article>
  <article class="card noact"><p><b>Oruç</b></p>${satir('oruc').replace('Kıldım','Tuttum')}</article>
  <article class="card noact"><p><b>Borcumu hesapla</b></p><p class="small">Kılamadığın süreyi yaz; her vakte aynı sayı eklenir. Hayız ve nifas günlerinde kılınmayan namazların kazası olmaz, o günleri düşerek yaz.</p><div class="row2"><input type="number" id="kzy" min="0" max="80" placeholder="Yıl" inputmode="numeric"><input type="number" id="kza" min="0" max="11" placeholder="Ay" inputmode="numeric"><input type="number" id="kzg" min="0" max="30" placeholder="Gün" inputmode="numeric"><button id="kzh" class="lis">Ekle</button></div><p class="small" id="kzm"></p></article>`;
};
q('#p-kaza').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const log=n=>{S.kzLog[gun()]=(S.kzLog[gun()]||0)+n};
  if(b.dataset.kz){const k=b.dataset.kz,n=+b.dataset.n;S.kz[k]=Math.max(0,S.kz[k]+n);if(n<0&&k!='oruc')log(1)}
  else if(b.dataset.gun){const n=+b.dataset.gun;['sabah','ogle','ikindi','aksam','yatsi','vitir'].forEach(k=>{if(n<0&&S.kz[k])log(1);S.kz[k]=Math.max(0,S.kz[k]+n)})}
  else if(b.id=='kzh'){const v=id=>Math.max(0,Math.floor(+q(id).value||0)),n=Math.round(v('#kzy')*365.25+v('#kza')*30.44+v('#kzg'));if(!n){q('#kzm').textContent='Yıl, ay veya gün yaz.';return}if(!confirm(`Her vakte ${n} kaza eklensin mi?`))return;['sabah','ogle','ikindi','aksam','yatsi','vitir'].forEach(k=>{S.kz[k]+=n})}
  else return;save();R.kaza();
});

/* ---- Ezber modu ve uyku zamanlayıcısı ---- */
mod('ezber',()=>{
  const ek=q('#okud')?.parentElement;if(!ek)return;
  ek.insertAdjacentHTML('beforeend','<button id="ezb">🧠 Ezber modu</button>');
  ek.insertAdjacentHTML('afterend',`<article class="card noact" id="ezp" hidden><p><b>Ezber modu</b></p><div class="row2">Âyet <input type="number" id="eza" min="1" inputmode="numeric"> – <input type="number" id="ezs" min="1" inputmode="numeric"> her birini <select id="ezn">${[1,2,3,5,7,10].map(n=>`<option value="${n}">${n} kez</option>`).join('')}</select> dinle</div><div class="row2"><button id="ezg" class="lis">▶ Başlat</button><select id="ezm" aria-label="Metni gizle"><option value="0">Metin açık</option><option value="1">Arapça bulanık</option><option value="2">Arapça ve okunuş bulanık</option></select></div><p class="small">Bulanık âyete dokununca açılır. Seçtiğin aralık bitince başa döner.</p></article>`);
  let tek=0,on=0;const ez=S.ez,bl=()=>{document.body.dataset.ez=on?ez.m:0},doldur=()=>{q('#eza').max=q('#ezs').max=A.length;q('#eza').value=Math.min(ez.a||1,A.length||1);q('#ezs').value=Math.min(ez.b||Math.min(5,A.length),A.length||1)};
  q('#ezn').value=ez.n;q('#ezm').value=ez.m;
  q('#ezb').onclick=()=>{on^=1;q('#ezp').hidden=!on;q('#ezb').classList.toggle('lis',!!on);if(on)doldur();else tek=0;bl()};
  q('#ezm').onchange=e=>{ez.m=+e.target.value;save();bl()};q('#ezn').onchange=e=>{ez.n=+e.target.value;save()};
  const oku=()=>{const m=A.length||1;ez.a=Math.max(1,Math.min(m,+q('#eza').value||1));ez.b=Math.max(ez.a,Math.min(m,+q('#ezs').value||ez.a));save()};
  q('#ezg').onclick=()=>{oku();tek=0;play(ez.a-1)};
  q('#ayahs').addEventListener('click',e=>{const c=e.target.closest('.card');if(on&&c&&!e.target.closest('button'))c.classList.toggle('ac')});
  new MutationObserver(()=>{if(on){ez.a=1;ez.b=0;doldur()}}).observe(q('#ayahs'),{childList:true});
  const eski=au.onended;au.onended=()=>{
    if(uy.son&&cur>=A.length-1){uyuBitir();return}
    if(on&&cur>=ez.a-1&&cur<=ez.b-1){if(++tek<ez.n){play(cur);return}tek=0;play(cur>=ez.b-1?ez.a-1:cur+1);return}
    eski()};
});
const uy={t:0,son:0,bit:0};
function uyuBitir(){clearInterval(uy.t);uy.t=0;uy.son=0;stop();const s=q('#uyku');if(s)s.value=''}
mod('uyku',()=>{
  q('#bar').insertAdjacentHTML('beforeend','<select id="uyku" aria-label="Uyku zamanlayıcısı"><option value="">🌙 Uyku</option><option value="10">10 dk</option><option value="20">20 dk</option><option value="30">30 dk</option><option value="45">45 dk</option><option value="60">60 dk</option><option value="s">Sure sonunda</option></select>');
  q('#uyku').onchange=e=>{const v=e.target.value;clearInterval(uy.t);uy.t=0;uy.son=v=='s';if(+v){uy.bit=Date.now()+v*6e4;uy.t=setInterval(()=>{if(Date.now()>=uy.bit)uyuBitir()},1000)}};
  /* ekran kilitliyken zamanlayıcı yavaşlarsa ses olayları da kontrol eder */
  au.addEventListener('timeupdate',()=>{if(uy.t&&Date.now()>=uy.bit)uyuBitir()});
});
/* Ramazan yaklaşınca Kur'an sayfasında kısa hatırlatma */
mod('serit',()=>{const h=hicri();if(h.m!=8&&h.m!=9)return;const b=document.createElement('button');b.id='rmser';b.textContent=h.m==9?'🌙 Ramazan: iftar sayacı ve imsakiye':'🌙 Ramazan yaklaşıyor: imsakiyeyi gör';b.onclick=()=>tab('rmz');q('#p-quran').prepend(b)});
})();
