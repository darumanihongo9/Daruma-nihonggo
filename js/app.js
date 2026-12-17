const KANJI=[
 ["政","セイ・ショウ","まつりごと","politik, pemerintahan","政治","せいじ","politik"],
 ["議","ギ","—","diskusi, musyawarah","会議","かいぎ","rapat"],
 ["民","ミン","たみ","rakyat","国民","こくみん","warga negara"],
 ["連","レン","つ.れる","membawa, rangkaian","連絡","れんらく","kontak, menghubungi"],
 ["対","タイ・ツイ","—","terhadap, lawan","反対","はんたい","menentang"],
 ["部","ブ","—","bagian, departemen","部長","ぶちょう","kepala bagian"],
 ["合","ゴウ・ガッ","あ.う","cocok, gabung","試合","しあい","pertandingan"],
 ["市","シ","いち","kota, pasar","市役所","しやくしょ","balai kota"],
 ["内","ナイ","うち","dalam","案内","あんない","panduan"],
 ["相","ソウ・ショウ","あい","saling, rekan","相談","そうだん","konsultasi"],
 ["定","テイ・ジョウ","さだ.める","menetapkan","予定","よてい","rencana, jadwal"],
 ["選","セン","えら.ぶ","memilih","選挙","せんきょ","pemilu"],
 ["実","ジツ","み・みの.る","nyata, buah","実際","じっさい","kenyataannya"],
 ["関","カン","せき","hubungan, gerbang","関係","かんけい","hubungan"],
 ["決","ケツ","き.める","memutuskan","決定","けってい","keputusan"],
 ["全","ゼン","まった.く","seluruh","全部","ぜんぶ","semua"],
 ["表","ヒョウ","おもて・あらわ.す","permukaan, tabel","発表","はっぴょう","presentasi, pengumuman"],
 ["戦","セン","たたか.う","perang, bertarung","戦争","せんそう","perang"],
 ["経","ケイ","へ.る","melewati","経験","けいけん","pengalaman"],
 ["最","サイ","もっと.も","paling","最近","さいきん","akhir-akhir ini"],
 ["現","ゲン","あらわ.れる","muncul, sekarang","現在","げんざい","saat ini"],
 ["調","チョウ","しら.べる","menyelidiki, nada","調査","ちょうさ","survei"],
 ["化","カ・ケ","ば.ける","berubah","文化","ぶんか","budaya"],
 ["当","トウ","あ.たる","tepat, mengenai","本当","ほんとう","sungguh"],
 ["約","ヤク","—","janji, kira-kira","約束","やくそく","janji"],
 ["首","シュ","くび","leher, kepala","首都","しゅと","ibu kota"],
 ["法","ホウ","—","hukum, cara","方法","ほうほう","cara, metode"],
 ["性","セイ・ショウ","—","sifat, jenis kelamin","女性","じょせい","perempuan"],
 ["的","テキ","まと","sasaran, -is","目的","もくてき","tujuan"],
 ["感","カン","—","rasa, perasaan","感謝","かんしゃ","rasa terima kasih"],
 ["席","セキ","—","kursi, tempat duduk","出席","しゅっせき","hadir"],
 ["際","サイ","きわ","tepi, saat","国際","こくさい","internasional"],
 ["情","ジョウ","なさ.け","perasaan, keadaan","情報","じょうほう","informasi"],
 ["存","ソン・ゾン","—","ada, mengetahui","存在","そんざい","keberadaan"],
 ["夢","ム","ゆめ","mimpi","夢中","むちゅう","asyik, tergila-gila"]
];

/* ===== KOSAKATA (kata|bacaan|arti|jenis) ===== */

const VOCAB={};for(const l in DATA.RAW_V)VOCAB[l]=DATA.RAW_V[l].trim().split("\n").map(r=>r.split("|"));
const CAT={all:"Semua",v:"Kata kerja",n:"Kata benda",adj:"Kata sifat",adv:"Keterangan",ex:"Ungkapan"};

/* ===== TATA BAHASA [pola, arti, bentuk, contoh, bacaan, terjemahan, soal, jawaban, pengecoh x3] ===== */
const BUNPOU=DATA.bunpouData;
const STAR_ALL=DATA.starData;
const BLV=["Semua","N5","N4","N3","N2","Lainnya"];
const stripH=h=>String(h).replace(/<rt>.*?<\/rt>/g,"").replace(/<[^>]+>/g,"").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">");
BUNPOU.forEach(g=>{g.L=g.lv||"Lainnya";g.sx=stripH([g.t,g.m,...(g.r||[]),...(g.p||[]),...(g.tp||[]),...[...(g.c||[]),...(g.s||[])].map(e=>e.jp+" "+e.tr)].join(" ")).toLowerCase()});
const BCNT={Semua:BUNPOU.length};BLV.slice(1).forEach(l=>BCNT[l]=BUNPOU.filter(g=>g.L===l).length);

/* ===== storage ===== */
const LV=["N3","N2"];
const store={get(k,d){try{const v=localStorage.getItem("dn_"+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem("dn_"+k,JSON.stringify(v))}catch(e){}}};
const VALID=new Set([...KANJI.map((_,i)=>"k"+i),...VOCAB.N3.map((_,i)=>"vN3_"+i),...VOCAB.N2.map((_,i)=>"vN2_"+i)]);
let mastered=new Set(store.get("mastered2",[]).filter(x=>VALID.has(x)));
const save=()=>{store.set("mastered2",[...mastered]);updateStats()};
const $=s=>document.querySelector(s);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const pickWrong=(pool,correct,n)=>{const out=[];for(const x of shuffle(pool)){if(x!==correct&&!out.includes(x))out.push(x);if(out.length===n)break}return out};

/* level tabs */
function lvTabs(el,cur,counts,onPick,levels,names){
  levels=levels||LV;names=names||{};
  el.innerHTML=levels.map(l=>`<button data-l="${l}" class="${l===cur?"on":""}">${names[l]||l}${counts?`<small>${counts[l]}</small>`:""}</button>`).join("");
  el.onclick=e=>{const b=e.target.closest("button");if(!b)return;el.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));onPick(b.dataset.l)};
}

