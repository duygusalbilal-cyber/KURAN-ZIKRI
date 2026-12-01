/* Zikr-i Furkan ek özellikler: bugün/ruh hâli, ilmihal, tarih, arama, notlar, ilerleme, tema, çevrimdışı, bildirim.
   Ana betikteki (index.html) çalışan yapıya dokunmadan, üstüne ekleme yapar. */
(function(){
if(typeof S==='undefined'||!window.IC){console.warn('ek.js: ana uygulama veya içerik bulunamadı');return}
const IC=window.IC;
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)];
const dk=(d=new Date())=>d.toLocaleDateString('sv-SE');
const hash=s=>{let h=5381;for(const c of s)h=((h<<5)+h+c.charCodeAt(0))|0;return (h>>>0).toString(36)};
const norm=s=>String(s).toLocaleLowerCase('tr').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ı/g,'i').replace(/ğ/g,'g').replace(/ş/g,'s').replace(/ç/g,'c').replace(/ö/g,'o').replace(/ü/g,'u');
const mod=(n,f)=>{try{f()}catch(e){console.error('ek.js modül hatası:',n,e)}};

/* ---------- durum ---------- */
S.pr=S.pr||{};S.pr.read=S.pr.read||{};S.pr.days=S.pr.days||{};S.pr.hatim=S.pr.hatim||0;S.pr.goal=S.pr.goal||{z:100,c:3};
S.seen=S.seen||{};S.th=S.th||'zumrut';
S.pf=Object.assign({moods:[],cats:{ayet:1,hadis:1,nasihat:1,esma:1,sunnet:1},on:0,times:{sabah:'07:30',ogle:'13:00',aksam:'18:30',gece:'22:00'},last:{}},S.pf||{});
const today=()=>{const k=dk();return S.pr.days[k]=S.pr.days[k]||{z:0,c:0,d:0,r:0,a:0}};
const bump=(f,n=1)=>{const d=today();d[f]=(d[f]||0)+n;save()};
document.documentElement.dataset.th=S.th;

const KL={ayet:'Ayet',hadis:'Hadis',tefsir:'Tefsir',bilim:'Bilimsel yorum',tarih:'Tarih',ilmihal:'İlmihal',nasihat:'Nasihat (yorum)',sinir:'Dikkat',dua:'Dua'};
const chip=k=>`<span class="kt k-${k}">${KL[k]||k}</span>`;
const gr=d=>d?`<span class="gr ${/^Sahih/.test(d)?'g-s':/^(Hasen|Makbul)/.test(d)?'g-h':'g-d'}">Derece: ${E(d)}</span>`:'';window.zfGr=gr;

/* dua derecelendirmesi (kaynaklı) */
mod('dua-derece',()=>{
  const G={'Seyyidü’l-İstiğfar':'Sahih','İsm-i Azam duası (1)':'Hasen (Ebû Dâvûd, Tirmizî; âlimler arasında değerlendirme farkı olabilir)','İsm-i Azam duası (2)':'Hasen-sahih (Tirmizî)','Sıkıntı (kerb) duası':'Sahih','Af duası':'Hasen-sahih (Tirmizî)','Koruma duası':'Hasen-sahih (Tirmizî)','Dert ve kederden sığınma':'Sahih','Uykuya girerken':'Sahih'};
  DD.forEach(d=>{if(G[d.t])d.g=G[d.t]});
});

/* ---------- sekmeler ---------- */
const NT=[['ilm','📘 İlmihal'],['tarih','🕌 Tarih'],['ara','🔎 Ara'],['ilr','📈 İlerleme'],['ayar','⚙️ Ayarlar']];
mod('sekmeler',()=>{
  const main=q('main');
  NT.forEach(t=>{if(!q('#p-'+t[0])){const s=document.createElement('section');s.id='p-'+t[0];s.hidden=true;main.appendChild(s)}});
  T.push(...NT);
  q('#tabs').innerHTML=T.map(t=>`<button data-t="${t[0]}">${t[1]}</button>`).join('');
  tab('quran');
});

function pickUnseen(p){const un=p.filter(x=>!S.seen[x.id]);let it;
  if(!un.length){p.forEach(x=>delete S.seen[x.id]);it=p[0]}else it=un[0];
  S.seen[it.id]=1;save();return it}
const SLN={sabah:'🌅 Sabah',ogle:'☀️ Öğle',aksam:'🌇 Akşam',gece:'🌙 Gece'};