/* theme */
let theme=store.get("theme",matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
function applyTheme(){document.documentElement.dataset.theme=theme;$("#themeBtn").textContent=theme==="dark"?"☀":"☾"}
$("#themeBtn").onclick=()=>{theme=theme==="dark"?"light":"dark";store.set("theme",theme);applyTheme()};
applyTheme();

/* stats */
function updateStats(){
  $("#sKanji").textContent=KANJI.length;
  $("#sVocab").textContent=VOCAB.N3.length+VOCAB.N2.length;$("#sVocabL").textContent=`Kosakata N3 · N2`;
  $("#sGram").textContent=BUNPOU.length;$("#sGramL").textContent=`Pola bunpou`;
  $("#sDone").textContent=mastered.size;
  const total=VALID.size,pct=Math.round(mastered.size/total*100);
  $("#goalTxt").textContent=pct+"% ("+mastered.size+"/"+total+")";$("#goalBar").style.width=pct+"%";
  $("#eye2").setAttribute("opacity",pct>=100?1:0);
  const bt=store.get("bestTxt",null);$("#bestScore").textContent=bt?`${bt} (${store.get("bestPct",0)}%)`:"–";
}

/* today */
function renderToday(){
  const d=new Date(),idx=(d.getFullYear()*372+d.getMonth()*31+d.getDate())%KANJI.length,k=KANJI[idx];
  $("#today").innerHTML=`<div class="kj">${k[0]}</div><div>
    <div class="chip" style="background:var(--red-soft);border-color:transparent;color:var(--red)">${d.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long"})}</div>
    <h3 style="font-size:26px;margin:12px 0 4px">${esc(k[3])}</h3>
    <div class="meta-row"><span class="chip">音 <span class="jp">${k[1]}</span></span><span class="chip">訓 <span class="jp">${k[2]}</span></span></div>
    <p style="margin:6px 0 16px;color:var(--muted)">Contoh: <b class="jp" style="color:var(--ink);font-size:18px">${k[4]}</b> (${k[5]}) — ${esc(k[6])}</p>
    <button class="btn btn-red" onclick="KJD.K['${k[0]}']?openKJ('${k[0]}'):openKanji(${idx})">Lihat detail</button></div>`;
}

/* kanji */
let KJD={W:[],K:{},S:[],order:""};try{KJD=DATA.kjData}catch(e){}
const KJO=[...KJD.order].filter(c=>KJD.K[c]);

let kjDone=new Set(store.get("kjDone",[]));let kFilt=store.get("kFilt","all"),kShow=120;
const KJSRC={all:"Semua",N3:"N3",D:"Day Utama",M:"森 Nihongo no Mori",sim:"Ada kanji mirip",done:"Sudah hafal"};
const kjWords=c=>{const o=[];KJD.K[c][3].forEach(g=>g[2].forEach(x=>o.push(x[0])));return o};
KJO.sort((a,b)=>kjWords(b).length-kjWords(a).length);
const KJTXT={};KJO.forEach(c=>{const k=KJD.K[c];KJTXT[c]=(c+" "+k[0]+" "+k[1]+" "+k[2]+" "+kjWords(c).map(i=>KJD.W[i][0]+" "+KJD.W[i][1]).join(" ")).toLowerCase()});
const kjHas=(c,f)=>f==="all"||(f==="sim"?KJD.K[c][4].length>0:f==="done"?kjDone.has(c):kjWords(c).some(i=>KJD.W[i][3].some(t=>f==="N3"?t==="N3":t[0]===f)));
function renderKanji(){
  const q=$("#kSearch").value.trim().toLowerCase();
  $("#kChips").innerHTML=Object.keys(KJSRC).map(f=>`<button class="chip fchip${kFilt===f?" on":""}" data-kf="${f}">${KJSRC[f]}</button>`).join("");
  const list=KJO.filter(c=>kjHas(c,kFilt)&&(!q||c===q||KJTXT[c].includes(q)||(q.length>1&&[...q].some(ch=>ch===c))));
  if(q)list.sort((x,y)=>(q.includes(y)?1:0)-(q.includes(x)?1:0));
  $("#kCount").textContent=`${list.length} kanji`+(kjDone.size?` · ${kjDone.size} sudah hafal`:"");
  const sh=list.slice(0,kShow);
  $("#kGrid").innerHTML=sh.length?sh.map(c=>`<button class="ktile ${kjDone.has(c)?"done":""}" data-kj="${c}"><span class="n">${kjWords(c).length} kata</span><div class="k">${c}</div><div class="m">${esc(KJD.K[c][2].split(/[,;]/)[0])}</div></button>`).join(""):`<div class="empty">Tidak ditemukan <svg class="emp-dm" viewBox="0 0 100 100" aria-hidden="true"><use href="#daruma"/></svg></div>`;
  const mb=$("#kMore");if(list.length>kShow){mb.style.display="inline-flex";mb.textContent=`Tampilkan lebih banyak (${list.length-kShow} lagi)`}else mb.style.display="none";
}
$("#kSearch").oninput=()=>{kShow=120;renderKanji()};
$("#kMore").onclick=()=>{kShow+=240;renderKanji()};
$("#kChips").onclick=e=>{const b=e.target.closest("[data-kf]");if(!b)return;kFilt=b.dataset.kf;store.set("kFilt",kFilt);kShow=120;renderKanji()};
$("#kGrid").onclick=e=>{const t=e.target.closest("[data-kj]");if(t)openKJ(t.dataset.kj)};
const kjTag=t=>t==="N3"?"N3":t[0]==="D"?"Day "+t.slice(1):"森 Day "+t.slice(1);
function kjRow(c,x){const w=KJD.W[x[0]];const hw=esc(w[0]).split(c).join(`<b>${c}</b>`);
  const r=x[1]>=0?esc(w[1].slice(0,x[1]))+"<b>"+esc(w[1].slice(x[1],x[2]))+"</b>"+esc(w[1].slice(x[2])):esc(w[1]);
  const tg=w[3].slice(0,3).map(kjTag).join(" · ")+(w[3].length>3?" …":"");
  return `<div class="kj-w" data-vk="${esc(w[0]+"|"+w[1])}"><div><div class="w">${hw}</div><div class="r">${r}</div></div><div><div class="mn">${esc(w[2])}</div>${tg?`<div class="tg">${tg}</div>`:""}</div></div>`}
let KJCUR=null;
function openKJ(c){
  const k=KJD.K[c];if(!k)return;KJCUR=c;
  const on=k[0]==="—"?[]:k[0].split("・"),kun=k[1]==="—"?[]:k[1].split("・").filter(x=>!/\.ます$/.test(x)).map(x=>x.replace(/\.(.+)$/,"（$1）"));
  let h=`<div class="kj-head"><div class="kj-big">${c}</div><div><div class="kj-m">${esc(k[2])}</div><div class="kj-rd">${on.length?`<span class="chip">音 <span class="jp">${on.join("・")}</span></span>`:""}${kun.length?`<span class="chip">訓 <span class="jp">${kun.join("・")}</span></span>`:""}</div><div class="kj-sub">Dipakai di ${kjWords(c).length} kosakata</div></div></div>`;
  h+=`<div class="vm-sec">Kosakata per bacaan</div>`;
  k[3].forEach((g,gi)=>{const ty=g[0],lab=ty==="x"?"Bacaan khusus":g[1],tn=ty==="on"?"音読み":ty==="kun"?"訓読み":"例外";
    h+=`<div class="kj-g"><div class="kj-gh"><span class="ty ${ty}">${tn}</span><span class="rd">${esc(lab)}</span><span class="ct">${g[2].length} kata</span></div>`+g[2].slice(0,8).map(x=>kjRow(c,x)).join("")+(g[2].length>8?`<button class="kj-more" data-g="${gi}">Lihat ${g[2].length-8} kata lagi ↓</button>`:"")+`</div>`});
  if(k[4].length){h+=`<div class="vm-sec">Kanji mirip · sering ketuker</div>`;
    k[4].forEach(si=>{const [mem,note]=KJD.S[si];h+=`<div class="kj-sim"><div class="tiles">${[...mem].map(m=>`<button class="t${m===c?" cur":""}" data-kj2="${m}"${m===c?" disabled":""}><div class="k">${m}</div><small>${esc((KJD.K[m]?KJD.K[m][2]:"").split(/[,;]/)[0])}</small></button>`).join("")}</div><p>${esc(note)}</p></div>`})}
  h+=`<div class="kj-act"><button class="btn ${kjDone.has(c)?"btn-soft":"btn-red"}" id="kjDoneBtn">${kjDone.has(c)?"↺ Batal hafal":"✓ Tandai hafal"}</button></div>`;
  $("#kjBody").innerHTML=h;$("#kjModal").classList.add("show");$("#kjModal .card").scrollTop=0;
}
$("#kjBody").onclick=e=>{
  const m=e.target.closest(".kj-more");if(m){const g=KJD.K[KJCUR][3][+m.dataset.g];m.insertAdjacentHTML("beforebegin",g[2].slice(8).map(x=>kjRow(KJCUR,x)).join(""));m.remove();return}
  const t=e.target.closest("[data-kj2]");if(t){openKJ(t.dataset.kj2);return}
  const w=e.target.closest("[data-vk]");if(w){VMH=[];openVocab(w.dataset.vk);return}
  if(e.target.id==="kjDoneBtn"){kjDone.has(KJCUR)?kjDone.delete(KJCUR):(kjDone.add(KJCUR),petals(12));store.set("kjDone",[...kjDone]);openKJ(KJCUR);renderKanji()}
};
document.addEventListener("click",e=>{const b=e.target.closest("[data-okj]");if(!b)return;$("#vModal").classList.remove("show");openKJ(b.dataset.okj)});
$("#kjClose").onclick=()=>$("#kjModal").classList.remove("show");
$("#kjModal").addEventListener("click",e=>{if(e.target.id==="kjModal")$("#kjModal").classList.remove("show")});
let curK=0;
function openKanji(i){
  curK=i;const k=KANJI[i];
  $("#mK").textContent=k[0];
  $("#mBody").innerHTML=`<div class="mrow"><span>Arti</span><b>${esc(k[3])}</b></div>
   <div class="mrow"><span>Onyomi</span><b class="jp">${k[1]}</b></div>
   <div class="mrow"><span>Kunyomi</span><b class="jp">${k[2]}</b></div>
   <div class="mrow" style="border:0"><span>Contoh</span><div><b class="jp" style="font-size:20px">${k[4]}</b> <span class="jp" style="color:var(--red)">${k[5]}</span><br>${esc(k[6])}</div></div>`;
  setDoneBtn();$("#modal").classList.add("show");
}
function setDoneBtn(){const on=mastered.has("k"+curK);$("#mDone").textContent=on?"↺ Batal hafal":"✓ Tandai hafal";$("#mDone").className="btn "+(on?"btn-soft":"btn-red")}
$("#mDone").onclick=()=>{const id="k"+curK;mastered.has(id)?mastered.delete(id):(mastered.add(id),petals(12));save();setDoneBtn();renderKanji()};
$("#mClose").onclick=()=>$("#modal").classList.remove("show");
$("#modal").onclick=e=>{if(e.target.id==="modal")$("#modal").classList.remove("show")};

/* vocab */
let vCat="all",vLv=store.get("vLv","N3"),vDay=store.get("vDay","1");
let VDAY={};try{VDAY=DATA.vDayData}catch(e){}
const VDN=Object.keys(VDAY).map(Number).sort((a,b)=>a-b);
const VINDAY=new Set();VDN.forEach(d=>VDAY[d].forEach(k=>VINDAY.add(k)));
let NMDAY={};try{NMDAY=DATA.nmDayData}catch(e){}
const NMDN=Object.keys(NMDAY).map(Number).sort((a,b)=>a-b);
const NMIN=new Set();NMDN.forEach(d=>NMDAY[d].forEach(k=>NMIN.add(k)));
const SRCN={ck:"Day Utama",nm:"Nihongo no Mori N2"};
let vSrc=store.get("vSrc","ck");if(!SRCN[vSrc])vSrc="ck";
if(vSrc==="nm")vDay=store.get("vDayNM","1");
const DDv=()=>vSrc==="nm"?NMDAY:VDAY,DNv=()=>vSrc==="nm"?NMDN:VDN;
function srcSw(el,cur,cb,sub){el.innerHTML=Object.entries(SRCN).map(([k,t])=>`<button class="${k===cur?"on":""}" data-s="${k}">${t}<small>${sub?sub[k]:k==="nm"?"Day 1–"+NMDN.length:"Day 1–"+VDN.length}</small></button>`).join("");
  el.onclick=e=>{const b=e.target.closest("button");if(b&&b.dataset.s!==cur)cb(b.dataset.s)}}
function vChipsRender(){
  const c=$("#vChips");
  if(vLv==="N2"){
    c.classList.add("daychips");
    $("#vSrc").style.display="";srcSw($("#vSrc"),vSrc,s=>{store.set(vSrc==="nm"?"vDayNM":"vDay",vDay);vSrc=s;store.set("vSrc",s);vDay=store.get(s==="nm"?"vDayNM":"vDay","1");vChipsRender();renderVocab()});
    c.innerHTML=[["all","Semua Day"],...DNv().map(d=>[String(d),"Day "+d]),...(vSrc==="ck"?[["x","Lainnya"]]:[])].map(([k,t])=>`<button class="fchip ${k===vDay?"on":""}" data-d="${k}">${t}</button>`).join("");
    const on=c.querySelector(".fchip.on");if(on)setTimeout(()=>{c.scrollLeft=on.offsetLeft-c.clientWidth/2+on.offsetWidth/2},0);
  }else{
    $("#vSrc").style.display="none";
    c.classList.remove("daychips");
    c.innerHTML=Object.entries(CAT).map(([k,v])=>`<button class="fchip ${k===vCat?"on":""}" data-c="${k}">${v}</button>`).join("");
  }
}
lvTabs($("#vLv"),vLv,{N3:VOCAB.N3.length,N2:VOCAB.N2.length},l=>{vLv=l;store.set("vLv",l);vChipsRender();renderVocab()});
vChipsRender();
function vSetDay(d,sc){vDay=String(d);store.set(vSrc==="nm"?"vDayNM":"vDay",vDay);vChipsRender();renderVocab();if(sc){const t=$("#vChips");if(t)window.scrollTo({top:t.getBoundingClientRect().top+window.scrollY-80,behavior:"smooth"})}}
$("#vChips").onclick=e=>{const b=e.target.closest(".fchip");if(!b)return;
  if(b.dataset.d!==undefined){vSetDay(b.dataset.d);return}
  vCat=b.dataset.c;document.querySelectorAll("#vChips .fchip").forEach(x=>x.classList.toggle("on",x===b));renderVocab()};
let vShow=60;
function vItem(v,lv,no){return `<div class="vitem" data-k="${esc(v[0]+"|"+v[1])}">${no?`<span class="vno">${no}</span>`:""}<ruby>${v[0]}<rt>${v[1]!==v[0]?v[1]:""}</rt></ruby><div class="mean"><div>${esc(v[2])}</div><small>${CAT[v[3]]||""}</small>${v[5]?`<div class="vnote">${v[5].split("¶").map(esc).join("<br>")}</div>`:""}<div class="vex"></div></div><span class="lvb ${lv}">${lv}</span></div>`}
function renderVocab(keep){
  if(!keep)vShow=60;
  const q=$("#vSearch").value.trim().toLowerCase();
  const hit=v=>!q||v.slice(0,3).join(" ").toLowerCase().includes(q);
  $("#vList").className="vlist"+($("#furi").checked?"":" hide-rt");
  const nav=$("#vDayNav");nav.innerHTML="";
  if(vLv==="N2"){
    const M=VBYL.N2,groups=[];
    const days=(vDay==="all"||q)?DNv().map(String).concat(vSrc==="ck"?["x"]:[]):[vDay];
    days.forEach(d=>{
      let items;
      if(d==="x")items=VOCAB.N2.filter(v=>{const k=v[0]+"|"+v[1];return !VINDAY.has(k)&&!NMIN.has(k)}).map(v=>[v,0]);
      else items=(DDv()[d]||[]).map((k,i)=>M[k]?[M[k].v,i+1]:null).filter(Boolean);
      const f=items.filter(([v])=>hit(v));if(f.length)groups.push([d,f,items.length]);
    });
    const total=groups.reduce((a,g)=>a+g[1].length,0);
    const lim=(vDay==="all"||q)?vShow:1e9;let n=0,html="";
    for(const [d,f,all] of groups){if(n>=lim)break;
      if(vDay==="all"||q)html+=`<div class="vdayh">${d==="x"?"Kosakata lainnya":"Day "+d}<small>${f.length===all?all+" kata":f.length+" dari "+all+" kata"}</small></div>`;
      for(const [v,no] of f){if(n>=lim)break;html+=vItem(v,"N2",no);n++}}
    $("#vCount").textContent=SRCN[vSrc]+" · "+(q?`${total} kata ditemukan di semua Day`:vDay==="all"?`${total} kata · JLPT N2 · per Day`:`${vDay==="x"?"Kosakata lainnya":"Day "+vDay} · ${total} kata · ketuk kata untuk lihat penjelasan`);
    $("#vMore").style.display=total>lim?"inline-flex":"none";$("#vMore").textContent=`Tampilkan lebih banyak (${total-lim} lagi)`;
    $("#vList").innerHTML=html||`<div class="empty">Tidak ditemukan <svg class="emp-dm" viewBox="0 0 100 100" aria-hidden="true"><use href="#daruma"/></svg></div>`;
    if(!q&&vDay!=="all"&&vDay!=="x"){const d=+vDay;nav.innerHTML=(d>1?`<button class="btn btn-soft" data-go="${d-1}">‹ Day ${d-1}</button>`:"")+(d<DNv().length?`<button class="btn btn-soft" data-go="${d+1}">Day ${d+1} ›</button>`:"")}
    return;
  }
  const list=VOCAB[vLv].filter(v=>(vCat==="all"||v[3]===vCat)&&hit(v));
  $("#vCount").textContent=`${list.length} kata · JLPT ${vLv} · ketuk kata untuk lihat penjelasan`;
  $("#vMore").style.display=list.length>vShow?"inline-flex":"none";$("#vMore").textContent=`Tampilkan lebih banyak (${list.length-vShow} lagi)`;
  $("#vList").innerHTML=list.length?list.slice(0,vShow).map(v=>vItem(v,vLv)).join(""):`<div class="empty">Tidak ditemukan <svg class="emp-dm" viewBox="0 0 100 100" aria-hidden="true"><use href="#daruma"/></svg></div>`;
}
$("#vDayNav").onclick=e=>{const b=e.target.closest("[data-go]");if(b)vSetDay(b.dataset.go,1)};
let EXV={};try{EXV=DATA.exData}catch(e){}
function exHL(jp,w){let x=w.replace(/^[〜～]/,"").replace(/[〜～].*$/,"");while(x){if(jp.includes(x))return jp.replace(x,`<b>${x}</b>`);if(!/[ぁ-んー]$/.test(x)||x.length<2)break;x=x.slice(0,-1)}return jp}
let VEXP={N2:{},N3:{}};try{VEXP=DATA.vExp}catch(e){}
let VREL={k:[],r:[]};try{VREL=DATA.vRel}catch(e){}
const VRIDX={};VREL.k.forEach((k,i)=>VRIDX[k]=i);
const VBYK={},VBYL={N3:{},N2:{}};["N2","N3"].forEach(lv=>VOCAB[lv].forEach(v=>{const k=v[0]+"|"+v[1];VBYK[k]={v,lv};VBYL[lv][k]={v,lv}}));
const CATN={n:"kata benda",v:"kata kerja",adj:"kata sifat",adv:"kata keterangan",ex:"ungkapan"};
function furiH(t){return esc(t).replace(/\{([^|}]+)\|([^}]+)\}/g,"<ruby>$1<rt>$2</rt></ruby>").replace("⟦","<u>").replace("⟧","</u>")}
let VMH=[],VMCUR=null;
const relBtn=(j,a)=>{const r=VBYK[j].v;return `<button class="vm-rel${a?" vm-ant":""}" data-k="${esc(j)}"><span class="jp">${esc(r[0])}${r[1]!==r[0]?`（${esc(r[1])}）`:""}</span>${a?`<em class="vm-tag-ant">lawan kata</em>`:`<em class="vm-tag-syn">mirip</em>`}<small>${esc(r[2].split(/;\s*/)[0])}</small></button>`};
function kjSec(w){const ks=[...new Set([...w].filter(c=>KJD.K[c]))];if(!ks.length)return "";
  return `<div class="vm-sec">Kanji di kata ini</div>`+ks.map(c=>{const k=KJD.K[c];return `<button class="vm-kj vm-kjb" data-okj="${c}"><div class="k">${c}</div><div><div>${esc(k[2])}</div><small class="jp">${k[0]!=="—"?"音 "+esc(k[0]):""}${k[0]!=="—"&&k[1]!=="—"?" · ":""}${k[1]!=="—"?"訓 "+esc(k[1].split("・").filter(x=>!/\.ます$/.test(x)).map(x=>x.replace(/\.(.+)$/,"（$1）")).join("・")):""}</small><small class="kjgo">Lihat ${kjWords(c).length} kosakata dengan kanji ini →</small></div></button>`}).join("")}
function openVocab(k,lv){
  const o=(lv&&VBYL[lv]&&VBYL[lv][k])||VBYK[k];if(!o)return;const v=o.v;let x=EXV[k]||[];if(x.length&&!Array.isArray(x[0]))x=[x];
  VMCUR={k,lv:o.lv};const bk=$("#vmBack"),pv=VMH[VMH.length-1];bk.hidden=!pv;if(pv)bk.querySelector("span").textContent=pv.k.split("|")[0];
  const ms=v[2].split(/;\s*/),main=ms[0],rest=ms.slice(1).join("; ");
  const rel=(VREL.r[VRIDX[k]]||[]).map(i=>VREL.k[i]).filter(j=>VBYK[j]);const ant=((VREL.a||[])[VRIDX[k]]||[]).map(i=>VREL.k[i]).filter(j=>VBYK[j]&&!rel.includes(j));
  let h=`<div class="vm-head"><div class="vm-w jp">${esc(v[0])}</div>${v[1]!==v[0]?`<div class="vm-r jp">${esc(v[1])}</div>`:""}<div class="vm-m">${esc(main)}</div><div class="vm-tag">JLPT ${o.lv}${CAT[v[3]]?" · "+CAT[v[3]]:""}</div></div>`;
  const xp=(VEXP[o.lv]||{})[k]||(VEXP.N2||{})[k];if(rest||xp)h+=`<div class="vm-sec">Penjelasan</div>${rest?`<div class="vm-ex vm-alt">${esc(rest)}</div>`:""}${xp?`<div class="vm-ex vm-xp">${esc(xp)}</div>`:""}`;
  if(x.length)h+=`<div class="vm-sec">例文 · Contoh kalimat</div>`+x.map((e,i)=>`<div class="vm-exi"><span class="vm-no">${i+1}</span><div><div class="vm-jp jp">${furiH(e[0])}</div><div class="vm-tr">${esc(e[1])}</div></div></div>`).join("");
  if(v[5])h+=`<div class="vm-sec">Catatan</div><div class="vm-ex">${v[5].split("¶").map(esc).join("<br>")}</div>`;
  if(rel.length||ant.length)h+=`<div class="vm-sec">Kotoba relevan</div>`+rel.map(j=>relBtn(j,0)).join("")+ant.map(j=>relBtn(j,1)).join("");
  h+=kjSec(v[0]);
  $("#vmBody").innerHTML=h;$("#vModal").classList.add("show");$("#vModal .card").scrollTop=0;
}
$("#vList").onclick=e=>{const it=e.target.closest(".vitem");if(it){VMH=[];openVocab(it.dataset.k,vLv)}};
$("#vmBody").onclick=e=>{const b=e.target.closest(".vm-rel");if(b){if(VMCUR)VMH.push(VMCUR);openVocab(b.dataset.k)}};
$("#vmBack").onclick=()=>{const p=VMH.pop();if(p)openVocab(p.k,p.lv)};
const vmShut=()=>{$("#vModal").classList.remove("show");VMH=[]};
$("#vmClose").onclick=$("#vmDone").onclick=vmShut;
$("#vModal").onclick=e=>{if(e.target.id==="vModal")vmShut()};

$("#vSearch").oninput=()=>renderVocab();$("#furi").onchange=()=>renderVocab(true);$("#vMore").onclick=()=>{vShow+=120;renderVocab(true)};

/* grammar (bunpou) */
let gLv=store.get("gLv2","N5"),gShow=30;if(!BLV.includes(gLv))gLv="N5";
lvTabs($("#gLv"),gLv,BCNT,l=>{gLv=l;store.set("gLv2",l);renderGram()},BLV,{Lainnya:"Tanpa level"});
const RUMUS_RE=/^(Kata [^-]+?|Semua Kata|Angka|Ungkapan|Spesial)\s+-\s+(.*)$/;
const rcode=h=>h.replace(/(KK|KS|KB)(\.(?:Kamus|Futsukei|可能形|[ぁ-ん]+))?(\d)?|(?<![.A-Za-z])Futsukei/g,m=>`<span class="rc">${m}</span>`);
function gEx(list){return list.map((e,j)=>`<div class="ex"><span class="exn">${j+1}</span><div style="flex:1"><div class="jp">${e.jp}</div><div class="tr">${e.tr}</div>${e.src?`<span class="srcb">${esc(e.src)}</span>`:""}</div></div>`).join("")}
function gBody(g){
  const sec=(cls,head,inner)=>`<div class="gsec ${cls}"><div class="gsh">${head}</div>${inner}</div>`;
  let h="";
  if(g.r&&g.r.length)h+=sec("rumus","RUMUS",`<div class="rtab">${g.r.map(x=>{const m=stripH(x).match(RUMUS_RE);return m?`<div class="rrow"><span>${esc(m[1])}</span><b class="jp">${rcode(x.slice(x.indexOf(" - ")+3))}</b></div>`:`<div class="rrow full${/^[＊※]/.test(x)?" note":""}">${rcode(x)}</div>`}).join("")}</div>`);
  if(g.p&&g.p.length)h+=sec("","PENJELASAN",g.p.map(x=>`<p>${x}</p>`).join(""));
  if(g.tp&&g.tp.length)h+=sec("tips","💡 TIPS",g.tp.map(x=>`<p>${x}</p>`).join(""));
  if(g.c&&g.c.length)h+=sec("","例文 · CONTOH KALIMAT",gEx(g.c));
  if(g.s&&g.s.length)h+=sec("soal","📝 DARI SOAL JLPT",gEx(g.s));
  return h;
}
function renderGram(keep){
  if(!keep)gShow=30;
  const q=$("#gSearch").value.trim().toLowerCase();
  const list=BUNPOU.filter(g=>(gLv==="Semua"||g.L===gLv)&&(!q||g.sx.includes(q)));
  $("#gCount").textContent=`${list.length} pola`+(gLv==="Semua"?"":gLv==="Lainnya"?" · tanpa level":` · JLPT ${gLv}`);
  $("#gList").className=$("#gFuri").checked?"":"hide-rt";
  $("#gMore").style.display=list.length>gShow?"inline-flex":"none";$("#gMore").textContent=`Tampilkan lebih banyak (${list.length-gShow} lagi)`;
  $("#gList").innerHTML=list.length?list.slice(0,gShow).map(g=>`<details class="gitem" data-no="${g.no}"><summary><div style="min-width:0"><div class="gpat">${esc(g.t)}${g.lv?`<span class="lvb ${g.lv}">${g.lv}</span>`:""}</div><div class="gmean">${esc(g.m)}</div></div><span class="garrow">⌄</span></summary><div class="gbody"></div></details>`).join(""):`<div class="empty">Tidak ditemukan <svg class="emp-dm" viewBox="0 0 100 100" aria-hidden="true"><use href="#daruma"/></svg></div>`;
}
$("#gList").addEventListener("toggle",e=>{const d=e.target;if(!d.open)return;const b=d.querySelector(".gbody");if(b.dataset.ok)return;const g=BUNPOU[+d.dataset.no-1];b.innerHTML=gBody(g);b.dataset.ok=1},true);
$("#gSearch").oninput=()=>renderGram();$("#gFuri").onchange=()=>renderGram(true);$("#gMore").onclick=()=>{gShow+=60;renderGram(true)};