/* ---------- Mucizeler (detaylı) ve Hidayet Yolculukları ---------- */
mod('mucizeler',()=>{
  R.muc=()=>{
    const s=q('#p-muc');
    s.innerHTML=`<article class="card noact"><p><b>Nasıl okumalı?</b></p><p>Bu bölümde dört katman ayrı gösterilir: ${chip('ayet')} Kur’an’ın kendisi, ${chip('tefsir')} klasik açıklamalar, ${chip('bilim')} çağdaş bilimsel okumalar ve ${chip('sinir')} yorumların sınırları. Kur’an bir bilim kitabı değil, hidayet kitabıdır. Bilimsel yorumlar zamanla değişebilir; âyetin asıl mesajı değişmez.</p></article><div id="mc"></div><h3 style="color:var(--gold);margin-top:22px">Hidayet yolculukları</h3><p class="small">${E(IC.HIDAYET_NOT)}</p><div id="mh"></div>`;
    day('mc',MUC,async m=>{const e=IC.MUCEK[m[0]]||{};
      return (await ay(m[0],m[1]))+`<div class="bl">${chip('tefsir')}${E(e.tefsir||'Klasik tefsirlerde bu âyet çeşitli biçimlerde yorumlanmıştır.')}</div><div class="bl">${chip('bilim')}${E(m[2])}</div>${e.sinir?`<div class="bl">${chip('sinir')}${E(e.sinir)}</div>`:''}`},'Günün Ayeti: Mucizeler');
    q('#mh').innerHTML=IC.HIDAYET.map(h=>`<details><summary>${E(h.ad)} · ${E(h.unvan)}</summary><p>${E(h.ozet)}</p><div class="it"><b>Kendi anlatımı ve biyografik özetlerde yer alan sebepler</b><br>${h.nedenler.map(x=>'• '+E(x)).join('<br>')}</div><div class="it"><b>Kitapları</b><br>${h.kitaplar.map(E).join('<br>')}</div><div class="it"><b>Kaynaklar</b><br>${h.kaynak.map(E).join('<br>')}</div><p class="small">${chip('tarih')}${E(h.durum)}</p><p class="small">${E(h.uyari)}</p></details>`).join('');
  };
});

/* ---------- Esma: ebced + Kur’an’daki yeri ---------- */
mod('esma',()=>{
  const Y={allah:['2:255'],errahman:['1:3'],errahim:['1:3'],elmelik:['59:23'],elkuddus:['59:23'],esselam:['59:23'],elmumin:['59:23'],elmuheymin:['59:23'],elaziz:['59:23'],elcebbar:['59:23'],elmutekebbir:['59:23'],elhalik:['59:24'],elbari:['59:24'],elmusavvir:['59:24'],elgaffar:['38:66'],elkahhar:['13:16'],elvehhab:['3:8'],errazzak:['51:58'],elfettah:['34:26'],elalim:['2:29'],essemi:['2:127'],elbasir:['17:1'],elhakim:['2:129'],elgafur:['2:173'],elhalim:['2:225'],elazim:['2:255'],elaliyy:['2:255'],elhafiz:['12:64'],elkerim:['82:6'],elvedud:['85:14'],elmecid:['85:15'],elhayy:['2:255'],elkayyum:['2:255'],essamed:['112:2'],elevvel:['57:3'],elahir:['57:3'],ezzahir:['57:3'],elbatin:['57:3'],ennur:['24:35'],ettevvab:['2:37'],elafuvv:['4:43'],errauf:['2:143'],ellatif:['6:103'],elhabir:['6:18'],elvahid:['13:16'],elhak:['22:6'],elvekil:['3:173'],elkaviyy:['22:40'],elveliyy:['42:9'],elhamid:['14:1'],elhadi:['22:54'],elbaki:['55:27'],elvaris:['15:23'],elmetin:['51:58'],elkadir:['2:20'],essehid:['22:17'],errakib:['4:1'],elmucib:['11:61'],elvasi:['2:115'],elkebir:['13:9'],essekur:['35:30']};
  const key=s=>norm(s).replace(/[^a-z]/g,'');
  const esT=i=>{const t=window.IC&&IC.ESMA_T&&IC.ESMA_T[i];return t?`<details class="tfbox"><summary>📖 Tefsir ve açıklama</summary><p>${E(t)}</p><p class="small">${E(IC.ESMA_NOT||'')}</p></details>`:''};
  R.esma=()=>{
    day('es1',ES,async(e,i)=>{
      const b=ebced(AR99[i]);
      let h=`<article class="card gold"><p><b>${i+1}. ${E(e[0])}</b></p><p class="ab">${AR99[i]}</p><p class="hs">${E(e[1])}</p><p class="ex" dir="ltr">Ebced: ${b.p.map(x=>x+'='+AB[x]).join(' + ')} = <b>${b.t}</b></p><p class="ex">Bu ismin ebced değeri <b>${b.t}</b>’dir. Geleneksel anlatımda ebced, zikir sayısını belirlemek için kullanılır. Bu bir gelenek ve yorum meselesidir; âyet veya sahih hadisle sabit bir hüküm değildir.${AR99[i].includes(' ')?' Birleşik isimlerde değer, hesap yöntemine göre değişebilir.':''}</p></article>`;
      const r=Y[key(e[0])];
      h+=esT(i);
      if(r)h+=await ay(r[0],'Kur’an’daki yeri: '+r.join(', '));
      return h;
    },'Günün Esması');
    q('#es3').innerHTML=EBC;
    q('#es2').innerHTML=ES.map((e,i)=>`<div><b>${i+1}. ${E(e[0])}</b>${E(e[1])} · ${ebced(AR99[i]).t}${esT(i)}</div>`).join('');
  };
});