/* flashcards */
let deck="N2",order=[],pos=0;
$("#fcDeck").innerHTML=`<button class="fchip" data-d="N3">語彙 Kosakata N3</button><button class="fchip on" data-d="N2">語彙 Kosakata N2</button><button class="fchip" data-d="NM">森 Nihongo no Mori N2</button>`;
$("#fcDeck").onclick=e=>{const b=e.target.closest(".fchip");if(!b)return;deck=b.dataset.d;fcSrc=deck==="NM"?"nm":"ck";fcDay=store.get(fcSrc==="nm"?"fcDayNM":"fcDay","1");store.set("fcDeckSel",deck);document.querySelectorAll("#fcDeck .fchip").forEach(x=>x.classList.toggle("on",x===b));buildDeck()};
{const d=store.get("fcDeckSel","N2");if(["N3","N2","NM"].includes(d)){deck=d;document.querySelectorAll("#fcDeck .fchip").forEach(x=>x.classList.toggle("on",x.dataset.d===d))}}
const isV2=()=>deck==="N2"||deck==="NM",vd=()=>deck==="NM"?"N2":deck;
const deckLen=()=>deck==="kanji"?KANJI.length:VOCAB[vd()].length;
const idOf=i=>deck==="kanji"?"k"+i:"v"+vd()+"_"+i;
let fcSrc=deck==="NM"?"nm":"ck";let fcDay=store.get(fcSrc==="nm"?"fcDayNM":"fcDay","1"),FCIDX=null;
const DDf=()=>fcSrc==="nm"?NMDAY:VDAY,DNf=()=>fcSrc==="nm"?NMDN:VDN;
function fcPool(){
  if(!isV2())return [...Array(deckLen()).keys()];
  if(!FCIDX){FCIDX={};VOCAB.N2.forEach((v,i)=>FCIDX[v[0]+"|"+v[1]]=i)}
  if(fcDay==="all"){const s=new Set(),r=[];DNf().forEach(d=>(DDf()[d]||[]).forEach(k=>{const i=FCIDX[k];if(i!==undefined&&!s.has(i)){s.add(i);r.push(i)}}));if(fcSrc==="ck")VOCAB.N2.forEach((v,i)=>{if(!s.has(i)&&!NMIN.has(v[0]+"|"+v[1]))r.push(i)});return r}
  if(fcDay==="x")return VOCAB.N2.map((v,i)=>{const k=v[0]+"|"+v[1];return VINDAY.has(k)||NMIN.has(k)?-1:i}).filter(i=>i>=0);
  return (DDf()[fcDay]||[]).map(k=>FCIDX[k]).filter(i=>i!==undefined);
}
function fcDaysRender(){
  const c=$("#fcDays"),sw=$("#fcSrc");sw.style.display="none";if(!isV2()){c.style.display="none";c.innerHTML="";return}
  c.style.display="flex";
  c.innerHTML=[["all","Semua Day"],...DNf().map(d=>[String(d),"Day "+d]),...(fcSrc==="ck"?[["x","Lainnya"]]:[])].map(([k,t])=>`<button class="fchip ${k===fcDay?"on":""}" data-fd="${k}">${t}</button>`).join("");
  const on=c.querySelector(".fchip.on");if(on)setTimeout(()=>{c.scrollLeft=on.offsetLeft-c.clientWidth/2+on.offsetWidth/2},0);
}
$("#fcDays").onclick=e=>{const b=e.target.closest(".fchip");if(!b)return;fcDay=b.dataset.fd;store.set(fcSrc==="nm"?"fcDayNM":"fcDay",fcDay);document.querySelectorAll("#fcDays .fchip").forEach(x=>x.classList.toggle("on",x===b));buildDeck()};
function buildDeck(shuf){
  fcDaysRender();
  let ids=fcPool();
  if($("#fcOnly").checked)ids=ids.filter(i=>!mastered.has(idOf(i)));
  order=shuf?shuffle(ids):ids;pos=0;if(!shuf&&fcResetIfFull())return;
  if(!shuf){const st=(FCST[fcKey()]||null);if(st&&Array.isArray(st.o)){const S=new Set(ids);
    const o=st.o.filter(i=>S.has(i));const seen=new Set(o);ids.forEach(i=>{if(!seen.has(i))o.push(i)});
    order=o;pos=Math.max(0,order.indexOf(st.c));if(order.indexOf(st.c)<0)pos=Math.min(st.p||0,Math.max(order.length-1,0))}}
  showCard();
}
let FCST=store.get("fcState",{});
const fcKey=()=>deck+"|"+(isV2()?fcSrc+":"+fcDay:"-")+"|"+($("#fcOnly").checked?1:0);
function fcSaveState(){if(!order.length)return;FCST[fcKey()]={o:order,p:pos,c:order[pos]};store.set("fcState",FCST)}
function showCard(){
  $("#fc").classList.remove("flip");
  const pool=fcPool(),n=pool.length,m=pool.filter(i=>mastered.has(idOf(i))).length;
  $("#fcMast").textContent=`✓ ${m}/${n} hafal`;$("#fcBar").style.width=(m/n*100)+"%";
  if(!order.length){$("#fcFront").className="big word";$("#fcFront").textContent="🎉";$("#fcR").textContent="";$("#fcM").textContent="Semua sudah hafal!";$("#fcX").textContent="";$("#fcEx").innerHTML="";fcFit();$("#fcPos").textContent="0/0";return}
  const i=order[pos];fcSaveState();
  setTimeout(()=>{
    if(deck==="kanji"){const k=KANJI[i];$("#fcFront").className="big";$("#fcFront").textContent=k[0];$("#fcR").textContent=k[1]+" ／ "+k[2];$("#fcM").textContent=k[3];$("#fcX").textContent=k[4]+"（"+k[5]+"）"+k[6];$("#fcEx").innerHTML="";fcFit()}
    else{const v=VOCAB[vd()][i];$("#fcFront").className="big word";$("#fcFront").textContent=v[0];$("#fcR").textContent=v[1];$("#fcM").textContent=v[2];$("#fcX").textContent=CAT[v[3]]+" · JLPT "+vd();let ex=EXV[v[0]+"|"+v[1]]||[];if(ex.length&&!Array.isArray(ex[0]))ex=[ex];$("#fcEx").innerHTML=ex.slice(0,3).map((e,n)=>`<div class="fx-i"><span class="fx-n">${n+1}</span><div class="fx-b"><div class="j jp">${furiH(e[0])}</div><div class="t">${esc(e[1])}</div></div></div>`).join("")}fcFit()
  },120);
  $("#fcPos").textContent=(isV2()?(fcDay==="all"?"Semua Day · ":fcDay==="x"?"Lainnya · ":"Day "+fcDay+" · "):"")+`Kartu ${pos+1} / ${order.length}`+(mastered.has(idOf(i))?" · ✓":"");
}
function fcFit(){const sc=document.querySelector(".fc-scene"),bk=document.querySelector(".fc-back");sc.style.height="";const need=bk.scrollHeight;if(need>bk.clientHeight+2)sc.style.height=(need+4)+"px"}
addEventListener("resize",()=>fcFit());addEventListener("hashchange",()=>setTimeout(fcFit,50));
function flip(){fcFit();$("#fc").classList.toggle("flip")}
$("#fc").onclick=flip;
const next=()=>{if(!order.length)return;pos=(pos+1)%order.length;showCard()};
$("#fcPrev").onclick=()=>{if(!order.length)return;pos=(pos-1+order.length)%order.length;showCard()};
function fcToast(t){let e=document.getElementById("fcToast");if(!e){e=document.createElement("div");e.id="fcToast";document.body.appendChild(e)}
  e.textContent=t;e.classList.add("on");clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove("on"),3200)}
function fcResetIfFull(){const pool=fcPool();if(!pool.length||!pool.every(i=>mastered.has(idOf(i))))return false;
  pool.forEach(i=>mastered.delete(idOf(i)));save();order=pool.slice();pos=0;petals(30);
  fcToast("🎉 Semua sudah hafal! Diulang lagi dari awal.");showCard();return true}
$("#fcYes").onclick=()=>{if(!order.length)return;mastered.add(idOf(order[pos]));save();petals(8);
  if(fcResetIfFull())return;
  if($("#fcOnly").checked){order.splice(pos,1);if(pos>=order.length)pos=0;showCard()}else next()};
$("#fcNo").onclick=()=>{if(!order.length)return;mastered.delete(idOf(order[pos]));save();next()};
$("#fcShuf").onclick=()=>buildDeck(true);
$("#fcOnly").onchange=()=>buildDeck();
document.addEventListener("keydown",e=>{if(location.hash!=="#flashcard"||e.target.tagName==="INPUT")return;
  if(e.code==="Space"){e.preventDefault();flip()}else if(e.key==="ArrowRight")next();else if(e.key==="ArrowLeft")$("#fcPrev").click()});

/* quiz */
const QLV=["N5","N4","N3","N2"];
let qs=[],qi=0,score=0,qMode="mix",qLv=store.get("qLv","N3");if(!QLV.includes(qLv))qLv="N3";
const starOK=lv=>new Set(STAR_ALL.filter(x=>x.lv===lv).map(x=>x.full)).size>=10;
function qAvail(){document.querySelectorAll(".qmode").forEach(b=>{const m=b.dataset.m,no=((m==="read"||m==="vocab")&&!VOCAB[qLv])||(m==="star"&&!starOK(qLv));b.disabled=no;b.style.opacity=no?.45:1;b.title=no?(m==="star"?"Soal bintang "+qLv+" belum tersedia":"Kosakata "+qLv+" belum tersedia"):""})}
lvTabs($("#qLv"),qLv,null,l=>{qLv=l;store.set("qLv",l);qAvail()},QLV);
const CLOZE={};
QLV.forEach(lv=>{CLOZE[lv]=[];BUNPOU.filter(g=>g.L===lv).forEach(g=>[...(g.c||[]),...(g.s||[])].forEach(e=>{const m=e.jp.match(/<b>/g);if(!m||m.length!==1)return;const before=stripH(e.jp.split("<b>")[0]).trim();if(!before||/[、。！？「」]$/.test(before))return;const bt=stripH(e.jp.match(/<b>(.*?)<\/b>/)[1]).trim();if(bt.length>=1&&bt.length<=12)CLOZE[lv].push({g,e,bt})}))});
const scr=c=>/[぀-ゟ]/.test(c)?"h":/[゠-ヿ]/.test(c)?"k":/[一-鿿]/.test(c)?"j":"o";
function pickSimilar(pool,it,n){
  const sc=x=>Math.abs(x.bt.length-it.bt.length)+(scr(x.bt[0])===scr(it.bt[0])?0:3)+(x.bt.slice(-1)===it.bt.slice(-1)?-1:0)+Math.random()*3;
  const cand=pool.map(x=>[sc(x),x]).sort((a,b)=>a[0]-b[0]);
  const out=[],seen=new Set([it.bt]),usedG=new Set([it.g.no]);
  for(const [,x] of cand){if(seen.has(x.bt)||usedG.has(x.g.no))continue;seen.add(x.bt);usedG.add(x.g.no);out.push(x);if(out.length===n)break}
  return out;
}
/* deck: tidak mengulang soal sampai semua soal di level itu habis */
function deckDraw(key,ids,n){
  let seen=new Set(store.get("deck_"+key,[]));
  let avail=ids.filter(x=>!seen.has(x));
  if(avail.length<n){seen=new Set(avail.length?[]:[]);const rest=shuffle(avail);const more=shuffle(ids.filter(x=>!rest.includes(x))).slice(0,Math.max(0,n-rest.length));const pick=[...rest,...more];seen=new Set(more);store.set("deck_"+key,[...seen]);return pick}
  const pick=shuffle(avail).slice(0,n);pick.forEach(x=>seen.add(x));store.set("deck_"+key,[...seen]);return pick;
}
let qCount=store.get("qCount",10);
function pickWrongObj(pool,key,correct,n){const out=[],seen=new Set([correct]);for(const x of shuffle(pool)){const k=key(x);if(!seen.has(k)){seen.add(k);out.push(x)}if(out.length===n)break}return out}
function mkGram(lv,no){
  const G=BUNPOU.filter(g=>g.L===lv);
  if(!CLOZE[lv].length){const g=G[Math.random()*G.length|0];
    const items=shuffle([{txt:g.m,g},...pickWrongObj(G.filter(x=>x!==g),x=>x.m,g.m,3).map(x=>({txt:x.m,g:x}))]);
    return{kind:"gm",g,t:`Apa arti bunpou ini? · ${lv}`,q:g.t,h:"",a:g.m,o:items.map(i=>i.txt),oi:items,ex:`${g.t} = ${g.m}`}}
  const C=CLOZE[lv],mine=no?C.filter(x=>x.g.no===no):C,it=mine[Math.random()*mine.length|0];
  const pool=C.filter(x=>x.g!==it.g&&x.bt!==it.bt&&!x.bt.includes(it.bt)&&!it.bt.includes(x.bt));
  const items=shuffle([{txt:it.bt,g:it.g},...pickSimilar(pool,it,3).map(x=>({txt:x.bt,g:x.g}))]);
  const qh=it.e.jp.replace(/<b>.*?<\/b>/,'<span class="paren">（　　　　）</span>');
  return{kind:"gc",g:it.g,e:it.e,t:`問題 · 文法形式の判断 · ${lv}`,ins:"次の文の（　　）に入れるのに最もよいものを、1・2・3・4から一つ選びなさい。",q:stripH(qh),qh,cls:"sent",h:"",a:it.bt,o:items.map(i=>i.txt),oh:items.map(i=>esc(i.txt)),oi:items,ex:`${it.g.t} — ${it.g.m}. ${stripH(it.e.jp)}`}
}
function gramExplain(q,val){
  const first=g=>(g.p&&g.p[0])||"";
  let h="";
  if(q.kind==="gc"){
    h+=`<div class="fx-sec">Kalimat lengkap</div><div class="fx-sent jp">${q.e.jp}</div><div class="fx-tr">${q.e.tr}</div>`;
    h+=`<p class="fx-key">Kalimat ini butuh pola yang artinya <b>“${esc(q.g.m)}”</b>.</p>`;
  }else{
    h+=`<p class="fx-key"><b class="jp">${esc(q.g.t)}</b> artinya <b>“${esc(q.g.m)}”</b>.</p>`;
  }
  h+=`<div class="fx-sec">Penjelasan tiap pilihan</div>`;
  h+=q.oi.map(it=>{
    const ok=it.txt===q.a,me=it.txt===val,g=it.g;
    const label=q.kind==="gc"?`<b class="jp">${esc(it.txt)}</b><span class="fx-pat">→ pola <span class="jp">${esc(g.t)}</span></span>`:`<b>“${esc(it.txt)}”</b><span class="fx-pat">→ arti dari <span class="jp">${esc(g.t)}</span></span>`;
    let why="";
    if(!ok){
      why=q.kind==="gc"
        ?`Kurang tepat: pola ini artinya “${esc(g.m)}”, sedangkan maksud kalimat ini adalah “${esc(q.g.m)}”.`
        :`Kurang tepat: ini arti dari pola <span class="jp">${esc(g.t)}</span>, bukan <span class="jp">${esc(q.g.t)}</span>.`;
    }else{
      why=q.kind==="gc"?`Tepat: artinya “${esc(g.m)}”, sesuai dengan maksud kalimat.`:`Tepat: inilah arti dari <span class="jp">${esc(g.t)}</span>.`;
    }
    return `<div class="fx-opt ${ok?"ok":"no"}${me?" me":""}"><div class="fx-h"><span class="fx-ic">${ok?"✓":"✗"}</span>${label}${g.lv?`<span class="lvb ${g.lv}">${g.lv}</span>`:""}${me?`<span class="fx-you">pilihanmu</span>`:""}</div>
      <div class="fx-why">${why}</div>${q.kind==="gc"||!ok?`<div class="fx-m"><span class="fx-tag">Arti</span>${esc(g.m)}</div>`:""}${first(g)?`<div class="fx-p"><span class="fx-tag">Penjelasan</span>${first(g)}</div>`:""}<button class="fx-link" onclick="openBunpou(${g.no})">Lihat pola lengkap →</button></div>`;
  }).join("");
  return h;
}
function openBunpou(no){
  const g=BUNPOU[no-1];gLv="Semua";
  document.querySelectorAll("#gLv button").forEach(b=>b.classList.toggle("on",b.dataset.l==="Semua"));
  $("#gSearch").value=stripH(g.t);
  location.hash="tatabahasa";renderGram();
  setTimeout(()=>{const d=document.querySelector(`#gList details[data-no="${no}"]`);if(d){d.open=true;d.scrollIntoView({behavior:"smooth",block:"start"})}},180);
}
const STAR=STAR_ALL;
function mkStar(lv,no){
  const B0=STAR.filter(x=>x.lv===lv);if(!B0.length)return mkGram(lv);
  const B=no?B0.filter(x=>x.no===no):B0;
  const it=B[Math.random()*B.length|0],sp=Math.random()*4|0;
  let perm=shuffle([0,1,2,3]);while(perm.join("")==="0123")perm=shuffle([0,1,2,3]);
  const blanks=[0,1,2,3].map(i=>i===sp?'<span class="sb star"><span>★</span></span>':'<span class="sb"></span>').join("");
  const qh=`${it.pre}${blanks}${it.suf}`;
  return{kind:"st",it,sp,perm,g:BUNPOU[it.no-1],t:`問題 · 文の組み立て · ${lv}`,ins:"次の文の ★ に入る最もよいものを、1・2・3・4から一つ選びなさい。",q:stripH(it.full),qh,cls:"sent",h:"",a:it.tx[sp],o:perm.map(i=>it.tx[i]),oh:perm.map(i=>it.ch[i])};
}
function starExplain(q,val){
  const it=q.it,g=q.g,num=i=>q.perm.indexOf(i)+1;
  let h=`<div class="fx-sec">Susunan yang benar</div><div class="st-row jp">${it.pre?`<span class="st-fix">${it.pre}</span>`:""}${it.ch.map((c,i)=>`<span class="st-ch${i===q.sp?" star":""}"><i>${num(i)}</i>${c}${i===q.sp?'<em>★</em>':""}</span>`).join("")}${it.suf?`<span class="st-fix">${it.suf}</span>`:""}</div>`;
  h+=`<p class="fx-key">Urutan: <b>${[0,1,2,3].map(num).join(" → ")}</b> · jawaban ★ = <b class="jp">${esc(q.a)}</b> (nomor ${num(q.sp)})</p>`;
  if(val!==q.a){const wi=it.tx.indexOf(val);
    h+=`<div class="fx-opt no me"><div class="fx-h"><span class="fx-ic">✗</span><b class="jp">${esc(val)}</b><span class="fx-you">pilihanmu</span></div><div class="fx-why">Bagian ini seharusnya berada di <b>posisi ke-${wi+1}</b>, sedangkan ★ ada di <b>posisi ke-${q.sp+1}</b>. Yang tepat untuk ★ adalah <b class="jp">${esc(q.a)}</b>.</div></div>`;}
  h+=`<div class="fx-sec">Kalimat lengkap</div><div class="fx-sent jp">${it.full}</div><div class="fx-tr">${it.tr}</div>`;
  const rum=(g.r||[]).slice(0,4).map(x=>{const m=stripH(x).match(RUMUS_RE);return `<div class="st-rum">${m?`<small>${esc(m[1])}:</small> `+rcode(x.slice(x.indexOf(" - ")+3)):rcode(x)}</div>`}).join("");
  h+=`<div class="fx-sec">Kunci susunan</div><div class="fx-opt ok"><div class="fx-h"><span class="fx-ic">✓</span>pola <b class="jp">${esc(g.t)}</b>${g.lv?`<span class="lvb ${g.lv}">${g.lv}</span>`:""}</div>
    <div class="fx-m"><span class="fx-tag">Arti</span>${esc(g.m)}</div>${rum?`<div class="fx-r"><span class="fx-tag">Rumus</span>${rum}</div>`:""}${g.p&&g.p[0]?`<div class="fx-p"><span class="fx-tag">Penjelasan</span>${g.p[0]}</div>`:""}
    <div class="fx-why" style="margin-top:8px">Tips: cari dulu bagian bunpou-nya (<b class="jp">${esc(stripH(it.full.match(/<b>(.*?)<\/b>/)?.[1]||""))}</b>), sambungkan dengan bentuk kata sebelumnya sesuai rumus, lalu susun bagian sisanya supaya kalimat masuk akal.</div>
    <button class="fx-link" onclick="openBunpou(${g.no})">Lihat pola lengkap →</button></div>`;
  return h;
}
const VQSRC={};
function mkQ(type,lv,id){const q=mkQ0(type,lv,id);q._t=type;q._id=id;return q}
function mkQ0(type,lv,id){
  const V=VOCAB[lv];
  if(type==="gram")return mkGram(lv,id);
  if(type==="star")return mkStar(lv,id);
  if(type==="kanji"){const i=id??(Math.random()*KANJI.length|0),k=KANJI[i];
    return{t:"Apa arti kanji ini?",q:k[0],cls:"kanji",h:"",a:k[3],o:shuffle([k[3],...pickWrong(KANJI.map(x=>x[3]),k[3],3)]),ex:`${k[0]} = ${k[3]} · ${k[4]}（${k[5]}）`}}
  if(type==="read"){const v=V[id??(Math.random()*V.length|0)];
    return{t:`Bagaimana cara bacanya? · ${lv}`,q:v[0],h:"",a:v[1],o:shuffle([v[1],...pickWrong(V.map(x=>x[1]),v[1],3)]),ex:`${v[0]}（${v[1]}）= ${v[2]}`}}
  if(type==="vocab"){const v=V[id??(Math.random()*V.length|0)];
    if(lv==="N2"){const k=v[0]+"|"+v[1],src=[];if(VINDAY.has(k))src.push("ck");if(NMIN.has(k))src.push("nm");
      const sc=VQSRC[id]&&src.includes(VQSRC[id])?VQSRC[id]:src.length?src[Math.random()*src.length|0]:"ck",dd=sc==="nm"?NMDAY:VDAY,day=Object.keys(dd).find(d=>dd[d].includes(k));
      const P=V.filter(x=>{const kk=x[0]+"|"+x[1];return VINDAY.has(kk)||NMIN.has(kk)}),PS=P.filter(x=>x[3]===v[3]);
      const wrong=pickWrong((PS.length>20?PS:P).map(x=>x[2]),v[2],3);
      const tag=(sc==="nm"?"森 Nihongo no Mori":"Day Utama")+(day?" · Day "+day:"");
      const exs=(EXV[k]||[]).slice(0,2);
      const exh=`<div class="vq-ans"><span class="jp">${esc(v[0])}</span>（<span class="jp">${esc(v[1])}</span>）= ${esc(v[2])}<span class="vq-src">${tag}</span></div>`+(exs.length?`<div class="vq-sec">Contoh kalimat</div>`+exs.map(e=>`<div class="vq-ex"><div class="vq-jp jp">${furiH(e[0])}</div><div class="vq-tr">${esc(e[1])}</div></div>`).join(""):"");
      return{t:`Apa arti kata ini? · N2 · ${tag}`,q:v[0],h:v[1],a:v[2],o:shuffle([v[2],...wrong]),ex:`${v[0]}（${v[1]}）= ${v[2]}`,exh}}
    return{t:`Apa arti kata ini? · ${lv}`,q:v[0],h:v[1],a:v[2],o:shuffle([v[2],...pickWrong(V.map(x=>x[2]),v[2],3)]),ex:`${v[0]}（${v[1]}）= ${v[2]}`}}
}
function poolIds(type,lv){
  if(type==="kanji")return KANJI.map((_,i)=>i);
  if(type==="vocab"&&lv==="N2")return VOCAB.N2.map((v,i)=>[v,i]).filter(([v])=>{const k=v[0]+"|"+v[1];return VINDAY.has(k)||NMIN.has(k)}).map(([,i])=>i);
  if(type==="read"||type==="vocab")return VOCAB[lv]?VOCAB[lv].map((_,i)=>i):[];
  if(type==="gram")return [...new Set(CLOZE[lv].map(x=>x.g.no))];
  if(type==="star")return [...new Set(STAR.filter(x=>x.lv===lv).map(x=>x.no))];
  return [];
}
function startQuiz(m){
  if((m==="read"||m==="vocab")&&!VOCAB[qLv])return;
  if(m==="star"&&!starOK(qLv))return;
  qMode=m;
  const types=m==="mix"?(VOCAB[qLv]?["kanji","read","vocab","gram"]:["kanji","gram"]).concat(starOK(qLv)?["star"]:[]):[m];
  const N=qCount;
  // bagi jumlah soal ke tiap jenis, dibatasi jumlah soal unik yang tersedia
  const cap={};types.forEach(t=>cap[t]=poolIds(t,qLv).length);
  const want={};types.forEach(t=>want[t]=0);
  let left=N,guard=0;
  while(left>0&&guard++<10000){let added=false;for(const t of types){if(left>0&&want[t]<cap[t]){want[t]++;left--;added=true}}if(!added)break}
  qs=[];
  const usedPat=new Set();
  for(const t of types){
    if(!want[t])continue;
    const isPat=t==="gram"||t==="star",pool=poolIds(t,qLv).filter(x=>!isPat||!usedPat.has(x));
    let ids;
    if(t==="vocab"&&qLv==="N2"){const K=i=>VOCAB.N2[i][0]+"|"+VOCAB.N2[i][1],n=Math.min(want[t],pool.length),na=Math.ceil(n/2)-(Math.random()<.5&&n%2?1:0);
      const A=deckDraw("vocab_N2_ck",pool.filter(i=>VINDAY.has(K(i))),na);A.forEach(i=>VQSRC[i]="ck");
      const B=deckDraw("vocab_N2_nm",pool.filter(i=>NMIN.has(K(i))&&!A.includes(i)),n-A.length);B.forEach(i=>VQSRC[i]="nm");ids=[...A,...B];}
    else ids=deckDraw(t+"_"+(t==="kanji"?"all":qLv),pool,Math.min(want[t],pool.length));
    for(const id of ids){if(isPat)usedPat.add(id);qs.push(mkQ(t,qLv,id))}
  }
  // isi kekurangan (kalau ada) dengan jenis soal lain yang masih punya stok
  for(const t of types){
    if(qs.length>=N)break;
    const isPat=t==="gram"||t==="star";
    const used=new Set(qs.filter(q=>q._t===t).map(q=>q._id));
    const pool=poolIds(t,qLv).filter(x=>!(isPat?usedPat.has(x):used.has(x)));
    for(const id of shuffle(pool)){if(qs.length>=N)break;if(isPat)usedPat.add(id);qs.push(mkQ(t,qLv,id))}
  }
  qs=shuffle(qs);
  qi=0;score=0;$("#qStart").style.display="none";$("#qEnd").style.display="none";$("#qPlay").style.display="block";showQ();
}
function showQ(){
  const q=qs[qi];$("#qPos").textContent=`Soal ${qi+1} / ${qs.length}`;$("#qScore").textContent=`Skor: ${score}`;$("#qBar").style.width=(qi/qs.length*100)+"%";
  $("#qType").textContent=q.t;$("#qIns").textContent=q.ins||"";$("#qIns").style.display=q.ins?"block":"none";if(q.qh)$("#qQ").innerHTML=q.qh;else $("#qQ").textContent=q.q;$("#qQ").className="qq "+(q.cls||"");$("#qHint").textContent=q.h;
  $("#qFb").className="feedback";$("#qNext").style.display="none";
  $("#qOpts").innerHTML=q.o.map((o,i)=>`<button class="opt${q.oh?" optst":""}">${q.oh?`<span class="onum">${i+1}</span><span class="jp">${q.oh[i]}</span>`:esc(o)}</button>`).join("");
  $("#qOpts").className="opts"+(q.kind==="mg"&&q.m.s===6?" mg6":"");
  $("#qOpts").querySelectorAll(".opt").forEach((b,i)=>b.onclick=()=>answer(b,q.o[i]));
}
function answer(btn,val){
  const q=qs[qi],ok=val===q.a;
  $("#qOpts").querySelectorAll(".opt").forEach((b,i)=>{b.disabled=true;if(q.o[i]===q.a)b.classList.add("ok")});
  if(!ok)btn.classList.add("no");else{score++;petals(6)}
  const fb=$("#qFb");fb.className="feedback show";fb.style.background=ok?"var(--matcha-soft)":"var(--red-soft)";
  q.got=ok;
  const verdict=q.kind==="mg"?(ok?"✓ 正解！Benar. ":`✗ 残念… Jawaban: <b>${q.m.a+1}</b>　<span class="jp" style="font-weight:400">${q.m.s===6?"":esc(q.a)}</span>`):(ok?"✓ 正解！Benar. ":"✗ 残念… Jawaban: <b>"+esc(q.a)+"</b>"+(/[.。…!?]$/.test(q.a)?" ":". "));
  fb.innerHTML=q.kind==="p9"?`<div class="fx-verdict">${verdict}</div>${p9Explain(q,val)}`:q.kind==="mg"?`<div class="fx-verdict">${verdict}</div>${mgExplain(q,val)}`:q.kind==="st"?`<div class="fx-verdict">${verdict}</div>${starExplain(q,val)}`:q.oi?`<div class="fx-verdict">${verdict}</div>${gramExplain(q,val)}`:q.exh?`<div class="fx-verdict">${verdict}</div>${q.exh}`:verdict+"<br><span style='font-weight:500'>"+esc(q.ex)+"</span>";
  $("#qScore").textContent=`Skor: ${score}`;$("#qNext").style.display="inline-flex";$("#qNext").textContent=qi===qs.length-1?"Lihat hasil →":"Lanjut →";
}
$("#qNext").onclick=()=>{qi++;if(qi<qs.length)showQ();else{endQuiz()}window.scrollTo({top:0,behavior:"smooth"})};
$("#qQuit").onclick=()=>{$("#qPlay").style.display="none";$("#qEnd").style.display="none";$("#qStart").style.display="block";window.scrollTo({top:0})};
$("#qRestart").onclick=()=>qMode==="mg"?startMG(mgTest):startQuiz(qMode);
function endQuiz(){
  $("#qPlay").style.display="none";$("#qEnd").style.display="block";const N=qs.length,pct=Math.round(score/N*100);$("#qFinal").textContent=score+"/"+N;
  const bp=store.get("bestPct",-1),best=bp;const isRec=pct>bp;if(isRec){store.set("bestPct",pct);store.set("bestTxt",score+"/"+N)}
  const msg=pct>=90?["すばらしい！ Luar biasa!",`Kamu siap menghadapi ${qMode==="mg"?"N2":qLv}!`]:pct>=70?["よくできました！ Bagus!","Sedikit lagi menuju sempurna."]:pct>=40?["がんばって！ Semangat!","Ulangi materinya lalu coba lagi."]:["七転び八起き","Jatuh tujuh kali, bangkit delapan kali. Coba lagi!"];
  $("#qMsg").textContent=msg[0];$("#qSub").textContent=msg[1]+` (${pct}%)`+(isRec?" 🏆 Rekor baru!":"");
  if(pct>=70)petals(30);updateStats();if(qMode==="mg")mgEnd();
}
document.querySelectorAll(".qmode").forEach(b=>b.onclick=()=>startQuiz(b.dataset.m));qAvail();
$("#qCnt").innerHTML=[10,20,30,50,100].map(n=>`<button class="fchip${n===qCount?" on":""}" data-n="${n}">${n}</button>`).join("");
$("#qCnt").onclick=e=>{const b=e.target.closest(".fchip");if(!b)return;qCount=+b.dataset.n;store.set("qCount",qCount);document.querySelectorAll("#qCnt .fchip").forEach(x=>x.classList.toggle("on",x===b))};
$("#qAgain").onclick=()=>qMode==="mg"?startMG(mgTest):startQuiz(qMode);
$("#qMenu").onclick=()=>{$("#qEnd").style.display="none";$("#qStart").style.display="block"};