/* ---------- Hadis sekmesi: derece açıklaması ---------- */
mod('hadis',()=>{
  window.hadis=function(){const h=HAD[hi];q('#ht').textContent='“'+h[0]+'”';q('#hsrc').innerHTML='— '+E(h[1])+' '+gr('Sahih')};
  const oh=R.hadis;
  R.hadis=()=>{window.hadis();oh();
    if(!q('#hd-info'))q('#p-hadis').insertAdjacentHTML('beforeend',`<article class="card noact" id="hd-info"><p><b>Hadis dereceleri</b></p><p class="small"><span class="gr g-s">Sahih</span> Senedi kesintisiz, ravileri güvenilir ve hatasız bulunan hadis. <span class="gr g-h">Hasen</span> Sahih derecesine yaklaşan, ravilerinde hafif bir zayıflık bulunan hadis. <span class="gr g-d">Zayıf</span> Şartları taşımayan hadis; delil olarak kullanılmaz. Günün hadisi yalnızca Buhârî ve Müslim’deki sahih rivayetlerden seçilir.</p></article>`)};
});

/* ---------- İlmihal ---------- */
mod('ilmihal',()=>{
  R.ilm=()=>{q('#p-ilm').innerHTML=`<article class="card noact">${chip('ilmihal')}<p class="small">${E(IC.ILM_NOT)}</p></article>`+IC.ILM.map(x=>`<details><summary>${E(x.b)}</summary><p>${E(x.o)}</p>${x.k.map(k=>`<div class="it"><b>${E(k.h)}</b><br>${E(k.t)}</div>`).join('')}<p class="small">Kaynak: ${E(x.s)}</p></details>`).join('')};
});

/* ---------- İslam tarihi ve peygamberler ---------- */
let TSUB='pey';
mod('tarih',()=>{
  const P=s=>String(s==null?'':s).split('\n\n').map(x=>'<p>'+E(x)+'</p>').join('');
  const sub={pey:'Peygamberler',siy:'Siyer',kis:'Kıssalar',sah:'Sahâbe',alim:'Âlimler',olay:'Olaylar'};
  const body=()=>{
    if(TSUB=='pey')return `<p class="small">${E(IC.PEY_NOT)}</p>`+IC.PEY.map(p=>`<details><summary>${E(p.ad)}</summary>${P(p.o)}<div class="it">${chip('ayet')}<b>Kur’an’da:</b> ${E(p.ay)}</div><div class="it"><b>Ders:</b> ${E(p.d)}</div>${p.k?`<p class="small">Kaynak: ${E(p.k)}</p>`:''}</details>`).join('');
    if(TSUB=='siy')return `<p class="small">${E(IC.SIYER_NOT||'')}</p>`+(IC.SIYER||[]).map(p=>`<details><summary>${E(p.ad)}</summary>${P(p.o)}${p.k?`<p class="small">Kaynak: ${E(p.k)}</p>`:''}</details>`).join('');
    if(TSUB=='kis')return `<p class="small">${E(IC.KISSA_NOT||'')}</p>`+(IC.KISSA||[]).map(p=>`<details><summary>${E(p.ad)}</summary>${P(p.o)}<div class="it">${chip('ayet')}<b>Kur’an’da:</b> ${E(p.ay)}</div><div class="it"><b>Ders:</b> ${E(p.d)}</div>${p.k?`<p class="small">Kaynak: ${E(p.k)}</p>`:''}</details>`).join('');
    if(TSUB=='sah')return `<p class="small">${E(IC.SAH_NOT)}</p>`+IC.SAH.map(p=>`<details><summary>${E(p.ad)}</summary>${P(p.o)}${p.k?`<p class="small">Kaynak: ${E(p.k)}</p>`:''}</details>`).join('');
    if(TSUB=='alim')return `<p class="small">${E(IC.ALIM_NOT)}</p>`+IC.ALIM.map(p=>`<details><summary>${E(p.ad)} (${E(p.y)})</summary>${P(p.o)}${p.k?`<p class="small">Kaynak: ${E(p.k)}</p>`:''}</details>`).join('');
    return `<p class="small">${E(IC.OLAY_NOT)}</p>`+IC.OLAY.map(p=>`<details><summary>${E(p.y)} · ${E(p.ad)}</summary><p>${chip('tarih')}</p>${P(p.t)}${p.k?`<p class="small">Kaynak: ${E(p.k)}</p>`:''}</details>`).join('');
  };
  R.tarih=()=>{q('#p-tarih').innerHTML=`<div class="chips">${Object.entries(sub).map(([k,v])=>`<button data-ts="${k}" class="${k==TSUB?'on':''}">${v}</button>`).join('')}</div>${body()}`};
  q('#p-tarih').addEventListener('click',e=>{const b=e.target.closest('[data-ts]');if(b){TSUB=b.dataset.ts;R.tarih()}});
});

/* ---------- Gelişmiş arama ---------- */
mod('ara',()=>{
  const corpus=()=>{const c=[];
    HAD.forEach(h=>c.push({k:'hadis',t:'Hadis',b:h[0],s:h[1]+' · Sahih'}));
    IC.MOOD.forEach(m=>{m.had.forEach(h=>c.push({k:'hadis',t:'Hadis · '+m.ad,b:h.t,s:h.s+' · '+h.d}));m.nas.forEach(n=>c.push({k:'nasihat',t:'Gönül sözü · '+m.ad,b:n,s:''}))});
    DD.forEach(d=>c.push({k:'dua',t:d.t,b:d.m+' '+(d.o||''),s:d.s}));
    KS.forEach(k=>c.push({k:'tarih',t:'Kıssa · '+k[0],b:k[2],s:k[1]}));
    SN.forEach(x=>c.push({k:'hadis',t:'Sünnet',b:x,s:''}));
    ES.forEach((e,i)=>c.push({k:'dua',t:'Esma · '+e[0],b:e[1]+' ebced '+ebced(AR99[i]).t,s:''}));
    IC.ILM.forEach(x=>x.k.forEach(k=>c.push({k:'ilmihal',t:'İlmihal · '+x.b+' · '+k.h,b:k.t,s:x.s})));
    IC.PEY.forEach(p=>c.push({k:'tarih',t:'Peygamber · '+p.ad,b:p.o+' '+p.d,s:p.ay}));
    IC.SAH.forEach(p=>c.push({k:'tarih',t:'Sahâbe · '+p.ad,b:p.o,s:''}));
    (IC.SIYER||[]).forEach(p=>c.push({k:'tarih',t:'Siyer · '+p.ad,b:p.o,s:p.k||''}));
    (IC.KISSA||[]).forEach(p=>c.push({k:'tarih',t:'Kıssa · '+p.ad,b:p.o,s:p.ay}));
    (IC.ESMA_T||[]).forEach((t,i)=>c.push({k:'tefsir',t:'Esma tefsiri · '+((ES[i]||[])[0]||i+1),b:t,s:''}));
    IC.ALIM.forEach(p=>c.push({k:'tarih',t:'Âlim · '+p.ad,b:p.o,s:p.y}));
    IC.OLAY.forEach(p=>c.push({k:'tarih',t:'Olay · '+p.y+' '+p.ad,b:p.t,s:''}));
    MUC.forEach(m=>c.push({k:'bilim',t:'Mucize · '+m[1],b:m[2],s:m[0]}));
    return c};
  R.ara=()=>{
    q('#p-ara').innerHTML=`<div class="row2"><input id="aq" placeholder="Kur’an, hadis, dua, ilmihal, tarih içinde ara" style="flex:1;min-width:180px"><button id="ag" class="lis">Ara</button></div><p class="small">Kur’an araması Türkçe mealde yapılır (internet gerekir). Diğer içerikler uygulamanın içinden aranır.</p><div id="ar1"></div>`;
  };
  async function run(){
    const t=q('#aq').value.trim();if(t.length<2){q('#ar1').innerHTML='<p class="c">En az iki harf yazın.</p>';return}
    const terms=norm(t).split(/\s+/);
    const loc=corpus().filter(x=>{const n=norm(x.t+' '+x.b);return terms.every(w=>n.includes(w))}).slice(0,40);
    let h=loc.length?`<h3 style="color:var(--gold)">Uygulama içeriği (${loc.length})</h3>`+loc.map(x=>`<article class="card">${chip(x.k)}<p><b>${E(x.t)}</b></p><p>${E(x.b)}</p>${x.s?`<p class="src">${E(x.s)}</p>`:''}</article>`).join(''):'';
    q('#ar1').innerHTML=h+'<p class="c">Kur’an’da aranıyor…</p>';
    try{
      const r=await fetch(`https://api.alquran.cloud/v1/search/${encodeURIComponent(t)}/all/${S.meal}`);
      const d=await r.json();const m=(d.data&&d.data.matches)||[];
      h+=m.length?`<h3 style="color:var(--gold)">Kur’an’da (${d.data.count})</h3>`+m.slice(0,30).map(x=>`<article class="card">${chip('ayet')}<span class="tag">${E(x.surah.englishName)} · ${x.numberInSurah}. Ayet</span><p class="ml">${E(x.text)}</p></article>`).join(''):'<p class="c">Kur’an mealinde sonuç bulunamadı.</p>';
    }catch(e){h+='<p class="c">Kur’an araması yapılamadı. İnternet bağlantınızı kontrol edin.</p>'}
    q('#ar1').innerHTML=h||'<p class="c">Sonuç bulunamadı.</p>';
  }
  q('#p-ara').addEventListener('click',e=>{if(e.target.id=='ag')run()});
  q('#p-ara').addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.id=='aq')run()});
});