/* ===== Tes Moji-Goi N2 ===== */
let MG=[];try{MG=DATA.mgData}catch(e){}
const MG_NAME={1:"漢字読み",2:"表記",3:"語形成",4:"文脈規定",5:"言い換え類義",6:"用法"};
const MG_INS={1:"＿＿＿の言葉の読み方として最もよいものを、1・2・3・4から一つ選びなさい。",2:"＿＿＿の言葉を漢字で書くとき、最もよいものを、1・2・3・4から一つ選びなさい。",3:"（　　）に入れるのに最もよいものを、1・2・3・4から一つ選びなさい。",4:"（　　）に入れるのに最もよいものを、1・2・3・4から一つ選びなさい。",5:"＿＿＿の言葉に意味が最も近いものを、1・2・3・4から一つ選びなさい。",6:"次の言葉の使い方として最もよいものを、1・2・3・4から一つ選びなさい。"};
let mgTest=0,mgPartSel=store.get("mg_part","all");
const MG_PARTS={all:["問題1–9",54],mg:["文字・語彙 (1–6)",32],gr:["文法 (7–9)",22]};
Object.assign(MG_NAME,{7:"文法形式の判断",8:"文の組み立て",9:"文章の文法"});
let G9={star:[],p9:[]};try{G9=DATA.g9Data}catch(e){}
function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function sshuffle(a,r){a=a.slice();for(let i=a.length-1;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
let MG_PLAN=null;
function mgPlan(){if(MG_PLAN)return MG_PLAN;const r=rng(20261116);
  const C=CLOZE.N2,ord=sshuffle(C.map((_,i)=>i),r),used=new Set();let ci=0;
  const S=sshuffle([...STAR.filter(x=>x.lv==="N2").map(x=>({...x,sp:null})),...G9.star.map(x=>({...x,ch:x.tx.map(esc),pre:esc(x.pre),suf:esc(x.suf),full:esc(x.pre+x.tx.join("")+x.suf),lv:"N2"}))],r);
  MG_PLAN=MG.map((_,t)=>{const g=[],nos=new Set();let tries=0;
    while(g.length<12&&tries<ord.length*2){const idx=ord[ci%ord.length];ci++;tries++;if(nos.has(C[idx].g.no)||used.has(idx))continue;nos.add(C[idx].g.no);used.add(idx);g.push(idx)}
    if(used.size>=ord.length-12)used.clear();
    const o=(t*5)%S.length,st=S.slice(o,o+5).map(x=>({...x,sp:x.sp??(r()*4|0)}));
    return{g,st,p:G9.p9[t%G9.p9.length]}});
  return MG_PLAN}
function mgGramQ(idx,num,t){const C=CLOZE.N2,it=C[idx];
  const pool=C.filter(x=>x.g!==it.g&&x.bt!==it.bt&&!x.bt.includes(it.bt)&&!it.bt.includes(x.bt));
  const items=shuffle([{txt:it.bt,g:it.g},...pickSimilar(pool,it,3).map(x=>({txt:x.bt,g:x.g}))]);
  const qh=it.e.jp.replace(/<b>.*?<\/b>/,'<span class="paren">（　　　　）</span>');
  return{kind:"gc",g:it.g,e:it.e,sec:7,t:`問題7　文法形式の判断 · Tes ${t+1}`,ins:"次の文の（　　）に入れるのに最もよいものを、1・2・3・4から一つ選びなさい。",q:stripH(qh),qh:`<span class="mg-no">${num}</span>${qh}`,cls:"sent",h:"",a:it.bt,o:items.map(i=>i.txt),oh:items.map(i=>esc(i.txt)),oi:items}}
function mgStarQ(it,num,t){const sp=it.sp;let perm=shuffle([0,1,2,3]);while(perm.join("")==="0123")perm=shuffle([0,1,2,3]);
  const blanks=[0,1,2,3].map(i=>i===sp?'<span class="sb star"><span>★</span></span>':'<span class="sb"></span>').join("");
  return{kind:"st",it,sp,perm,g:BUNPOU[it.no-1],sec:8,t:`問題8　文の組み立て · Tes ${t+1}`,ins:"次の文の ★ に入る最もよいものを、1・2・3・4から一つ選びなさい。",q:stripH(it.full),qh:`<span class="mg-no">${num}</span>${it.pre}${blanks}${it.suf}`,cls:"sent",h:"",a:it.tx[sp],o:perm.map(i=>it.tx[i]),oh:perm.map(i=>it.ch[i])}}
function mgP9Q(P,k,t){const qd=P.q[k],o=shuffle(qd.o.slice());
  const txt=esc(P.t).replace(/\{(\d)\}/g,(m,d)=>`<span class="p9b${+d===k+1?" on":""}">${49+ +d}</span>`).replace(/\n/g,"<br>　");
  return{kind:"p9",P,k,qd,sec:9,t:`問題9　文章の文法 · Tes ${t+1}`,ins:"次の文章を読んで、文章全体の内容を考えて、50 から 54 の中に入る最もよいものを、1・2・3・4から一つ選びなさい。",qh:`<div class="p9txt">　${txt}</div><div class="p9ask"><span class="mg-no">${50+k}</span></div>`,cls:"p9q",h:"",a:qd.o[qd.a],o,oh:o.map(esc)}}
function p9Explain(q,val){const P=q.P,qd=q.qd;
  const full=esc(P.t).replace(/\{(\d)\}/g,(m,d)=>{const x=P.q[d-1],w=esc(x.o[x.a]);return +d===q.k+1?`<u><b>${w}</b></u>`:w}).replace(/\n/g,"<br>　");
  let h=`<div class="fx-sec">Isi teks</div><div class="fx-tr">${esc(P.sum)}</div>`;
  h+=`<p class="fx-key">${esc(qd.ex)}</p>`;
  h+=`<div class="fx-sec">Penjelasan tiap pilihan</div>`+q.o.map((o,i)=>{const ok=o===q.a,me=o===val;
    return `<div class="fx-opt ${ok?"ok":"no"}${me?" me":""}"><div class="fx-h"><span class="fx-ic">${ok?"✓":"✗"}</span><span class="onum">${i+1}</span><b class="jp" style="font-weight:400">${esc(o)}</b>${me?`<span class="fx-you">pilihanmu</span>`:""}</div><div class="fx-why">${ok?"Tepat, sesuai alur dan tata bahasa kalimat.":"Tidak cocok dengan alur teks atau tata bahasa di bagian ini."}</div></div>`}).join("");
  h+=`<div class="fx-sec">Teks lengkap dengan jawaban</div><div class="fx-sent jp" style="font-size:15px;line-height:2">　${full}</div>`;
  return h}
function mgGrid(){const best=store.get("mg_best",{}),part=mgPartSel,n=MG_PARTS[part][1];
  $("#mgPart").innerHTML=Object.entries(MG_PARTS).map(([k,v])=>`<button class="fchip${k===part?" on":""}" data-p="${k}">${v[0]}</button>`).join("");
  $("#mgGrid").innerHTML=MG.map((_,i)=>{const b=best[(part==="mg"?"":part+":")+(i+1)];return `<button class="mg-t${b!=null?" done":""}" data-t="${i}"><b>Tes ${i+1}</b><small>${b!=null?"Terbaik "+b+"/"+n:n+" soal"}</small></button>`}).join("")}
$("#mgGrid").onclick=e=>{const b=e.target.closest(".mg-t");if(b)startMG(+b.dataset.t)};
$("#mgPart").onclick=e=>{const b=e.target.closest(".fchip");if(!b)return;mgPartSel=b.dataset.p;store.set("mg_part",mgPartSel);mgGrid()};
function startMG(t){
  mgTest=t;qMode="mg";qs=[];const part=mgPartSel;
  if(part!=="gr")MG[t].forEach((m,i)=>qs.push({kind:"mg",m,sec:m.s,t:`問題${m.s}　${MG_NAME[m.s]} · Tes ${t+1}`,ins:MG_INS[m.s],
      qh:m.s===6?`<span class="mg-no">${i+1}</span>${esc(m.w)}`:`<span class="mg-no">${i+1}</span>${m.q}`,cls:m.s===6?"mgw":"mgq",h:"",a:m.o[m.a],o:m.o,oh:m.o.map(esc)}));
  if(part!=="mg"){const pl=mgPlan()[t];
    pl.g.forEach((idx,i)=>qs.push(mgGramQ(idx,33+i,t)));
    pl.st.forEach((it,i)=>qs.push(mgStarQ(it,45+i,t)));
    for(let k=0;k<5;k++)qs.push(mgP9Q(pl.p,k,t));}
  qi=0;score=0;$("#qStart").style.display="none";$("#qEnd").style.display="none";$("#qPlay").style.display="block";showQ();
}
function mgFull(m){
  const ans=m.o[m.a];
  if(m.s===1)return m.q.replace(/<u>(.*?)<\/u>/,`<ruby><u>$1</u><rt>${esc(ans)}</rt></ruby>`);
  if(m.s===2)return m.q.replace(/<u>(.*?)<\/u>/,`<u>${esc(ans)}</u>`);
  if(m.s===3||m.s===4)return m.q.replace(/<span class="paren">.*?<\/span>/,`<u>${esc(ans)}</u>`);
  if(m.s===5)return m.q;
  return esc(ans).replace(esc(m.w),`<u>${esc(m.w)}</u>`);
}
function mgExplain(q,val){
  const m=q.m;let h="";
  h+=`<div class="fx-sec">Kalimat lengkap</div><div class="fx-sent jp">${mgFull(m)}</div>${m.tr?`<div class="fx-tr">${esc(m.tr)}</div>`:""}`;
  const key={1:`Bacaan <b class="jp">${esc(m.w)}</b> adalah <b class="jp">${esc(m.o[m.a])}</b>.`,
    2:`<b class="jp">${esc(m.r)}</b> ditulis <b class="jp">${esc((m.ow||m.o)[m.a])}</b>.`,
    3:`Kata yang terbentuk: <b class="jp">${esc(m.w)}</b>.`,
    4:`Yang cocok dengan konteks kalimat: <b class="jp">${esc(m.o[m.a])}</b>.`,
    5:`<b class="jp">${esc(m.sur||m.w)}</b> artinya paling dekat dengan <b class="jp">${esc(m.o[m.a])}</b>.`,
    6:`Pemakaian <b class="jp">${esc(m.w)}</b> yang benar ada di pilihan <b>${m.a+1}</b>.`}[m.s];
  h+=`<p class="fx-key">${key}${m.m?`<br><span class="fx-tag">Arti</span><span class="jp">${esc(m.w)}</span>${m.r&&m.s!==1&&m.r!==m.w?`（${esc(m.r)}）`:""} = ${esc(m.m)}`:""}</p>`;
  h+=`<div class="fx-sec">Penjelasan tiap pilihan</div>`;
  h+=m.o.map((o,i)=>{const ok=i===m.a,me=o===val;let why="";const e=m.e[i]||"";
    if(m.s===6){
      if(ok)why=`Tepat. ${esc(e)}`;
      else{const [y,yr,ym,ytr]=e.split("|");why=`Salah: kata <span class="jp">${esc(m.w)}</span> tidak cocok di sini. Kalimat ini seharusnya memakai <b class="jp">${esc(y)}</b>${yr&&yr!==y?`（${esc(yr)}）`:""}${ym?` = ${esc(ym)}`:""}.${ytr?`<br><span class="fx-tr" style="display:inline">${esc(ytr)}</span>`:""}`}
    }else if(ok){why="Tepat."+(e&&m.s!==1?` ${esc(e)}`:"")}
    else{
      why={1:e?`Salah: ini ${esc(e)}, bukan bacaan <span class="jp">${esc(m.w)}</span>.`:`Salah: bacaan ini tidak ada / tidak tepat untuk <span class="jp">${esc(m.w)}</span>.`,
        2:e?`Salah: ${esc(e)} — kata lain.`:`Salah: kombinasi kanji ini tidak dipakai untuk “${esc(m.r)}”.`,
        3:e?`Salah: ${esc(e)} — tidak cocok dengan kalimat.`:`Salah: <span class="jp">${esc(o)}</span> tidak membentuk kata yang tepat di sini.`,
        4:`Salah${e?`: ${esc(e)}`:""} — maknanya tidak cocok dengan kalimat.`,
        5:`Salah${e?`: ${esc(e)}`:""} — artinya berbeda dari <span class="jp">${esc(m.sur||m.w)}</span>.`}[m.s]}
    return `<div class="fx-opt ${ok?"ok":"no"}${me?" me":""}"><div class="fx-h"><span class="fx-ic">${ok?"✓":"✗"}</span><span class="onum">${i+1}</span><b class="jp" style="font-weight:400">${esc(o)}</b>${me?`<span class="fx-you">pilihanmu</span>`:""}</div><div class="fx-why">${why}</div></div>`}).join("");
  return h;
}
function mgEnd(){
  const per={};qs.forEach(q=>{const s=q.sec;per[s]=per[s]||[0,0];per[s][1]++;if(q.got)per[s][0]++});
  const best=store.get("mg_best",{});const k=(mgPartSel==="mg"?"":mgPartSel+":")+(mgTest+1);if(best[k]==null||score>best[k]){best[k]=score;store.set("mg_best",best)}
  $("#qSub").insertAdjacentHTML("beforeend",`<div class="mg-break">${Object.keys(per).map(s=>`<span class="jp">問題${s} ${MG_NAME[s]}</span><span>${per[s][0]}/${per[s][1]}</span>`).join("")}</div>`);
  mgGrid();
}
mgGrid();

/* sakura */
function petals(n){for(let i=0;i<n;i++){const p=document.createElement("div");p.className="petal";p.style.left=Math.random()*100+"vw";
  p.style.setProperty("--dx",(Math.random()*200-100)+"px");p.style.animationDuration=(3+Math.random()*3)+"s";p.style.animationDelay=Math.random()*.8+"s";
  document.body.appendChild(p);setTimeout(()=>p.remove(),7000)}}

/* mascot */
const TIPS=[["がんばって！","Semangat belajarnya!"],["継続は力なり","Konsistensi adalah kekuatan."],["七転び八起き","Jatuh 7 kali, bangkit 8 kali."],["千里の道も一歩から","Perjalanan 1000 mil dimulai dari satu langkah."],["少しずつでいいよ","Sedikit demi sedikit juga tidak apa-apa."],["今日も一緒に勉強しよう！","Ayo belajar bareng hari ini!"]];
let bt;$("#mascotBtn").onclick=()=>{const t=TIPS[Math.random()*TIPS.length|0];const b=$("#bubble");b.innerHTML=`<span class="jp">${t[0]}</span>${t[1]}`;b.classList.add("show");petals(5);clearTimeout(bt);bt=setTimeout(()=>b.classList.remove("show"),3500)};

/*DK-JS*/
let DKMAIN={},DKNM={};try{DKMAIN=DATA.dkData}catch(e){}try{DKNM=DATA.dkNMData}catch(e){}
let dkSrc=store.get("dkSrc","ck");if(dkSrc!=="nm")dkSrc="ck";
let DK=dkSrc==="nm"?DKNM:DKMAIN;
const DKVM={};VOCAB.N2.forEach(v=>(v[4]||"").split(",").forEach(d=>{if(d){(DKVM[d]=DKVM[d]||[]).push(v)}}));
const DKVN={};{const bk={};VOCAB.N2.forEach(v=>bk[v[0]+"|"+v[1]]=v);Object.keys(NMDAY).forEach(d=>DKVN[d]=NMDAY[d].map(k=>bk[k]).filter(Boolean))}
let DKV=dkSrc==="nm"?DKVN:DKVM;
const DKMAX=()=>dkSrc==="nm"?NMDN.length:75;
const KJ={};KANJI.forEach(k=>KJ[k[0]]=k);
let dkCur=0;
const dkPlain=a=>a.map(x=>typeof x==="string"?x:Array.isArray(x)?x[0]:"").join("");
function dkSeg(a,n){const furi=$("#dkFuri").checked;return a.map(x=>{if(typeof x==="string")return esc(x);if(!Array.isArray(x))return x.u?'<span class="dk-u">':'</span>';if(x[2]==="x")return furi?furiH(x[1]):esc(x[0]);
  const d=x[2]==="v"&&DK[n].u.includes(x[3]);return `<span class="dk-w${d?" dk-d":""}" data-t="${x[2]}" data-r="${esc(String(x[3]))}">${furi?furiH(x[1]):esc(x[0])}</span>`}).join("")}
function renderDkList(){srcSw($("#dkSrc"),dkSrc,s=>{dkSrc=s;store.set("dkSrc",s);DK=s==="nm"?DKNM:DKMAIN;DKV=s==="nm"?DKVN:DKVM;renderDkList()},{ck:"Day 1–75",nm:"Day 1–"+NMDN.length});const n=Object.keys(DK).length;$("#dkCount").textContent=`${SRCN[dkSrc]} · ${n} dari ${DKMAX()} bacaan tersedia`;
  let h="";for(let i=1;i<=DKMAX();i++){const o=DK[i];
    h+=o?`<button class="dk-day" data-n="${i}"><b>Day ${i}</b><span class="jp">${esc(dkPlain(o.t))}</span><small>${esc(o.g)}</small></button>`:`<button class="dk-day lock" disabled><b>Day ${i}</b><span class="jp">（準備中）</span><small>Segera</small></button>`}
  $("#dkGrid").innerHTML=h}
function dkNei(n,d){let i=n+d;while(i>=1&&i<=DKMAX()&&!DK[i])i+=d;return DK[i]?i:0}
function openDk(n){if(!DK[n])return;dkCur=n;store.set("dkLast",n);const o=DK[n];
  $("#dkList").style.display="none";$("#dkRead").style.display="";
  $("#dkTag").textContent=`${dkSrc==="nm"?"Nihongo no Mori N2 · ":""}Day ${n} · ${o.g}`;renderDk();
  const p=dkNei(n,-1),q=dkNei(n,1);["#dkPrev","#dkPrev2"].forEach(s=>{$(s).disabled=!p});["#dkNext","#dkNext2"].forEach(s=>{$(s).disabled=!q});
  window.scrollTo({top:0,behavior:"instant"})}
function renderDk(){const n=dkCur,o=DK[n];if(!o)return;
  $("#dkTitle").innerHTML=dkSeg(o.t,n);
  $("#dkText").innerHTML=o.p.map((p,i)=>`<p>${dkSeg(p,n)}</p>${o.tr[i]?`<div class="dk-tr">${esc(o.tr[i])}</div>`:""}`).join("");
  $("#dkText").classList.toggle("dk-mark",$("#dkMark").checked);$("#dkText").classList.toggle("dk-showtr",$("#dkTr").checked);
  $("#dkTitle").classList.toggle("dk-mark",$("#dkMark").checked);
  const all=DKV[n]||[],used=new Set(o.u);
  $("#dkVh").textContent=`Kosakata Day ${n} · ${o.u.length} dari ${all.length} muncul di bacaan`;
  $("#dkVl").innerHTML=all.map(v=>{const k=v[0]+"|"+v[1];return `<button class="dk-vc${used.has(k)?" on":""}" data-k="${esc(k)}"><span class="jp">${esc(v[0])}</span>${used.has(k)?" ✓":""}</button>`}).join("")}
function openGloss(g){const [lem,rd,mean]=g;VMCUR=null;$("#vmBack").hidden=true;
  let h=`<div class="vm-head"><div class="vm-w jp">${esc(lem)}</div>${rd&&rd!==lem?`<div class="vm-r jp">${esc(rd)}</div>`:""}<div class="vm-m">${esc(mean)}</div><div class="vm-tag">Glosarium dokkai</div></div>`;
  h+=kjSec(lem);
  const vk=Object.keys(VBYK).find(k=>k.split("|")[0]===lem);
  if(vk)h+=`<div class="vm-sec">Ada di daftar kosakata</div><button class="vm-rel" data-k="${esc(vk)}"><span class="jp">${esc(lem)}</span><small>Buka detail kosakata →</small></button>`;
  $("#vmBody").innerHTML=h;$("#vModal").classList.add("show");$("#vModal .card").scrollTop=0}
$("#dkGrid").onclick=e=>{const b=e.target.closest(".dk-day");if(b&&!b.disabled)openDk(+b.dataset.n)};
$("#dkBack").onclick=()=>{$("#dkRead").style.display="none";$("#dkList").style.display="";renderDkList();window.scrollTo({top:0,behavior:"instant"})};
["#dkPrev","#dkPrev2"].forEach(s=>$(s).onclick=()=>openDk(dkNei(dkCur,-1)));
["#dkNext","#dkNext2"].forEach(s=>$(s).onclick=()=>openDk(dkNei(dkCur,1)));
$("#dkFuri").onchange=()=>{store.set("dkFuri",$("#dkFuri").checked);renderDk()};
$("#dkMark").onchange=()=>{store.set("dkMark",$("#dkMark").checked);$("#dkText").classList.toggle("dk-mark",$("#dkMark").checked);$("#dkTitle").classList.toggle("dk-mark",$("#dkMark").checked)};
$("#dkTr").onchange=()=>$("#dkText").classList.toggle("dk-showtr",$("#dkTr").checked);
$("#dkFuri").checked=store.get("dkFuri",false);$("#dkMark").checked=store.get("dkMark",true);
$("#v-dokkai").addEventListener("click",e=>{
  const w=e.target.closest(".dk-w");
  if(w){VMH=[];if(w.dataset.t==="v")openVocab(w.dataset.r);else openGloss(DK[dkCur].gl[+w.dataset.r]);return}
  const c=e.target.closest(".dk-vc");if(c){VMH=[];openVocab(c.dataset.k);return}
});
renderDkList();
/*DK-JS-END*/

/* routing */
const VIEWS=["beranda","kanji","kosakata","tatabahasa","dokkai","flashcard","kuis"];
function route(){const v=VIEWS.includes(location.hash.slice(1))?location.hash.slice(1):"beranda";
  document.querySelectorAll(".view").forEach(s=>s.classList.toggle("show",s.id==="v-"+v));
  document.querySelectorAll("#links a").forEach(a=>a.classList.toggle("active",a.dataset.v===v));
  const act=document.querySelector("#links a.active");if(act)act.scrollIntoView({inline:"center",block:"nearest"});
  window.scrollTo({top:0,behavior:"instant"});
}
addEventListener("hashchange",route);

updateStats();renderToday();renderKanji();renderVocab();renderGram();buildDeck();route();