/* ---------- kart işlemi: okudum ---------- */
const SKIP='#p-vakit,#p-zikir,#p-ilr,#p-ayar,#p-ara,#p-yer,#ayahs';
function decorate(){
  qa('main .card').forEach(c=>{
    if(c.dataset.d||c.classList.contains('noact')||c.closest(SKIP))return;
    c.dataset.d='1';
    c.insertAdjacentHTML('beforeend','<div class="act"><button data-a="done">✅ Okudum</button></div>');
  });
}
let dq=0;new MutationObserver(()=>{if(dq)return;dq=requestAnimationFrame(()=>{dq=0;decorate()})}).observe(q('main'),{childList:true,subtree:true});
document.body.addEventListener('click',e=>{
  const b=e.target.closest('.act button[data-a="done"]');if(!b)return;
  const c=b.closest('.card');
  if(!c.dataset.ok){c.dataset.ok=1;bump('c');if(c.closest('#p-kd,#p-sd'))bump('d');b.textContent='✓ Okundu'}
});

const dl=(n,t,m)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:m}));a.download=n;document.body.appendChild(a);a.click();a.remove()};

/* ---------- İlerleme, hatim, istatistik ---------- */
mod('ilerleme',()=>{
  const syncZ=()=>{const cur=Object.values(S.z||{}).reduce((a,b)=>a+(b||0),0),last=S.pr.zl==null?cur:S.pr.zl;if(cur>last)bump('z',cur-last);S.pr.zl=cur;save()};
  document.body.addEventListener('click',e=>{if(e.target.closest('#zc,#zr'))setTimeout(syncZ,0)});
  document.body.addEventListener('keydown',e=>{if(e.target.id=='zc')setTimeout(syncZ,0)});
  const streak=()=>{let n=0;const d=new Date();for(;;){const v=S.pr.days[dk(d)];if(v&&(v.z||v.c||v.d||v.r))n++;else if(n||dk(d)!=dk())break;else{d.setDate(d.getDate()-1);continue}d.setDate(d.getDate()-1)}return n};
  R.ilr=()=>{
    syncZ();const t=today(),g=S.pr.goal,rd=Object.keys(S.pr.read).length;
    const days=[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);const v=S.pr.days[dk(d)]||{};return {l:d.toLocaleDateString('tr-TR',{weekday:'short'}),n:(v.z||0)+(v.c||0)*10+(v.r||0)*10}});
    const mx=Math.max(1,...days.map(d=>d.n));
    const tz=Object.values(S.z||{}).reduce((a,b)=>a+(b||0),0);
    q('#p-ilr').innerHTML=`<article class="card gold noact"><p><b>Bugün</b> · seri: ${streak()} gün</p>
    <p class="small">Zikir: ${t.z||0} / ${g.z}</p><div class="pb"><i style="width:${Math.min(100,(t.z||0)/g.z*100)}%"></i></div>
    <p class="small">Okunan içerik: ${t.c||0} / ${g.c}</p><div class="pb"><i style="width:${Math.min(100,(t.c||0)/g.c*100)}%"></i></div>
    <p class="small">Okunan sûre: ${t.r||0} · Okunan dua: ${t.d||0}</p>
    <div class="row2">Hedef: zikir <input type="number" id="gz" min="1" value="${g.z}"> içerik <input type="number" id="gc" min="1" value="${g.c}"><button id="gs">Kaydet</button></div></article>
    <article class="card noact"><p><b>Son 7 gün</b></p><div class="wk">${days.map(d=>`<div style="height:${Math.max(4,d.n/mx*100)}%"><span>${d.l}</span></div>`).join('')}</div><div style="height:22px"></div></article>
    <article class="card gold noact"><p><b>Hatim takibi</b> · tamamlanan: ${S.pr.hatim}</p><p class="small">Okuduğunuz sûreleri işaretleyin (Kur’an sekmesindeki “Bu sûreyi okudum” düğmesi de bunu işaretler): ${rd}/114</p><div class="pb"><i style="width:${rd/114*100}%"></i></div>
    <div class="sg">${[...Array(114)].map((_,i)=>`<button data-sr="${i+1}" class="${S.pr.read[i+1]?'on':''}">${i+1}</button>`).join('')}</div>
    ${rd==114?'<p><b>Hatmi tamamladınız. Allah kabul etsin.</b></p><button id="hn2" class="lis">Yeni hatme başla</button>':''}</article>
    <article class="card noact"><p><b>Genel istatistik</b></p><p class="small">Toplam zikir: ${tz} · Toplam gün: ${Object.keys(S.pr.days).length}</p></article>`;
  };
  q('#p-ilr').addEventListener('click',e=>{
    const s=e.target.closest('[data-sr]');
    if(s){const n=s.dataset.sr;if(S.pr.read[n])delete S.pr.read[n];else{S.pr.read[n]=1;bump('r')}save();R.ilr()}
    if(e.target.id=='gs'){S.pr.goal={z:Math.max(1,+q('#gz').value||100),c:Math.max(1,+q('#gc').value||3)};save();R.ilr()}
    if(e.target.id=='hn2'){S.pr.hatim++;S.pr.read={};save();R.ilr()}
  });
  /* Kur’an sekmesine "okudum" ve çevrimdışı düğmeleri */
  const st=q('#p-quran .stack');
  if(st)st.insertAdjacentHTML('afterend',`<div class="row2"><button id="okud">✅ Bu sûreyi okudum</button><button id="offl">⬇️ Çevrimdışı kaydet</button></div><p class="small" id="offst"></p>`);
  q('#p-quran').addEventListener('click',e=>{
    if(e.target.id=='okud'){const n=S.sure;if(S.pr.read[n]){delete S.pr.read[n];e.target.textContent='✅ Bu sûreyi okudum'}else{S.pr.read[n]=1;bump('r');bump('a',(A||[]).length);e.target.textContent='✓ Okundu (geri almak için dokun)'}save()}
    if(e.target.id=='offl')saveOffline();
  });
});

/* ---------- Çevrimdışı ---------- */
async function saveOffline(){
  const st=q('#offst'),n=S.sure;
  if(!window.caches){st.textContent='Bu tarayıcı çevrimdışı kaydı desteklemiyor.';return}
  try{
    st.textContent='Metin kaydediliyor…';
    const u=`https://api.alquran.cloud/v1/surah/${n}/editions/quran-uthmani,${S.meal}`;
    const dc=await caches.open('zf-data');const r=await fetch(u);if(!r.ok)throw 0;await dc.put(u,r.clone());
    const c=await caches.open('zf-audio');let ok=0;
    for(let i=0;i<A.length;i++){
      const au0=`https://everyayah.com/data/${REC[S.rec][1]}/${pad(n)}${pad(A[i].n)}.mp3`;
      if(await c.match(au0)){ok++;continue}
      try{const rr=await fetch(au0,{mode:'cors'});if(!rr.ok)throw 0;await c.put(au0,rr.clone());ok++}
      catch(e){if(i==0){st.textContent='Metin çevrimdışı kaydedildi. Ses sunucusu çevrimdışı kaydetmeye izin vermedi; ses için internet gerekir.';return}}
      st.textContent=`Ses kaydediliyor: ${ok}/${A.length}`;
    }
    st.textContent=`Kaydedildi: metin ve ${ok}/${A.length} ayetin sesi. İnternet olmadan açılır.`;
  }catch(e){st.textContent='Kaydedilemedi. İnternet bağlantınızı kontrol edin.'}
}
/* ---------- Sûre tefsiri (meal altında) ---------- */
mod('tefsir',()=>{
  const MED=[2,3,4,5,8,9,13,22,24,33,47,48,49,55,57,58,59,60,61,62,63,64,65,66,76,98,99,110];
  const box=q('#tf');if(!box)return;
  function draw(){
    const n=S.sure,d=window.TF&&window.TF[n];
    if(!d){box.innerHTML='';return}
    if(box.dataset.n==String(n))return;
    box.dataset.n=String(n);
    const open=box.querySelector('details')?.open?' open':'';
    box.innerHTML=`<details class="tfbox"${open}><summary>📖 Sûre Tefsiri</summary><p class="small">${chip('tefsir')} ${MED.includes(n)?'Medenî':'Mekkî'} sûre (Kahire baskısı tasnifine göre)</p><div class="it"><b>Ana konular</b><br>${E(d[0])}</div><div class="it"><b>Tefsir</b></div>${d[1].split('\n\n').map(x=>'<p>'+E(x)+'</p>').join('')}<p class="small">Kaynak notu: Bu metin, klasik tefsirlerin (Taberî, İbn Kesîr, Kurtubî, Fahreddîn er-Râzî ve Türkçe’de Elmalılı Muhammed Hamdi Yazır) genel çizgisinden derlenmiş özet bir anlatımdır; ayet ayet tefsir değildir. Hadis atıfları Buhârî, Müslim, Tirmizî, Ebû Dâvûd kaynaklıdır. Görüş ayrılığı olan konular belirtilmiştir. Ayrıntı için tefsir kitaplarına başvurun.</p></details>`;
  }
  new MutationObserver(draw).observe(q('#ayahs'),{childList:true});
  draw();
});

mod('sw',()=>{if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{})});

/* ---------- Bildirimler ---------- */
async function toNotif(it){
  if(it.tip=='ayet'){try{const d=(await(await fetch(`https://api.alquran.cloud/v1/ayah/${it.ref}/${S.meal}`)).json()).data;return {title:`${d.surah.englishName} ${d.numberInSurah}. Ayet`,body:d.text}}catch(e){delete S.seen[it.id];return null}}
  if(it.tip=='hadis')return {title:'Hadis-i Şerif · '+(it.d||'Sahih'),body:`${it.t} (${it.s})`};
  if(it.tip=='nasihat')return {title:'Gönül sözü',body:it.t};
  if(it.tip=='esma')return {title:'Günün esması',body:it.t};
  return {title:'Sünnet',body:it.t};
}
async function nextNotif(){
  const c=S.pf.cats,cand=[];
  if(c.hadis)HAD.forEach((h,i)=>cand.push({id:'g:h:'+i,tip:'hadis',t:h[0],s:h[1],d:'Sahih'}));
  if(c.ayet)DUA.forEach(r=>cand.push({id:'g:a:'+r,tip:'ayet',ref:r}));
  if(c.esma)ES.forEach((e,i)=>cand.push({id:'g:e:'+i,tip:'esma',t:e[0]+': '+e[1]}));
  if(c.sunnet)SN.forEach((x,i)=>cand.push({id:'g:s:'+i,tip:'sunnet',t:x}));
  if(!cand.length)return null;
  for(let i=0;i<5;i++){const n=await toNotif(pickUnseen(cand));if(n)return n}
  return null;
}
async function showN(n){
  const o={body:n.body,icon:'icon.png',badge:'icon.png',tag:'zf-'+Date.now()};
  try{const reg=await navigator.serviceWorker.ready;await reg.showNotification(n.title,o)}catch(e){new Notification(n.title,o)}
}
setInterval(async()=>{
  if(!S.pf.on||!('Notification' in window)||Notification.permission!='granted')return;
  const now=new Date(),hm=now.getHours()*60+now.getMinutes(),td=dk();
  for(const [k,t] of Object.entries(S.pf.times)){
    if(!t)continue;const [h,m]=t.split(':').map(Number),tm=h*60+m;
    if(hm>=tm&&hm<tm+30&&S.pf.last[k]!=td){S.pf.last[k]=td;save();const n=await nextNotif();if(n)showN(n)}
  }
},30000);

/* ---------- Ayarlar ---------- */
mod('ayar',()=>{
  const TH={zumrut:'Zümrüt',gece:'Gece',krem:'Krem',mavi:'Mavi'};
  R.ayar=()=>{
    const p=S.pf,perm=('Notification' in window)?Notification.permission:'desteklenmiyor';
    q('#p-ayar').innerHTML=`<article class="card noact"><p><b>Tema</b></p><div class="chips">${Object.entries(TH).map(([k,v])=>`<button data-th="${k}" class="${S.th==k?'on':''}">${v}</button>`).join('')}</div></article>
    <article class="card noact"><p><b>Bildirimler</b></p><p class="small">Bildirimler, açtığınız türlere göre ve tekrar etmeden gönderilir. Şu an uygulama açıkken veya arka planda canlıyken çalışır. Uygulama tamamen kapalıyken bildirim için Android sürümü gerekir. İzin durumu: ${perm}.</p>
    <div class="chips"><button id="bon" class="${p.on?'on':''}">${p.on?'Bildirimler açık':'Bildirimleri aç'}</button><button id="btest">Test bildirimi gönder</button></div>
    <p class="small">Türler</p><div class="chips">${[['ayet','Ayet'],['hadis','Hadis'],['nasihat','Gönül sözü'],['esma','Esma'],['sunnet','Sünnet']].map(([k,v])=>`<button data-cat="${k}" class="${p.cats[k]?'on':''}">${v}</button>`).join('')}</div>
    <p class="small">Saatler (boş bırakırsanız o vakit kapalıdır)</p><div class="row2">${Object.keys(SLN).map(k=>`${SLN[k]} <input type="time" data-time="${k}" value="${p.times[k]||''}">`).join('')}</div>
</article>
    <article class="card noact"><p><b>Yazı boyutu</b></p><p class="small">Kur’an sekmesindeki A− / A+ düğmeleriyle ayarlanır.</p></article>
    <article class="card noact"><p><b>Yedek</b></p><p class="small">İlerleme ve ayarlar yalnızca bu cihazda saklanır. Yedek alıp başka cihaza yükleyebilirsiniz.</p><div class="row2"><button id="bk">Yedek indir</button><label class="small">Yedekten yükle <input type="file" id="bkf" accept="application/json"></label></div></article>`;
  };
  q('#p-ayar').addEventListener('click',async e=>{
    const t=e.target;
    if(t.dataset.th){S.th=t.dataset.th;document.documentElement.dataset.th=S.th;save();R.ayar()}
    if(t.dataset.cat){S.pf.cats[t.dataset.cat]=S.pf.cats[t.dataset.cat]?0:1;save();t.classList.toggle('on')}
    if(t.id=='bon'){
      if(!S.pf.on){if(!('Notification' in window)){alert('Bu tarayıcı bildirimleri desteklemiyor.');return}
        const r=await Notification.requestPermission();if(r!='granted'){R.ayar();return}S.pf.on=1}else S.pf.on=0;
      save();R.ayar()}
    if(t.id=='btest'){
      if(!('Notification' in window)||Notification.permission!='granted'){alert('Önce bildirimleri açıp izin verin.');return}
      const n=await nextNotif();if(n)showN(n)}
    if(t.id=='bk')dl('zikr-i-furkan-yedek.json',JSON.stringify(S),'application/json');
  });
  q('#p-ayar').addEventListener('change',e=>{
    const t=e.target;
    if(t.dataset.time){S.pf.times[t.dataset.time]=t.value;save()}
    if(t.id=='bkf'&&t.files[0]){const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(typeof d!='object')throw 0;Object.assign(S,d);save();location.reload()}catch(err){alert('Yedek dosyası okunamadı.')}};r.readAsText(t.files[0])}
  });
});
})();
