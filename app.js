/* 單字島冒險：主程式 */
{
const D=window.WI_DATA,TFNG=D.TFNG;
const parseRaw=r=>r.trim().split('\n').map(l=>{const[w,p,m,e]=l.split('|');return{w,p,m,e}});
const gramExtra=n=>shuffle(D.GRAM).slice(0,n).map(gramQ);
const BUILTIN=[
 {id:'toefl',name:'托福群島',tag:'TOEFL 學術字彙',lang:'en-US',words:parseRaw(D.TOEFL_RAW),passages:D.TOEFL_P,readTip:'TOEFL 閱讀：選出最佳答案'},
 {id:'ielts',name:'雅思群島',tag:'IELTS 生活與社會議題',lang:'en-GB',words:parseRaw(D.IELTS_RAW),passages:D.IELTS_P,readTip:'IELTS 閱讀：TRUE / FALSE / NOT GIVEN'},
 ...[['F1','四科全能王牌'],['F2','作文 Task 2 核心'],['F3','作文 Task 1 專用'],['F4','寫作高分＆學術閱讀'],['F5','聽力填空＆閱讀定位'],['F6','口說場景＆原模組'],['F7','口說高分片語＆搭配'],['F8','口說道地片語＆習語'],['F9','冷門專業秒認區']].map(([f,t],i)=>({id:'k'+(i+1),name:f+' '+t,short:f,tag:'雅思殺手詞庫 · '+t,lang:'en-GB',killer:true,
   words:(window.WI_KILLER||[]).filter(x=>x.l===i+1).map(x=>({w:x.w,p:x.p,m:x.m,s:x.s,e:x.e,t:x.t})),passages:[],extra:i>=6?()=>gramExtra(2):null}))
];
const T26=window.WI_T26||{DAILY:[],RESP:[],BUILD:[],IV:[],EMAIL:[]},PH=window.WI_PHRASES||{};
const phRaw=r=>(r||'').trim().split('\n').filter(Boolean).map(l=>{const[w,p,m,e,s2]=l.split('|');return{w,p,m,e,s:s2}});
BUILTIN.push(...[['pv','動詞片語','學術與生活常用 phrasal verbs'],['col','搭配詞','寫作口說高分搭配 collocations'],['link','轉折表態','連接詞、表態與口說救場用語']].map(([id,n,t])=>({id:'ph-'+id,name:'片語島 · '+n,short:n,tag:'片語島 · '+t,lang:'en-US',phrase:true,words:phRaw(PH[id]),passages:[]})));
const PICS=window.WI_PICS||{};
const POSPIC={'n.':'📦','v.':'🏃','adj.':'🎨','adv.':'💨','phr.':'💬','idiom':'💬','prep.':'📍','conj.':'🔗'};
const picOf=x=>x.pic||PICS[String(x.w).toLowerCase()]||POSPIC[x.p]||'📘';
const hue=w=>{let h=0;for(const c of String(w))h=(h*31+c.charCodeAt(0))%360;return h};
const SVGS=window.WI_SVG||{};
const svgOf=x=>x.svg||SVGS[String(x.w).toLowerCase()]||'';
/* AI 畫的圖只留安全的圖形標籤與屬性 */
const SVG_TAGS=new Set(['svg','g','path','circle','ellipse','rect','polygon','polyline','line','text']);
const SVG_ATTRS=/^(d|x|y|x1|y1|x2|y2|cx|cy|r|rx|ry|width|height|points|fill|stroke|stroke-width|stroke-linecap|stroke-linejoin|stroke-dasharray|opacity|fill-opacity|stroke-opacity|transform|font-size|font-weight|text-anchor|fill-rule)$/;
function cleanSVG(src){try{const doc=new DOMParser().parseFromString('<svg xmlns="http://www.w3.org/2000/svg">'+String(src).replace(/<\/?svg[^>]*>/g,'')+'</svg>','image/svg+xml');
  const root=doc.documentElement;if(root.nodeName!=='svg'||doc.querySelector('parsererror'))return'';
  const walk=el=>{[...el.children].forEach(c=>{if(!SVG_TAGS.has(c.nodeName)){c.remove();return}[...c.attributes].forEach(a=>{if(!SVG_ATTRS.test(a.name)||/url\(|javascript:/i.test(a.value))c.removeAttribute(a.name)});walk(c)})};
  walk(root);const out=root.innerHTML;return out.length>40&&out.length<4000?out:''}catch(e){return''}}
const picHTML=(x,cls='')=>{const v=svgOf(x);return v?`<span class="pic svg ${cls}" aria-hidden="true"><svg viewBox="0 0 100 100">${v}</svg></span>`:`<span class="pic ${cls}" style="--h:${hue(x.w)}" aria-hidden="true">${esc(picOf(x))}</span>`};
const DIFF={easy:{n:'基礎',t:'托福新制 3–3.5（B1）· 雅思 5–5.5',hearts:5,xp:1},mid:{n:'進階',t:'托福新制 4–4.5（B2）· 雅思 6–6.5',hearts:5,xp:1.5},hard:{n:'高分',t:'托福新制 5+（C1）· 雅思 7+',hearts:3,xp:2}};

/* ---------- state ---------- */
const KEY='wordisle-v1';
const def=()=>({xp:0,streak:0,last:'',world:'toefl',tab:'map',custom:[],stars:{},mas:{},wrong:{},q:'',flt:'all',wlist:'toefl',diff:'mid',t:0});
let S=def(),B=null,M=null,ST=null,SP=null,WR=null,impMsg='',impBusy='',delArm='';
let SAMPLE=null,DICT=null,DB=null,dictOn=false;const CLAUDE=!!(window.claude&&window.claude.use);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
const pick=a=>a[Math.random()*a.length|0];
const $=id=>document.getElementById(id);
const dstr=d=>`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;
const load=()=>{try{return{...def(),...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){return def()}};
let cloudT=0;
const save=()=>{S.t=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
  if(DB){clearTimeout(cloudT);cloudT=setTimeout(()=>{DB.set({s:JSON.stringify(S),t:S.t}).catch(()=>{})},1500)}};

const lists=()=>[...BUILTIN,...S.custom.map(c=>({...c,words:c.words.filter(x=>x.m),lang:'en-US',passages:[],custom:true,tag:'自訂清單'}))];
const getList=id=>lists().find(l=>l.id===id)||BUILTIN[0];
const k=(lid,w)=>lid+'|'+w;
const mas=(lid,w)=>S.mas[k(lid,w)]||0;
const lvlOf=xp=>Math.floor(Math.sqrt(xp/40))+1;
const dif=()=>DIFF[S.diff]||DIFF.mid;

function levels(L){
  const out=[],ch=[];let grp=[],b=0;
  for(let i=0;i<L.words.length;i+=8)ch.push(L.words.slice(i,i+8));
  ch.forEach((c,i)=>{out.push({type:'learn',words:c,n:i+1});grp.push(...c);
    if((i+1)%3===0||i===ch.length-1){out.push({type:'boss',words:grp,b:b++});grp=[]}});
  return out;
}
const starsOf=(lid,i)=>(S.stars[lid]||{})[i]||0;
const unlocked=(lid,i)=>i===0||starsOf(lid,i-1)>0;
const curLevel=(lid,n)=>{for(let i=0;i<n;i++)if(!starsOf(lid,i))return i;return n-1};

/* ---------- sound & speech ---------- */
let AC=null;
function beep(ok){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type='triangle';o.frequency.setValueAtTime(ok?660:200,t);o.frequency.setValueAtTime(ok?990:150,t+.09);g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.28);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+.3)}catch(e){}}
const TTS='speechSynthesis' in window;
function speak(t,lang,rate){try{const u=new SpeechSynthesisUtterance(t);u.lang=lang||'en-US';u.rate=rate||.9;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
const SPK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
const MIC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
const HEART=f=>`<svg viewBox="0 0 24 24"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z" fill="${f?'#ff5a5f':'none'}" stroke="${f?'#c9373c':'currentColor'}" stroke-width="1.6" opacity="${f?1:.35}"/></svg>`;
const STAR=(f,s=24)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.5l1.3-6.6L2.5 9.3l6.6-.8z" fill="${f?'#ffc23d':'none'}" stroke="${f?'#d99a12':'currentColor'}" stroke-width="1.5" opacity="${f?1:.4}"/></svg>`;

/* ---------- text compare ---------- */
const norm=s=>String(s).trim().toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ');
const toks=s=>norm(s).replace(/[^a-z0-9' ]/g,' ').split(/\s+/).filter(Boolean);
function compare(ref,hyp){const a=toks(ref),b=toks(hyp),n=a.length,m=b.length,dp=[];for(let i=0;i<=n;i++)dp.push(new Array(m+1).fill(0));
  for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)dp[i][j]=a[i]===b[j]?dp[i+1][j+1]+1:Math.max(dp[i+1][j],dp[i][j+1]);
  const hit=new Array(n).fill(false);let i=0,j=0;while(i<n&&j<m){if(a[i]===b[j]){hit[i]=true;i++;j++}else if(dp[i+1][j]>=dp[i][j+1])i++;else j++}
  return{acc:n?dp[0][0]/n:0,words:a,hit}}
const markHTML=c=>c.words.map((w,i)=>c.hit[i]?esc(w):`<mark>${esc(w)}</mark>`).join(' ');

/* ---------- questions ---------- */
const escRe=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const clozeRe=w=>{const s=w.length>5?w.slice(0,-1):w;return new RegExp('\\b'+escRe(s)+'[a-zA-Z]*','i')};
const clozeOK=x=>x.e&&clozeRe(x.w).test(x.e);
function poolFor(L){let p=L.words;if(p.length<6)p=p.concat(BUILTIN[0].words.slice(0,12));return p}
function distract(x,pool,f){const seen=new Set([f(x)]),out=[];let cand=shuffle(pool);
  if(S.diff==='hard'){const sc=y=>(y.w[0]===x.w[0]?2:0)+(y.p===x.p?1:0)+Math.random();cand=cand.sort((a,b)=>sc(b)-sc(a))}
  for(const y of cand){const v=f(y);if(!seen.has(v)){seen.add(v);out.push(v)}if(out.length===3)break}return out}
const KINDS={easy:['en2zh','en2zh','zh2en','listen','syn'],mid:['en2zh','zh2en','spell','cloze','listen','dict','syn'],hard:['spell','cloze','dict','sdict','zh2en','spell','syn']};
function makeQ(x,L,first,force){
  const pool=poolFor(L);
  let ks=force?[force]:first&&S.diff!=='easy'?['en2zh','zh2en','listen','cloze','syn']:KINDS[S.diff]||KINDS.mid;
  ks=ks.filter(q=>!(/cloze|sdict/.test(q)&&!clozeOK(x))&&!(/listen|dict/.test(q)&&!TTS)&&!(q==='syn'&&!x.s));
  if(!ks.length)ks=['en2zh'];
  const kind=pick(ks),base={kind,w:x.w,m:x.m,p:x.p||'',e:x.e||'',s:x.s||'',pic:picOf(x),svg:x.svg||'',lid:L.id,lang:L.lang};
  if(kind==='en2zh')return{...base,opts:shuffle([x.m,...distract(x,pool,y=>y.m)]),ans:x.m};
  if(kind==='syn')return{...base,opts:shuffle([x.s,...distract(x,pool.filter(y=>y.s),y=>y.s)]),ans:x.s};
  if(kind==='spell'||kind==='dict')return{...base,ans:x.w};
  if(kind==='cloze')return{...base,sent:x.e.replace(clozeRe(x.w),'\u0000'),opts:shuffle([x.w,...distract(x,pool,y=>y.w)]),ans:x.w};
  if(kind==='sdict'){const f=x.e.match(clozeRe(x.w))[0];return{...base,sent:x.e.replace(clozeRe(x.w),'\u0000'),ans:f,say:x.e}}
  if(kind==='sfull')return{...base,ans:x.e,say:x.e};
  return{...base,opts:shuffle([x.w,...distract(x,pool,y=>y.w)]),ans:x.w};
}
const passPool=L=>L.passages.length?L.passages:[...D.TOEFL_P,...D.IELTS_P];
function readQs(L,b,listen){
  const P=passPool(L),p=P[b%P.length],lang=P===D.IELTS_P||L.id==='ielts'?'en-GB':'en-US',tip=L.readTip||(p.q[0].o===TFNG?'IELTS 閱讀：TRUE / FALSE / NOT GIVEN':'TOEFL 閱讀：選出最佳答案');
  return p.q.map(q=>({kind:listen?'lpass':'read',title:p.t,pass:p.p,say:p.p,q:q.q,opts:q.o===TFNG?TFNG.slice():shuffle(q.o),ans:q.o[q.a],tip,lang}));
}
/* 托福新制題型 */
function cwQs(n){const P=[...D.TOEFL_P],out=[];for(const p of shuffle(P)){const ss=p.p.split(/(?<=[.!?])\s+/);
  for(const sen of ss.slice(1)){const ws=sen.split(' ');const cand=ws.map((w,i)=>[w.replace(/[^A-Za-z]/g,''),i]).filter(([w])=>w.length>=5);if(!cand.length)continue;
    const [w,i]=pick(cand),keep=Math.ceil(w.length/2);out.push({kind:'cw',ctx:ss[0],sent:ws.map((x,j)=>j===i?x.replace(w,w.slice(0,keep)+'\u0000'):x).join(' '),pre:w.slice(0,keep),ans:w,blank:w.length-keep,title:p.t});if(out.length>=n)return out}}return out}
function dailyQs(i,listen){const d=T26.DAILY[i];return d.qs.map(q=>({kind:listen?'lpass':'read',title:d.t,pass:d.text,say:d.text.replace(/\n/g,'. '),q:q.q,opts:shuffle(q.o),ans:q.o[q.a],tip:listen?'托福新制 Listen to an Announcement / Conversation':'托福新制 Read in Daily Life',lang:'en-US'}))}
function respQ(r){return{kind:'lresp',say:r.say,opts:shuffle(r.o),ans:r.o[r.a],lang:'en-US'}}
function buildQ(b){const q=orderQ(b.ans);q.ctx=b.ctx;q.lang='en-US';return q}
function gramQ(g){return{kind:'gram',bad:g.bad,ans:g.good,why:g.why,opts:shuffle([g.good,g.bad])}}
function pronQ(r){const others=shuffle(D.PRON.filter(x=>x.good!==r.good)).slice(0,2).map(x=>x.good);return{kind:'pron',say:r.good,ans:r.good,bad:r.bad,tip:r.tip,zh:r.zh,lang:'en-GB',opts:shuffle([r.good,r.bad,...others])}}
const storySents=()=>D.STORIES.flatMap(s=>s.text.split(/(?<=[.!?])\s+/)).filter(s=>{const n=s.split(' ').length;return n>=6&&n<=22});
function orderPool(){const L=getList(S.world),ex=L.words.map(x=>x.e).filter(Boolean),lim=S.diff==='easy'?8:S.diff==='mid'?12:99;
  let p=(S.diff==='hard'?ex.concat(storySents()):ex).filter(s=>s.split(' ').length<=lim&&s.split(' ').length>=4);if(p.length<5)p=ex;return p}
function orderQ(s){const t=s.split(' ');let sh=shuffle(t);for(let i=0;i<5&&sh.join(' ')===s;i++)sh=shuffle(t);return{kind:'order',toks:sh,ans:s,lang:getList(S.world).lang}}

/* ---------- battle ---------- */
function newBattle(o){B={hearts:dif().hearts,maxHearts:dif().hearts,combo:0,xp:0,state:'ask',pick:null,anim:'',ord:[],right:0,words:[],seed:Math.random()*99|0,i:0,...o,hp:o.qs.length,max:o.qs.length};M=null;render();scrollTo(0,0);autoSay()}
function startLevel(lid,i){
  const L=getList(lid),lv=levels(L)[i];if(!lv)return;
  let qs;
  if(lv.type==='learn')qs=shuffle(lv.words).map(x=>makeQ(x,L,mas(lid,x.w)<1));
  else{const ex=L.extra?L.extra(lv.b):readQs(L,lv.b);qs=shuffle(lv.words).slice(0,ex.length?8:10).map(x=>makeQ(x,L,false));if(ex.length){qs.splice(2,0,ex[0]);if(ex[1])qs.splice(6,0,ex[1])}}
  newBattle({mode:'level',lid,lvl:i,boss:lv.type==='boss',seed:i*7+lid.length*13,qs,words:lv.words.map(x=>x.w)});
}
function startPractice(qs,title,words){if(!qs.length)return;newBattle({mode:'practice',title,lid:S.world,lvl:-1,boss:false,qs,words:words||[]})}
function wordDrill(items,title,force){startPractice(items.map(([lid,x])=>makeQ(x,getList(lid),false,typeof force==='function'?force(x):force)),title,items.map(([,x])=>x.w))}
const isWordQ=q=>q.w&&q.lid&&!/read|lpass|gram|pron|order|cw|lresp/.test(q.kind);
function answer(v){
  if(!B||B.state!=='ask')return;
  const q=B.qs[B.i];let ok;
  if(q.kind==='sfull'){const c=compare(q.ans,v);q.cmp=c;ok=c.acc>=.85}
  else if(/spell|dict|sdict/.test(q.kind))ok=norm(v)===norm(q.ans);
  else if(q.kind==='cw'){const t=norm(v);ok=t===norm(q.ans)||q.pre.toLowerCase()+t===q.ans.toLowerCase()}
  else if(q.kind==='order')ok=toks(v).join(' ')===toks(q.ans).join(' ');
  else ok=v===q.ans;
  B.pick=v;
  if(isWordQ(q)){const kk=k(q.lid,q.w);
    if(ok){S.mas[kk]=Math.min(5,(S.mas[kk]||0)+1);if(S.wrong[kk]){S.wrong[kk]--;if(!S.wrong[kk])delete S.wrong[kk]}}
    else{S.mas[kk]=Math.max(0,(S.mas[kk]||0)-2);S.wrong[kk]=(S.wrong[kk]||0)+1}}
  if(ok){B.hp--;B.combo++;B.right++;const g=Math.round((10+(B.combo>=3?5:0))*dif().xp);B.xp+=g;S.xp+=g;B.state='right';B.anim='hit'}
  else{B.hearts--;B.combo=0;B.state='wrong';B.anim='hurt';
    if(isWordQ(q)){const L=getList(q.lid),x=L.words.find(y=>y.w===q.w);if(x)B.qs.push(makeQ(x,L,false))}
    else B.qs.push({...q,cmp:null,opts:q.opts&&!q.opts.includes('NOT GIVEN')?shuffle(q.opts):q.opts,toks:q.toks?shuffle(q.toks):undefined})}
  beep(ok);save();render();
  if(ok&&q.kind!=='sfull')setTimeout(()=>{if(B&&B.state==='right')next()},850);
}
function next(){
  if(!B)return;
  if(B.hp<=0)return finish(true);
  if(B.hearts<=0)return finish(false);
  B.i++;B.state='ask';B.pick=null;B.anim='';B.ord=[];render();autoSay();
}
function autoSay(){if(!B||B.state!=='ask')return;const q=B.qs[B.i];if(!q)return;
  if(/listen|dict/.test(q.kind)&&q.kind!=='sdict')speak(q.w,q.lang);else if(/sdict|sfull/.test(q.kind))speak(q.say,q.lang,.85);else if(q.kind==='lresp')speak(q.say,q.lang,.95);else if(q.kind==='pron')speak(q.say,q.lang)}
function finish(win){
  const r=B.hearts/B.maxHearts,st=win?(r>=1?3:r>=.5?2:1):0;
  if(B.mode==='level'&&win){const m=S.stars[B.lid]||(S.stars[B.lid]={});m[B.lvl]=Math.max(m[B.lvl]||0,st);if(B.boss){const g=Math.round(50*dif().xp);B.xp+=g;S.xp+=g}}
  const t=new Date(),td=dstr(t),y=new Date(t);y.setDate(t.getDate()-1);
  if(S.last!==td){S.streak=S.last===dstr(y)?S.streak+1:1;S.last=td}
  B.state='done';B.win=win;B.stars=st;B.anim='';save();render();
}

/* ---------- drawing ---------- */
function rng(s){return()=>{s=(s*9301+49297)%233280;return s/233280}}
function blob(cx,cy,rx,ry,r,n=16){const p=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,q=.88+r()*.22;p.push([cx+Math.cos(a)*rx*q,cy+Math.sin(a)*ry*q])}
  const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],f=v=>v.toFixed(1);let s=mid(p[n-1],p[0]),d=`M${f(s[0])} ${f(s[1])}`;
  p.forEach((q,i)=>{const m=mid(q,p[(i+1)%n]);d+=`Q${f(q[0])} ${f(q[1])} ${f(m[0])} ${f(m[1])}`});return d+'Z'}
function palm(x,y,s,flip){const d=flip?-1:1;return`<g transform="translate(${x} ${y}) scale(${s*d} ${s})"><ellipse cx="4" cy="2" rx="14" ry="4" fill="rgba(0,0,0,.18)"/><path d="M0 0C2-14 6-26 14-36" stroke="#8a5a2b" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M14-36c-10-6-22-4-28 4 10-4 18-4 28-4zm0 0c6-10 18-12 26-6-10 0-18 2-26 6zm0 0c-4-10-2-20 6-24-2 8-4 16-6 24zm0 0c10 0 18 6 20 14-8-6-14-10-20-14zm0 0c-8 2-14 10-14 18 4-8 8-14 14-18z" fill="#3f9a4a"/></g>`}
function mapSVG(L){
  const lv=levels(L),r=rng(L.id.length*31+L.words.length),W=400,pts=[];let y=70;
  if(!lv.length)return'<p style="color:#fff;padding:20px">這座島還沒有單字。</p>';
  lv.forEach((l,i)=>{pts.push({x:200+Math.sin(i*1.05+.4)*118,y,l});y+=96;if(l.type==='boss')y+=78});
  const H=y-96+90;
  let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(L.name)}闖關地圖"><defs><linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1693a1"/><stop offset="1" stop-color="#075563"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#sea)"/>`;
  for(let i=0;i<H/38;i++){const wx=r()*360+10,wy=r()*H;s+=`<path d="M${wx.toFixed(0)} ${wy.toFixed(0)}q6-5 12 0q6-5 12 0" stroke="#fff" stroke-opacity=".28" stroke-width="2" fill="none" stroke-linecap="round"/>`}
  let g=[];const groups=[];pts.forEach(p=>{g.push(p);if(p.l.type==='boss'){groups.push(g);g=[]}});if(g.length)groups.push(g);
  groups.forEach(gr=>{const y0=gr[0].y,y1=gr[gr.length-1].y,cy=(y0+y1)/2,ry=(y1-y0)/2+62;
    s+=`<path d="${blob(206,cy+10,180,ry,rng(cy|0))}" fill="#05414c" opacity=".5"/><path d="${blob(200,cy,182,ry,rng(cy|0))}" fill="#f4d79c"/><path d="${blob(200,cy-4,160,ry-20,rng((cy|0)+7))}" fill="#8fcf7a"/><path d="${blob(200,cy-10,130,ry-44,rng((cy|0)+3))}" fill="#a6db8f" opacity=".7"/>`;
    for(let t=0;t<3;t++){const side=t%2?1:0,px=side?340+r()*14:48+r()*14,py=y0-20+r()*(y1-y0+40);s+=palm(px,py,.8+r()*.3,side)}});
  let d=`M${pts[0].x} ${pts[0].y}`;for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],my=(a.y+b.y)/2;d+=`C${a.x} ${my} ${b.x} ${my} ${b.x} ${b.y}`}
  s+=`<path d="${d}" stroke="#7a5a2a" stroke-opacity=".35" stroke-width="12" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#fff4d6" stroke-width="5" stroke-dasharray="2 12" fill="none" stroke-linecap="round"/>`;
  const cur=curLevel(L.id,lv.length);
  pts.forEach((p,i)=>{const boss=p.l.type==='boss',un=unlocked(L.id,i),st=starsOf(L.id,i),R=boss?31:24;
    const fill=!un?'#9fb3b8':st?'#e3b866':boss?'#c2412d':'#ff6a4d',edge=!un?'#7b9196':st?'#b88d42':'#a8321e';
    s+=`<g class="node${un?'':' lock'}" data-act="lvl" data-i="${i}" tabindex="0" role="button" aria-label="第 ${i+1} 關${boss?' 首領戰':''}${un?'':' 未解鎖'}">`;
    s+=`<ellipse cx="${p.x}" cy="${p.y+R-2}" rx="${R}" ry="7" fill="rgba(0,0,0,.2)"/><circle cx="${p.x}" cy="${p.y+4}" r="${R}" fill="${edge}"/><circle class="c" cx="${p.x}" cy="${p.y}" r="${R}" fill="${fill}" stroke="#fff" stroke-width="3.5"/>`;
    if(boss)s+=`<path d="M${p.x-16} ${p.y-R+2}l-3-17 10 8 9-14 9 14 10-8-3 17z" fill="#ffc23d" stroke="#b07a00" stroke-width="2" stroke-linejoin="round"/>`;
    s+=`<text x="${p.x}" y="${p.y+7}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="${boss?20:19}" fill="#fff">${un?(boss?'BOSS':i+1):'—'}</text>`;
    if(st||un)for(let j=0;j<3;j++){const sx=p.x-22+j*22,sy=p.y+R+16;s+=`<path transform="translate(${sx-8} ${sy-8}) scale(.68)" d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.5l1.3-6.6L2.5 9.3l6.6-.8z" fill="${j<st?'#ffc23d':'#ffffff'}" fill-opacity="${j<st?1:.45}" stroke="${j<st?'#b07a00':'none'}" stroke-width="1.5"/>`}
    if(i===cur&&un){const fx=p.x+R-2,fy=p.y-R-4;s+=`<g class="bob"><path d="M${fx} ${fy+26}V${fy-22}" stroke="#3b2a1a" stroke-width="3" stroke-linecap="round"/><path d="M${fx} ${fy-22}l26 8-26 9z" fill="#fff" stroke="#3b2a1a" stroke-width="1.5"/></g>`}
    s+='</g>'});
  return s+'</svg>';
}
function monster(seed,boss,cls){
  const C=['#e8505b','#3fa7d6','#f9a03f','#59cd90','#8e6bbf','#ee6c4d','#2ec4b6'],c=C[seed%C.length],r=rng(seed+3),sc=boss?1.25:1;
  let s=`<g class="${cls}" transform="translate(300 118) scale(${sc})"><ellipse cx="0" cy="44" rx="44" ry="8" fill="rgba(0,0,0,.22)"/>`;
  if(boss)s+=`<path d="M-30-30l-10-30 24 18zM30-30l10-30-24 18z" fill="#f3e6c8" stroke="#6b4b2a" stroke-width="2"/>`;
  s+=`<path d="${blob(0,0,48,42,r,12)}" fill="${c}"/><path d="${blob(-8,-10,30,22,rng(seed+9),10)}" fill="#fff" opacity=".16"/>`;
  s+=`<ellipse cx="-16" cy="-8" rx="11" ry="13" fill="#fff"/><ellipse cx="16" cy="-8" rx="11" ry="13" fill="#fff"/><circle cx="-13" cy="-5" r="5.5" fill="#1b1b2a"/><circle cx="13" cy="-5" r="5.5" fill="#1b1b2a"/>`;
  if(boss)s+=`<path d="M-26-24l16 7M26-24l-16 7" stroke="#1b1b2a" stroke-width="4" stroke-linecap="round"/>`;
  s+=`<path d="M-18 14q18 14 36 0z" fill="#3a1020"/><path d="M-12 15l4 6 4-5 4 5 4-5 4 6" fill="#fff"/>`;
  if(boss)s+=`<path d="M-22-46l8 10 8-14 6 14 6-14 8 14 8-10-4 16h-36z" fill="#ffc23d" stroke="#b07a00" stroke-width="2" stroke-linejoin="round"/>`;
  return s+'</g>';
}
function hero(cls){return`<g class="${cls}" transform="translate(96 120)"><ellipse cx="0" cy="44" rx="30" ry="7" fill="rgba(0,0,0,.22)"/>
<path d="M-12 26v16M10 26v16" stroke="#2d3a4a" stroke-width="8" stroke-linecap="round"/><path d="M-20-4q20-10 40 0l-2 32h-36z" fill="#ff6a4d"/><path d="M-20-4q20-10 40 0" fill="none" stroke="#d9472b" stroke-width="3"/>
<circle cx="0" cy="-22" r="17" fill="#f2c69b"/><circle cx="6" cy="-24" r="2.4" fill="#2a1a10"/><path d="M4-15q4 3 8 0" stroke="#2a1a10" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M-24-30q24-18 48 0z" fill="#e3b866"/><path d="M-15-34q15-20 30 0" fill="#f4d79c"/><path d="M-16-33h32" stroke="#0a5966" stroke-width="4"/>
<g transform="translate(26 4) rotate(-12)"><path d="M0-14h24v28h-24z" fill="#fff" stroke="#0a5966" stroke-width="3"/><path d="M12-14v28" stroke="#0a5966" stroke-width="2"/><path d="M4-6h6M4 0h6M15-6h6M15 0h6" stroke="#9db9be" stroke-width="2"/></g></g>`}
function arena(){
  const hit=B.anim==='hit',hurt=B.anim==='hurt';
  return`<svg class="arena" viewBox="0 0 400 190" aria-hidden="true"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${B.boss?'#3c2a4d':'#7fd0dc'}"/><stop offset="1" stop-color="${B.boss?'#b0546b':'#d8f3f0'}"/></linearGradient></defs>
<rect width="400" height="190" fill="url(#sky)"/><circle cx="${B.boss?320:70}" cy="40" r="22" fill="${B.boss?'#ffd27a':'#fff6c8'}" opacity=".9"/>
<path d="M0 110h400v20H0z" fill="${B.boss?'#2b4f66':'#1693a1'}"/><path d="M20 118q10-4 20 0M140 122q10-4 20 0M260 116q10-4 20 0M350 124q10-4 20 0" stroke="#fff" stroke-opacity=".4" stroke-width="2" fill="none"/>
<path d="M0 140q100-24 200-8t200-4V190H0z" fill="#f4d79c"/><path d="M0 160q120-14 220-2t180-6V190H0z" fill="#e3b866" opacity=".6"/>
${palm(362,148,.9,1)}${hero(hurt?'shake':'')}${monster(B.seed,B.boss,hit?'shake':'')}
${hit?`<text class="pop" x="300" y="50" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="26" fill="#fff" stroke="#d9472b" stroke-width="1.2">-1${B.combo>=3?' 連擊!':''}</text>`:''}
${hurt?`<text class="pop" x="96" y="60" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="24" fill="#ff5a5f" stroke="#fff" stroke-width="1">-1 ♥</text>`:''}</svg>`;
}

/* ---------- shared bits ---------- */
function statsHTML(){
  const lv=lvlOf(S.xp),lo=40*(lv-1)**2,hi=40*lv**2,pct=Math.round((S.xp-lo)/(hi-lo)*100);
  const known=Object.values(S.mas).filter(v=>v>=3).length;
  return`<span class="chip">等級 <b>${lv}</b><span class="xpbar"><i style="width:${pct}%"></i></span><span>${S.xp} XP</span></span><span class="chip">連續 <b>${S.streak}</b> 天</span><span class="chip">已熟 <b>${known}</b> 字</span>${DB?'<span class="chip">雲端同步中</span>':''}`;
}
const diffBar=()=>`<div class="seg" role="radiogroup" aria-label="難度">${Object.entries(DIFF).map(([id,d])=>`<button role="radio" aria-checked="${S.diff===id}" class="${S.diff===id?'on':''}" data-act="diff" data-d="${id}"><b>${d.n}</b><span>${d.t}</span></button>`).join('')}</div>`;
const wbtn=l=>`<button data-act="world" data-id="${esc(l.id)}" class="${l.id===S.world?'on':''}">${esc(l.short||l.name)}${l.killer||l.phrase?`<small>${l.words.length}</small>`:''}</button>`;
const worldBar=()=>{const ls=lists(),K=ls.filter(l=>l.killer),Ph=ls.filter(l=>l.phrase),O=ls.filter(l=>!l.killer&&!l.phrase);return`<div class="worlds">${O.map(wbtn).join('')}</div><p class="lab">片語島</p><div class="worlds">${Ph.map(wbtn).join('')}</div><p class="lab">雅思殺手詞庫（F1–F9）</p><div class="worlds">${K.map(wbtn).join('')}</div>`};

/* ---------- map ---------- */
function mapView(){
  const L=getList(S.world),lv=levels(L),n=lv.length,got=lv.reduce((a,_,i)=>a+starsOf(L.id,i),0),cur=curLevel(L.id,n);
  const known=L.words.filter(x=>mas(L.id,x.w)>=3).length,cleared=lv.filter((_,i)=>starsOf(L.id,i)).length;
  const seen=L.words.filter(x=>S.mas[k(L.id,x.w)]!==undefined);
  return`${worldBar()}
<div class="mapwrap"><div class="map">${mapSVG(L)}</div>
<aside class="side"><div class="card"><h3>${esc(L.name)}</h3><p class="sub">${esc(L.tag)} · ${L.words.length} 個單字 · ${n} 關</p>
<div class="small">島嶼進度 ${got} / ${n*3} 顆星</div><div class="bar"><i style="width:${n?Math.round(got/(n*3)*100):0}%"></i></div>
<div class="kpis"><div><b>${cleared}</b><span>已過關卡</span></div><div><b>${known}</b><span>已熟單字</span></div><div><b>${L.words.length-known}</b><span>待加強</span></div></div>
<p class="lab">難度</p>${diffBar()}
<div class="btns" style="margin-top:14px"><button class="btn" data-act="lvl" data-i="${cur}" ${n?'':'disabled'}>${got?'繼續冒險':'開始冒險'} · 第 ${cur+1} 關</button>
<button class="btn alt" data-act="review" ${seen.length?'':'disabled'}>快速複習 10 題</button></div>
<p class="small" style="margin-top:14px">每座島有 3 個單字關卡和 1 隻首領。基礎只出選擇與聽音題；進階加入拼字、填空、聽寫；高分只有 3 顆心，誘答選項更像，還要聽整句寫出單字。${L.passages.length?'首領戰會出現閱讀題。':L.extra?'首領戰會出現寶典裡的文法除錯題。':''}</p></div></aside></div>`;
}
function levelModal(){
  const L=getList(S.world),lv=levels(L)[M.i];if(!lv)return'';
  const boss=lv.type==='boss';
  return`<div class="ov" data-act="close"><div class="card" role="dialog" aria-modal="true" aria-labelledby="mt">
<h2 id="mt">${boss?'首領戰':'第 '+(M.i+1)+' 關'}</h2>
<p class="sub">${boss?`複習本島 ${lv.words.length} 個單字${L.passages.length?'，外加 2 題閱讀理解（'+esc(L.readTip)+'）':L.extra?'，外加 2 題寶典文法除錯':''}。打倒首領可得額外 XP。`:'先看一下這關的 8 個單字，點單字可以聽發音。'}</p>
${boss?'':`<ul class="wl">${lv.words.map(x=>`<li data-act="say" data-w="${esc(x.w)}">${picHTML(x,'sm')}<div><b>${esc(x.w)}</b>${esc(x.p||'')} ${esc(x.m)}${x.s?`<br><span class="small">≈ ${esc(x.s)}</span>`:''}</div></li>`).join('')}</ul>`}
<p class="lab">難度</p>${diffBar()}
<div class="btns" style="margin-top:14px"><button class="btn" data-act="go" data-i="${M.i}">開始挑戰</button><button class="btn alt" data-act="close">取消</button></div></div></div>`;
}

/* ---------- battle view ---------- */
const LAB={en2zh:'這個字是什麼意思？',zh2en:'哪個英文單字是這個意思？',listen:'聽發音，選出你聽到的單字',cloze:'選出最適合填入空格的單字（可能有詞形變化）',spell:'拼出這個單字',dict:'聽寫：打出你聽到的單字',sdict:'聽整句，打出空格裡的字（照句中形式）',sfull:'聽寫整句：把聽到的句子打出來（85% 正確算過關）',gram:'寶典文法除錯：哪個是道地說法？',pron:'發音地雷：聽發音，選出正確的字',order:'句子重組：依序點單字組成正確句子',lpass:'聽力：先聽短文，再回答問題',syn:'安全降維：哪個是它的簡單說法？',cw:'Complete the Words：補完被截斷的單字（托福新制閱讀）',lresp:'Listen and Choose a Response：聽一句話，選出最自然的回應（托福新制聽力）',read:'閱讀：讀完短文後作答'};
function qHTML(q){
  const done=B.state!=='ask';
  const opt=(o,i)=>{let c='';if(done){if(o===q.ans)c='ok';else if(o===B.pick)c='no'}return`<button class="opt ${c}" data-act="ans" data-v="${i}" ${done?'disabled':''}><kbd>${i+1}</kbd><span>${esc(o)}</span></button>`};
  const play=(t,big)=>`<button class="spk${big?' huge':''}" data-act="sayq" aria-label="播放">${SPK}</button>`;
  let h=`<p class="qlab">${LAB[q.kind]||''}</p>`;
  const typed=ph=>`<form class="spell" data-act="spellform"><input id="spellin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${ph}" aria-label="輸入答案" ${done?'disabled':''} value="${done?esc(B.pick):''}"><button class="btn sea" ${done?'disabled':''}>送出</button></form>`;
  if(q.kind==='en2zh'||q.kind==='syn')h+=`<div class="qword">${S.diff!=='hard'||done?picHTML(q,'lg'):''}${esc(q.w)}${play()}</div>${q.kind==='syn'&&S.diff==='easy'?`<p class="small">${esc(q.m)}</p>`:''}`;
  else if(q.kind==='zh2en')h+=`<div class="qzh">${picHTML(q,'lg')} ${esc(q.p)} ${esc(q.m)}</div>`;
  else if(q.kind==='listen'||q.kind==='pron')h+=`<div class="qword">${play(0,1)}</div>`;
  else if(q.kind==='cloze')h+=`<div class="qsent">${esc(q.sent).replace('\u0000','<u></u>')}</div>`;
  else if(q.kind==='spell')h+=`<div class="qzh">${S.diff!=='hard'?picHTML(q,'lg'):''} ${esc(q.p)} ${esc(q.m)}</div><p class="small">提示：${esc(q.w[0])}${'＿'.repeat(Math.max(0,q.w.length-1))}（${q.w.length} 個字元）</p>${typed('輸入拼字')}`;
  else if(q.kind==='dict')h+=`<div class="qword">${play(0,1)}${S.diff!=='hard'?`<span class="small">${esc(q.m)}</span>`:''}</div>${typed('打出你聽到的字')}`;
  else if(q.kind==='sdict')h+=`<div class="qword">${play(0,1)}</div><div class="qsent">${esc(q.sent).replace('\u0000','<u></u>')}</div>${typed('空格裡的字')}`;
  else if(q.kind==='sfull')h+=`<div class="qword">${play(0,1)}<button class="mini" data-act="sayslow">慢速</button></div>${typed('打出整句')}`;
  else if(q.kind==='read')h+=`<p class="small">${esc(q.tip)}</p><div class="pass"><b>${esc(q.title)}</b><br>${esc(q.pass)}</div><div class="qq">${esc(q.q)}</div>`;
  else if(q.kind==='lpass')h+=`<p class="small">${esc(q.tip)}（文章答完才會顯示）</p><div class="qword">${play(0,1)}<button class="mini" data-act="sayslow">慢速</button></div>${done?`<div class="pass"><b>${esc(q.title)}</b><br>${esc(q.pass)}</div>`:''}<div class="qq">${esc(q.q)}</div>`;
  else if(q.kind==='gram')h+=`<div class="qq">你可能會說：<s>${esc(q.bad)}</s></div>`;
  else if(q.kind==='cw')h+=`<p class="small">${esc(q.title)}</p><div class="pass">${esc(q.ctx)}</div><div class="qsent">${esc(q.sent).replace('\u0000',`<u>${'＿'.repeat(q.blank)}</u>`)}</div>${typed('補上缺的字母（或打完整單字）')}`;
  else if(q.kind==='lresp')h+=`<div class="qword">${play(0,1)}<button class="mini" data-act="sayslow">慢速</button></div>${done?`<p class="qq">${esc(q.say)}</p>`:''}`;
  else if(q.kind==='order'){const used=new Set(B.ord);
    h+=`${q.ctx?`<div class="qq">對方說：${esc(q.ctx)}</div><p class="small">把下面的字排成你的回應（托福新制 Build a Sentence）</p>`:''}<div class="ordline">${B.ord.length?B.ord.map(j=>`<button class="tok on" data-act="tok" data-j="${j}" ${done?'disabled':''}>${esc(q.toks[j])}</button>`).join(''):'<span class="small">點下面的字，依序組成句子</span>'}</div>
<div class="toks">${q.toks.map((t,j)=>used.has(j)?'':`<button class="tok" data-act="tok" data-j="${j}" ${done?'disabled':''}>${esc(t)}</button>`).join('')}</div>
${done?'':`<div class="btns"><button class="btn sea" data-act="ordsub" ${B.ord.length===q.toks.length?'':'disabled'}>送出</button><button class="btn alt" data-act="ordclr">清除</button></div>`}`}
  if(q.opts&&q.kind!=='order')h+=`<div class="opts">${q.opts.map(opt).join('')}</div>`;
  if(B.state==='right'){h+=`<div class="fb ok">答對了！${B.combo>=3?`連擊 ${B.combo}，額外 XP`:''}${q.kind==='sfull'&&q.cmp?`<div class="ex">正確率 ${Math.round(q.cmp.acc*100)}%：${markHTML(q.cmp)}</div><div class="btns" style="margin-top:10px"><button class="btn" data-act="next" id="nextbtn">繼續</button></div>`:''}${q.kind==='pron'?`<div class="ex">${esc(q.ans)}：${esc(q.tip)}</div>`:''}</div>`}
  if(B.state==='wrong'){
    let extra='';
    if(isWordQ(q))extra=`<div class="wcard">${picHTML(q)}<div>${esc(q.w)} ${esc(q.p)} ${esc(q.m)}${q.s?`<br><span class="small">≈ ${esc(q.s)}</span>`:''}</div></div>${q.e?`<div class="ex">${esc(q.e)}</div>`:''}`;
    if(q.kind==='sfull'&&q.cmp)extra=`<div class="ex">正確率 ${Math.round(q.cmp.acc*100)}%，漏掉或拼錯的字標起來了：</div><div>${markHTML(q.cmp)}</div>`;
    if(q.kind==='gram')extra=`<div class="ex">${esc(q.why)}</div>`;
    if(q.kind==='lresp')extra=`<div class="ex">你聽到的是：${esc(q.say)}</div>`;
    if(q.kind==='pron')extra=`<div class="ex">常誤讀成 ${esc(q.bad)} → ${esc(q.ans)}（${esc(q.zh)}）：${esc(q.tip)}</div>`;
    h+=`<div class="fb no"><strong>正確答案：${esc(q.kind==='sfull'?'':q.ans)}</strong>${extra}<div class="btns" style="margin-top:10px"><button class="btn" data-act="next" id="nextbtn">繼續</button></div></div>`}
  return h;
}
function battleView(){
  if(B.state==='done'){
    const L=getList(B.lid),lv=levels(L),nx=B.mode==='level'&&B.win&&B.lvl+1<lv.length;
    return`<section class="battle"><div class="card res"><h2>${B.win?'勝利！':'被打敗了…'}</h2>
${B.mode==='level'?`<div class="stars">${[0,1,2].map(j=>STAR(j<B.stars,56)).join('')}</div>`:''}
<p class="sub">${B.win?`答對 ${B.right} 題，本場獲得 ${B.xp} XP（${dif().n}難度）`:'心用完了。先複習再挑戰吧，答錯的單字已加入錯題本。'}</p>
${B.words.length?`<ul class="wl" style="text-align:left">${B.words.slice(0,12).map(w=>{const x=L.words.find(y=>y.w===w)||{w,m:''};const m=mas(B.lid,w);return`<li data-act="say" data-w="${esc(w)}">${picHTML(x,'sm')}<div><b>${esc(w)}</b>${esc(x.m)}<br><span class="dots">${[0,1,2,3,4].map(j=>`<i class="${j<m?'f':''}"></i>`).join('')}</span></div></li>`}).join('')}</ul>`:''}
<div class="btns">${nx?`<button class="btn" data-act="go" data-i="${B.lvl+1}">下一關</button>`:''}${B.mode==='level'?`<button class="btn ${nx?'alt':''}" data-act="go" data-i="${B.lvl}">再玩一次</button>`:''}${B.again?`<button class="btn" data-act="skill" data-s="${B.again}">再練一組</button>`:''}<button class="btn alt" data-act="quit">${B.mode==='level'?'回地圖':'回練功場'}</button></div></div></section>`;
  }
  const q=B.qs[B.i];
  return`<section class="battle"><div class="bbar"><button class="mini" data-act="quit">離開</button><div class="grow small">${B.mode==='practice'?esc(B.title):(B.boss?'首領戰':'第 '+(B.lvl+1)+' 關')} · ${dif().n}</div><div class="hearts" aria-label="剩 ${B.hearts} 顆心">${Array.from({length:B.maxHearts},(_,j)=>HEART(j<B.hearts)).join('')}</div></div>
${arena()}<div class="hpwrap"><span>怪物血量</span><div class="hp"><i style="width:${B.hp/B.max*100}%"></i></div><span>${B.hp}/${B.max}</span></div>
<div class="q">${qHTML(q)}</div></section>`;
}

/* ---------- skills ---------- */
function skillStart(s){
  const L=getList(S.world),W=shuffle(L.words).slice(0,10),it=W.map(x=>[L.id,x]),d=S.diff,ce=W.filter(clozeOK);
  if(s==='lw')wordDrill(it,'單字聽力',d==='easy'?'listen':'dict');
  else if(s==='ls'){if(d==='hard')startPractice(shuffle(L.words.filter(x=>x.e)).slice(0,6).map(x=>makeQ(x,L,false,'sfull')),'整句聽寫');else wordDrill(ce.slice(0,8).map(x=>[L.id,x]),'句子聽寫',d==='easy'?'cloze':'sdict')}
  else if(s==='lp'){const P=passPool(L),n=d==='easy'?1:d==='mid'?2:3;startPractice(shuffle(P.map((_,i)=>i)).slice(0,n).flatMap(i=>readQs({...L,passages:P},i,true)),'短文聽力')}
  else if(s==='rp'){const P=passPool(L),n=d==='easy'?2:d==='mid'?3:5;startPractice(shuffle(P.map((_,i)=>i)).slice(0,n).flatMap(i=>readQs({...L,passages:P},i)),'閱讀闖關')}
  else if(s==='rc')wordDrill(ce.map(x=>[L.id,x]),'單字填空','cloze');
  else if(s==='wg')startPractice(shuffle(D.GRAM).slice(0,d==='easy'?6:d==='mid'?8:12).map(gramQ),'文法除錯');
  else if(s==='wo')startPractice(shuffle(orderPool()).slice(0,d==='easy'?5:6).map(orderQ),'句子重組');
  else if(s==='ws')wordDrill(it,'拼字練習','spell');
  else if(s==='cw')startPractice(cwQs(d==='easy'?6:d==='mid'?8:10),'Complete the Words');
  else if(s==='rd'){const n=d==='easy'?2:d==='mid'?3:4;startPractice(shuffle(T26.DAILY.map((_,i)=>i)).slice(0,n).flatMap(i=>dailyQs(i)),'Read in Daily Life')}
  else if(s==='lr')startPractice(shuffle(T26.RESP).slice(0,d==='easy'?6:d==='mid'?8:10).map(respQ),'Listen and Choose a Response');
  else if(s==='la'){const n=d==='easy'?2:3;startPractice(shuffle(T26.DAILY.map((_,i)=>i)).slice(0,n).flatMap(i=>dailyQs(i,true)),'聽公告與對話')}
  else if(s==='wb')startPractice(shuffle(T26.BUILD).slice(0,d==='easy'?5:d==='mid'?7:9).map(buildQ),'Build a Sentence');
  else if(s==='sp')startPractice(shuffle(D.PRON).slice(0,d==='easy'?6:10).map(pronQ),'發音地雷特訓');
  if(B)B.again=s;
}
function skillsView(){
  if(ST==='speak')return speakView();
  if(ST==='write')return writeView();
  const L=getList(S.world),cap=(t,d)=>`<button class="sk" data-act="skill" data-s="${t}"><b>${d[0]}</b><span>${d[1]}</span></button>`;
  const e=S.diff==='easy',h=S.diff==='hard';
  return`<h2>四技能練功場</h2><p class="sub">題目取自：${esc(L.name)}（換島嶼會換題目）。難度會改變題型、題數和心的數量。</p>
${worldBar()}<p class="lab">難度</p>${diffBar()}
<details class="card chk"><summary>托福新制（2026 年 1 月起）考什麼？</summary><ul><li>計分改成 <b>1–6 分</b>（0.5 分一級），總分＝四科平均；過渡期兩年仍會附上 0–120 對照分。</li><li><b>閱讀</b>：Complete the Words、Read in Daily Life、Read an Academic Passage（約 30 分鐘）</li><li><b>聽力</b>：Listen and Choose a Response、Conversation、Announcement、Academic Talk（約 29 分鐘）</li><li><b>寫作</b>：Build a Sentence、Write an Email、Academic Discussion（約 23 分鐘）</li><li><b>口說</b>：Listen and Repeat、Take an Interview（約 8 分鐘）</li><li>題目會依你的表現調整難度（適性測驗）。</li></ul></details>
<div class="skills">
<div class="card sk-l"><h3>聽力 Listening</h3>
${cap('lr',['Listen and Choose a Response','托福新制：聽一句話，選最自然的回應'])}
${cap('la',['聽公告與對話','托福新制 Announcement / Conversation：聽完作答'])}
${cap('lp',['學術講座','托福 Academic Talk・雅思 Section 4：聽 '+(e?1:S.diff==='mid'?2:3)+' 篇短講後作答'])}
${cap('lw',[e?'聽音選字':'單字聽寫',e?'聽發音，從 4 個選項選出單字':'聽發音，打出拼字'])}
${cap('ls',[h?'整句聽寫':e?'例句填空':'句子聽寫',h?'聽完整句子打出來，85% 正確過關':e?'看例句選出空格單字':'聽整句，打出空格裡的字'])}</div>
<div class="card sk-s"><h3>口說 Speaking</h3>
<button class="sk" data-act="studio" data-s="speak" data-m="p2"><b>雅思口說模擬</b><span>Part 1 / 2 / 3 依正式考試計時${SAMPLE?'，AI 依官方四項評分標準批改':''}</span></button>
<button class="sk" data-act="studio" data-s="speak" data-m="iv"><b>托福 Take an Interview</b><span>托福新制：一組 4 題訪談，每題約 45 秒、不給準備時間</span></button>
<button class="sk" data-act="studio" data-s="speak" data-m="repeat"><b>托福 Listen and Repeat</b><span>托福新制：聽一句、跟著說，逐字比對</span></button>
${cap('sp',['發音地雷特訓','容易唸錯的字：聽音辨字'])}</div>
<div class="card sk-r"><h3>閱讀 Reading</h3>
${cap('cw',['Complete the Words','托福新制：補完學術短文裡被截斷的單字'])}
${cap('rd',['Read in Daily Life','托福新制：讀 email、公告、菜單等生活短文作答'])}
${cap('rp',['學術閱讀','托福 Academic Passage・雅思 TRUE / FALSE / NOT GIVEN：'+(e?2:S.diff==='mid'?3:5)+' 篇'])}
${cap('rc',['單字填空','在例句語境裡選出正確單字'])}</div>
<div class="card sk-w"><h3>寫作 Writing</h3>
${cap('wb',['Build a Sentence','托福新制：依對話把字排成正確回應'])}
<button class="sk" data-act="studio" data-s="write"><b>寫作工作室</b><span>托福 Write an Email、Academic Discussion，雅思 Task 2 計時寫作${SAMPLE?'，AI 依官方標準評分':''}</span></button>
${cap('wg',['文法除錯','常見中式直譯錯誤逐題練'])}
${cap('wo',['句子重組',h?'長句重組':'把打散的單字排回正確句子'])}
${cap('ws',['拼字練習','看中文寫出英文'])}</div>
</div>`;
}

/* ---------- speaking studio ---------- */
const SPT={p1:{prep:0,talk:30},p2:{prep:60,talk:120},p3:{prep:0,talk:60},iv:{prep:0,talk:45},repeat:{prep:0,talk:0}};
function spItems(m){if(m==='iv')return T26.IV.flatMap(g=>g.qs.map((q,j)=>({q,topic:g.topic,n:j+1})));if(m==='p1')return D.P1Q.map(q=>({q})).concat(D.P3.filter(x=>x.part===1));if(m==='p2')return D.STORIES.map((s,i)=>({q:s.cue,s:i}));if(m==='p3')return D.P3.filter(x=>!x.part);
  const L=getList(S.world),ex=L.words.map(x=>x.e).filter(Boolean);return(S.diff==='easy'?ex.filter(s=>s.split(' ').length<=9):S.diff==='mid'?ex:storySents()).map(s=>({q:s}))}
function spNew(m,i){const items=spItems(m);SP={m,i:i??(Math.random()*items.length|0),phase:'ready',end:0,text:'',fb:null,busy:false,model:false,kw:false,cmp:null};}
function speakView(){
  if(!SP)spNew('p2');
  const items=spItems(SP.m),it=items[SP.i]||items[0],st=it.s!=null?D.STORIES[it.s]:null,T=SPT[SP.m];
  const tabs=[['p1','雅思 P1'],['p2','雅思 P2'],['p3','雅思 P3'],['iv','托福訪談'],['repeat','托福跟讀']].map(([m,n])=>`<button class="${SP.m===m?'on':''}" data-act="spmode" data-m="${m}">${n}</button>`).join('');
  const rep=SP.m==='repeat';
  let card=`<div class="card spq">`;
  if(rep)card+=`<p class="qlab">聽一句，跟著說（或打）出來</p><div class="qword"><button class="spk huge" data-act="spsay">${SPK}</button><button class="mini" data-act="spsay" data-slow="1">慢速</button><button class="mini" data-act="spshow">${SP.model?'隱藏原句':'顯示原句'}</button></div>${SP.model?`<p class="qq">${esc(it.q)}</p>`:''}`;
  else{card+=`<p class="qlab">${SP.m==='iv'?`托福 Take an Interview · 主題 ${esc(it.topic)} · 第 ${it.n}/4 題 · 不準備，作答約 45 秒`:SP.m==='p1'?'雅思 Part 1（正式考試 4–5 分鐘、數題日常問答）· 每題回答 2–4 句即可':SP.m==='p2'?'雅思 Part 2 · 準備 1 分鐘（可做筆記）、說 1–2 分鐘，考官 2 分鐘時會打斷':'雅思 Part 3（正式考試 4–5 分鐘）· 延伸 Part 2 主題的抽象討論，要給理由與例子'}</p><p class="cue">${esc(it.q)}</p>`;
    if(SP.m==='p2')card+=`<p class="small">You should say: who / what it was · when and where · what happened · and explain how you felt about it.</p>`;
    if(st)card+=`<p class="small">可參考你的故事：王牌 ${it.s+1}【${esc(st.t)}】 <button class="mini" data-act="spkw">${SP.kw?'蓋住關鍵字':'看 5 組關鍵字'}</button></p>${SP.kw?`<ol class="kw">${st.kw.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`:''}`;
    if(it.f&&SP.m!=='iv')card+=`<p class="small">主題：${esc(it.topic||'')}</p>`;}
  card+=`</div>`;
  const tm=!rep?`<div class="timer"><span id="sptimer">${SP.phase==='ready'?'準備好就開始':SP.phase==='done'?'時間到':''}</span>
${SP.phase==='ready'?`<button class="btn" data-act="spgo">${T.prep?`開始（準備 ${T.prep} 秒）`:'開始作答'}</button>`:SP.phase==='prep'?`<button class="btn" data-act="sptalk">直接開始說</button>`:SP.phase==='talk'?`<button class="btn alt" data-act="spstop">結束</button>`:`<button class="btn alt" data-act="spgo">重來一次</button>`}</div>`:'';
  const mic=DICT?`<button class="btn sea mic${dictOn?' rec':''}" data-act="mic">${MIC}<span>${dictOn?'停止收音':'用說的'}</span></button>`:`<span class="small">${CLAUDE?'這個環境不能語音轉文字，請把你說的內容打下來，或用手機在 claude.ai 開啟。':'這個瀏覽器不支援語音輸入，請用打字（手機 Chrome 或 Edge 可以用說的）。'}</span>`;
  const model=!rep&&SP.model?`<div class="card model"><div class="btns" style="justify-content:space-between;align-items:center"><h3 style="margin:0">範例答案</h3><button class="mini" data-act="spsaymodel">朗讀範例</button></div>${st?`<p>${esc(st.text).replace(/\n/g,'</p><p>')}</p>`:it.a?`<p>${esc(it.a)}</p>`:`<p class="small">回答思路：直接回答 → 一個理由 → 一個具體例子或細節。</p><p>${SP.m==='iv'?"Honestly, I'd say … The main reason is that … For example, last semester I … So overall, I think …":"Yes, definitely. I'm a big fan of … mainly because … For example, … So it's a big part of my routine."}</p>`}</div>`:'';
  return`<div class="bbar"><button class="mini" data-act="studio" data-s="">← 練功場</button><div class="grow"><h2 style="margin:0">口說錄音室</h2></div></div>
<div class="tabs">${tabs}</div>
<div class="tools"><select id="spsel" aria-label="選題">${items.map((x,i)=>`<option value="${i}" ${i===SP.i?'selected':''}>${i+1}. ${esc(x.q.length>70?x.q.slice(0,70)+'…':x.q)}</option>`).join('')}</select><button class="mini" data-act="sprand">隨機一題</button></div>
${card}${tm}
<label class="lab" for="sptext">你的回答</label><textarea id="sptext" placeholder="${rep?'跟讀完把你說的內容放這裡':'按「用說的」會把語音轉成文字放進來，也可以直接打'}">${esc(SP.text)}</textarea><p class="small" id="sppartial"></p>
<div class="btns">${mic}${rep?`<button class="btn" data-act="spcmp">對照原句</button><button class="btn alt" data-act="spnext">下一句</button>`:`${SAMPLE?`<button class="btn" data-act="spai" ${SP.busy?'disabled':''}>${SP.busy?'批改中…':SP.m==='iv'?'AI 依托福標準評分':'AI 依雅思官方標準評分'}</button>`:''}<button class="btn alt" data-act="spmodel">${SP.model?'收起範例':'看範例答案'}</button>`}</div>
${SP.cmp?`<div class="fb ${SP.cmp.acc>=.85?'ok':'no'}"><strong>跟讀正確率 ${Math.round(SP.cmp.acc*100)}%</strong><div>${markHTML(SP.cmp)}</div><div class="ex">標記的字是漏掉或沒被聽懂的字，多唸幾次。</div></div>`:''}
${fbHTML(SP.fb,'speak')}${model}
${!SAMPLE&&!rep?`<p class="small">${CLAUDE?'AI 批改需要在 claude.ai 開啟這個頁面；現在可以先對照範例答案和下面的評分標準自評。':'可以對照範例答案和下面的評分標準自評。'}</p>`:''}
${!rep?(SP.m==='iv'?`<details class="card chk"><summary>托福口說怎麼評分</summary><ul><li>每題依 0–5 分評分，再換算成 1–6 分制。</li><li>看三件事：<b>表達</b>（流暢、發音清楚）、<b>語言使用</b>（文法、用字正確多樣）、<b>主題發展</b>（切題、有理由與細節）。</li><li>沒有準備時間，第一句直接回答問題，再補理由和例子。</li></ul></details>`:`<details class="card chk"><summary>雅思口說官方評分四項</summary><ul><li><b>Fluency and Coherence（流暢與連貫）</b>：說得長、少停頓、想法有條理、連接詞用得自然。</li><li><b>Lexical Resource（詞彙）</b>：用字精準多樣，會換句話說，能用道地搭配詞與慣用語。</li><li><b>Grammatical Range and Accuracy（文法）</b>：簡單句與複雜句都會用，錯誤少。</li><li><b>Pronunciation（發音）</b>：清楚好懂，重音、語調自然。</li><li>四項平均就是口說分數，0.5 分一級。</li></ul></details>`):''}`;
}
function fbHTML(fb,kind){
  if(!fb)return'';if(fb.err)return`<div class="fb no">${esc(fb.err)}</div>`;
  const b=fb.band||{},sc=Object.entries(b).map(([k2,v])=>`<div><b>${esc(v)}</b><span>${esc(k2)}</span></div>`).join('');
  const rd=fb.radar?Object.entries(fb.radar).map(([k2,v])=>`<li class="${v==='ok'?'g':v==='issue'?'r':''}">${esc(k2)}：${esc(v==='ok'?'沒問題':v==='issue'?'要注意':'沒用到')}</li>`).join(''):'';
  return`<div class="card aifb"><h3>AI 批改${fb.overall!=null?` · 預估 ${esc(fb.overall)}`:''}</h3>${sc?`<div class="kpis">${sc}</div>`:''}<p>${esc(fb.summary||'')}</p>
${fb.strengths&&fb.strengths.length?`<p class="lab">做得好</p><ul>${fb.strengths.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>`:''}
${fb.fixes&&fb.fixes.length?`<p class="lab">要修正</p><ul class="fix">${fb.fixes.map(f=>`<li><s>${esc(f.wrong)}</s> → <b>${esc(f.right)}</b><br><span class="small">${esc(f.why)}</span></li>`).join('')}</ul>`:''}
${fb.upgrades&&fb.upgrades.length?`<p class="lab">升級用字</p><ul>${fb.upgrades.map(u=>`<li>${esc(u.plain)} → <b>${esc(u.better)}</b></li>`).join('')}</ul>`:''}

${fb.better?`<p class="lab">${kind==='speak'?'改寫成更自然的口說版本':'改寫範例'}</p><p class="better">${esc(fb.better)}</p>${kind==='speak'?'<button class="mini" data-act="spsaybetter">朗讀改寫版</button>':''}`:''}</div>`;
}
async function spAI(){
  const items=spItems(SP.m),it=items[SP.i],part=SP.m==='p1'?'Part 1':SP.m==='p2'?'Part 2':'Part 3',iv=SP.m==='iv';
  if(!SP.text.trim()){SP.fb={err:'先說或打出你的回答，再按批改。'};render();return}
  SP.busy=true;SP.fb=null;render();
  try{SP.fb=await SAMPLE.json(iv?`You are a certified TOEFL iBT speaking rater. Score this response to the 2026 TOEFL iBT "Take an Interview" task (no preparation time, about 45 seconds) with the official TOEFL speaking criteria: delivery, language use and topic development. Interview topic: ${it.topic}. Question: "${it.q}".
Candidate's answer (speech-to-text, may contain recognition errors and no punctuation; do not penalise obvious transcription errors; delivery can only be judged roughly from text):
"""${SP.text.slice(0,4000)}"""
Return only JSON: {"band":{"表達":number 0-5,"語言使用":number 0-5,"主題發展":number 0-5},"overall":"estimated score on the 2026 TOEFL 1-6 band scale, e.g. 4.5","summary":"2 sentences in Traditional Chinese (Taiwan)","strengths":["Traditional Chinese", max 3],"fixes":[{"wrong":"exact words from the answer","right":"corrected words","why":"short Traditional Chinese reason"}],"upgrades":[{"plain":"plain word they used","better":"more precise or natural alternative"}],"better":"a stronger version of the same answer, about 45 seconds when spoken, natural spoken English"}. Max 6 fixes, 4 upgrades.`:`You are a certified IELTS Speaking examiner. Assess this answer strictly against the official public IELTS Speaking band descriptors (Fluency and Coherence, Lexical Resource, Grammatical Range and Accuracy, Pronunciation), exactly as in the real test. Do not apply any personal coaching rules; judge only what the official descriptors reward or penalise.
Task: IELTS Speaking ${part}. Question: "${it.q}".
Candidate's answer (speech-to-text, may contain recognition errors and no punctuation; do not penalise obvious transcription errors):
"""${SP.text.slice(0,4000)}"""
Pronunciation cannot be judged from text, so give bands only for FC, LR and GRA, and base overall on those three. Consider whether the answer length suits ${part} in the real test.
Return only JSON: {"band":{"FC":number,"LR":number,"GRA":number},"overall":number,"summary":"2 sentences in Traditional Chinese (Taiwan) explaining which official descriptor level the answer matches","strengths":["Traditional Chinese", max 3],"fixes":[{"wrong":"exact words from the answer","right":"corrected words","why":"short Traditional Chinese reason"}],"upgrades":[{"plain":"plain word they used","better":"natural higher-band alternative"}],"better":"an improved spoken version of the same answer at about one band higher, keeping the candidate's ideas, natural not memorised-sounding"}. Bands use half steps. Max 6 fixes, 4 upgrades.`,{modelTier:'default'})}
  catch(e){SP.fb={err:e&&e.code==='not_granted'?'你沒有允許使用 AI，可以先看範例答案自評。':e&&e.code==='rate_limited'?'AI 使用次數暫時用完，稍後再試。':'AI 批改失敗，請再試一次。'}}
  SP.busy=false;render();
}

/* ---------- writing studio ---------- */
function wrPrompts(){const L=getList(S.world),ws=shuffle(L.words).slice(0,3);
  return[{id:'w0',exam:'基礎',type:'造句練習',min:30,time:10,lv:'easy',q:`Write three sentences, each using one of these words: ${ws.map(x=>x.w).join(', ')}.`,words:ws},...T26.EMAIL.map(e=>({id:e.id,exam:'TOEFL',type:'Write an Email',min:80,time:7,lv:'easy',q:e.q})),...D.WRITE]}
function wrNew(id){const P=wrPrompts(),p=P.find(x=>x.id===id)||P.find(x=>x.lv===S.diff)||P[1];WR={id:p.id,q:p.q,text:'',start:0,fb:null,busy:false}}
const wc=t=>(t.trim().match(/[A-Za-z0-9'’-]+/g)||[]).length;
function writeView(){
  if(!WR)wrNew();
  const P=wrPrompts(),p=P.find(x=>x.id===WR.id)||P[0],n=wc(WR.text);
  return`<div class="bbar"><button class="mini" data-act="studio" data-s="">← 練功場</button><div class="grow"><h2 style="margin:0">寫作工作室</h2></div></div>
<div class="tools"><select id="wrsel" aria-label="選題">${P.map(x=>`<option value="${x.id}" ${x.id===WR.id?'selected':''}>${esc(x.exam)} ${esc(x.type)}${x.lv===S.diff?'（推薦）':''}</option>`).join('')}</select>${p.id==='w0'?'<button class="mini" data-act="wrnew">換一組單字</button>':''}</div>
<div class="card spq"><p class="qlab">${esc(p.exam)} ${esc(p.type)} · 至少 ${p.min} 字 · 建議 ${p.time} 分鐘</p>${esc(WR.q).split('\n').map((l,i)=>`<p class="${i?'small':'cue'}">${l}</p>`).join('')}</div>
<div class="timer"><span id="wrtimer">${WR.start?'':'按開始計時'}</span><button class="btn alt" data-act="wrgo">${WR.start?'重新計時':'開始計時'}</button></div>
<label class="lab" for="wrtext">你的文章</label><textarea id="wrtext" class="essay" placeholder="Start writing here…">${esc(WR.text)}</textarea>
<p class="small"><span id="wc">${n}</span> / ${p.min} 字</p>
<div class="btns">${SAMPLE?`<button class="btn" data-act="wrai" ${WR.busy?'disabled':''}>${WR.busy?'批改中…':'AI 評分與修改'}</button>`:`<span class="small">${CLAUDE?'AI 評分需要在 claude.ai 開啟這個頁面。':'寫完可以對照下面的文法地雷自我檢查。'}</span>`}</div>
${fbHTML(WR.fb,'write')}
<details class="card chk"><summary>常見文法地雷（自我檢查）</summary><ul>${D.GRAM.slice(0,12).map(g=>`<li><s>${esc(g.bad)}</s> → <b>${esc(g.good)}</b></li>`).join('')}</ul></details>`;
}
async function wrAI(){
  const P=wrPrompts(),p=P.find(x=>x.id===WR.id)||P[0];
  if(wc(WR.text)<10){WR.fb={err:'先寫一些內容再按評分。'};render();return}
  WR.busy=true;WR.fb=null;render();
  const ielts=p.exam==='IELTS',scale=ielts?'the official public IELTS Writing Task 2 band descriptors, bands 0-9 in half steps with keys TR, CC, LR, GRA, and overall as their average':p.exam==='TOEFL'?`the official 2026 TOEFL iBT ${p.type} scoring rubric (0-5) with keys 內容, 組織, 語言, and overall as the estimated score on the 2026 TOEFL 1-6 band scale`:'a 1-5 score with keys Accuracy, Vocabulary';
  try{WR.fb=await SAMPLE.json(`You are an experienced ${p.exam==='基礎'?'English':p.exam} writing examiner helping a Taiwanese learner (target level: ${dif().t}).
Task: ${p.exam} ${p.type}. Prompt: """${WR.q}"""
Minimum words: ${p.min}. The learner wrote (${wc(WR.text)} words):
"""${WR.text.slice(0,6000)}"""
Score strictly with ${scale}, exactly as a real examiner would.
Return only JSON: {"band":{...the score keys above with numbers},"overall":number,"summary":"2 sentences in Traditional Chinese (Taiwan)","strengths":["Traditional Chinese", max 3],"fixes":[{"wrong":"exact words from the text","right":"corrected","why":"short Traditional Chinese reason"}],"upgrades":[{"plain":"","better":""}],"better":"a model rewrite of the learner's text at one level higher, keeping their ideas"}. Max 8 fixes, 5 upgrades.`,{modelTier:'default'})}
  catch(e){WR.fb={err:e&&e.code==='not_granted'?'你沒有允許使用 AI。':e&&e.code==='rate_limited'?'AI 使用次數暫時用完，稍後再試。':'AI 評分失敗，請再試一次。'}}
  WR.busy=false;render();
}

/* ---------- guide ---------- */
function guideView(){
  const tbl=(h,rows)=>`<div class="scroll"><table class="tbl stack"><thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
  return`<h2>雅思口說寶典</h2><p class="sub">精簡版：考試流程、答題框架、你的故事和題庫，以及常犯錯誤。</p>
<div class="jump"><a href="#g1">考試流程</a><a href="#g2">答題框架</a><a href="#g3">故事庫</a><a href="#g4">Part 3 題庫</a><a href="#g5">常犯錯誤</a></div>
<section id="g1" class="card gsec"><h3>一、正式考試流程（11–14 分鐘）</h3>
${tbl(['Part','時間','內容'],[['Part 1','4–5 分鐘','考官問 2–3 個日常主題（家鄉、工作學業、興趣），每題回答 2–4 句。'],['Part 2','準備 1 分鐘＋說 1–2 分鐘','拿到題卡，可以做筆記；說到 2 分鐘考官會打斷，接著可能追問 1–2 題。'],['Part 3','4–5 分鐘','延伸 Part 2 的主題，討論社會現象、比較、預測，要給理由和例子。']].map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td></tr>`))}
<p class="small">評分四項各佔 25%：流暢與連貫（FC）、詞彙（LR）、文法（GRA）、發音（P），平均後取到 0.5 分。</p></section>
<section id="g2" class="card gsec"><h3>二、答題框架</h3>
<h4>Part 1：直接回答 → 理由 → 例子</h4><p>Yes, definitely. I'm a big fan of … mainly because … For example, on weekends I usually … </p>
<h4>Part 2：1 分鐘只寫 5 個關鍵字，照時間軸講</h4>
<div class="steps">${[['0:00–0:15','切入','直接講是什麼'],['0:15–0:50','背景','誰、何時、在哪'],['0:50–1:35','經過','發生什麼、轉折'],['1:35–2:00','感受','現在怎麼看']].map(([a,b,c])=>`<div><span>${a}</span><b>${b}</b><small>${c}</small></div>`).join('')}</div>
<h4>Part 3：立場 → 理由 → 例子 → 結論</h4>
<ul><li>爭取時間：That's an interesting question. I'd say…</li><li>原因：This is mainly because… ／ It largely comes down to…</li><li>舉例：Take … as an example.</li><li>對比：On the other hand… ／ Having said that…</li><li>結論：So overall, I think…</li></ul>
<h4>卡住時</h4><ul><li>聽不懂：Sorry, could you rephrase the question?</li><li>想不到字：改用描述，例如 a tool that reminds you of your schedule、not very expensive。</li></ul></section>
<section id="g3" class="gsec"><h3>三、我的故事庫</h3><p class="small">一個故事可以套很多題，記關鍵字就好，不用背全文。按「練這篇」會進口說錄音室計時。</p>
${D.STORIES.map((s,i)=>`<details class="card story"><summary><b>${esc(s.t)}</b><span class="small">${esc(s.use)}</span></summary>
<ol class="kw">${s.kw.map(x=>`<li>${esc(x)}</li>`).join('')}</ol><p class="small">可用題目：${esc(s.cue)}</p>
${s.text.split('\n').map(p=>`<p>${esc(p)}</p>`).join('')}<div class="btns"><button class="btn" data-act="practice-story" data-i="${i}">練這篇</button><button class="btn alt" data-act="saytext" data-t="story" data-i="${i}">朗讀全文</button></div></details>`).join('')}</section>
<section id="g4" class="gsec"><h3>四、Part 3 題庫</h3>
${D.P3.map((p,i)=>`<details class="card story"><summary><b>${esc(p.q)}</b><span class="small">${esc(p.topic)}</span></summary><p>${esc(p.a)}</p><div class="btns"><button class="btn" data-act="practice-p3" data-i="${i}">練這題</button><button class="btn alt" data-act="saytext" data-t="p3" data-i="${i}">朗讀</button></div></details>`).join('')}</section>
<section id="g5" class="card gsec"><h3>五、常犯錯誤</h3>
<ul><li>-ed 結尾：只有 t / d 結尾才多一拍（wanted、decided），其他不加音節（seemed、cracked）。</li><li>plenty of、several、many、a lot of 後面的可數名詞要加 s。</li><li>avoid、介系詞後面接 V-ing。</li></ul>
<details><summary>容易唸錯的字（${D.PRON.length} 個）</summary><div class="btns" style="margin:8px 0"><button class="btn" data-act="skill" data-s="sp">開始發音特訓</button></div>
${tbl(['常唸成','正確','重點','意思','聽'],D.PRON.map((r,i)=>`<tr><td>${esc(r.bad)}</td><td><b>${esc(r.good)}</b></td><td>${esc(r.tip)}</td><td>${esc(r.zh)}</td><td><button class="spk" data-act="saytext" data-t="pron" data-i="${i}" aria-label="播放 ${esc(r.good)}">${SPK}</button></td></tr>`))}</details>
<details><summary>中式直譯修正（${D.GRAM.length} 句）</summary><div class="btns" style="margin:8px 0"><button class="btn" data-act="skill" data-s="wg">開始文法除錯</button></div>
${tbl(['錯誤說法','道地說法','重點'],D.GRAM.map(g=>`<tr><td><s>${esc(g.bad)}</s></td><td><b>${esc(g.good)}</b></td><td>${esc(g.why)}</td></tr>`))}</details>
<p class="small" style="margin-top:12px">高分片語在「片語島」和殺手詞庫 F7、F8。</p><button class="btn sea" data-act="world-go" data-id="ph-link">去片語島</button></section>`;
}

/* ---------- words / wrong / import ---------- */
const wstate=(lid,w)=>{const v=S.mas[k(lid,w)];return v===undefined?'todo':v>=3?'done':'learning'};
let WLIM=60;
function wordRows(){const L=getList(S.wlist),qq=norm(S.q),f={new:'todo',known:'done'}[S.flt]||S.flt;
  return{L,f,rows:L.words.filter(x=>{if(f==='wrong'){if(!S.wrong[k(L.id,x.w)])return false}else if(f!=='all'&&wstate(L.id,x.w)!==f)return false;return!qq||x.w.toLowerCase().includes(qq)||x.m.includes(S.q.trim())})}}
function wordsView(){
  const{L,f,rows}=wordRows(),cnt={todo:0,learning:0,done:0};L.words.forEach(x=>cnt[wstate(L.id,x.w)]++);
  const wrongN=L.words.filter(x=>S.wrong[k(L.id,x.w)]).length,tot=L.words.length||1;
  const tab=(id,n,c,t)=>`<button class="${f===id?'on':''}" data-act="wflt" data-f="${id}"><b>${n} ${c}</b><span>${t}</span></button>`;
  const btn=(x,st)=>st==='done'?`<button class="mini" data-act="mark" data-w="${esc(x.w)}" data-v="todo">移回待學</button>`:`<button class="mini" data-act="mark" data-w="${esc(x.w)}" data-v="done">標記已學</button>`;
  const lab={todo:'待學',learning:'學習中',done:'已學'};
  return`<h2>單字清單</h2><p class="sub">答對 3 次以上自動算「已學」，答錯會退回「學習中」。也可以自己按「標記已學」。</p>
<div class="tools"><select id="wlsel" aria-label="選擇清單">${lists().map(l=>`<option value="${esc(l.id)}" ${l.id===L.id?'selected':''}>${esc(l.name)}（${l.words.length}）</option>`).join('')}</select>
<input id="q" type="search" placeholder="搜尋英文或中文" value="${esc(S.q)}" aria-label="搜尋"></div>
<div class="wprog" aria-label="學習進度"><i class="d" style="width:${cnt.done/tot*100}%"></i><i class="l" style="width:${cnt.learning/tot*100}%"></i></div>
<p class="small">已學 ${cnt.done}・學習中 ${cnt.learning}・待學 ${cnt.todo}（共 ${L.words.length}）</p>
<div class="seg wseg">${tab('todo','待學',cnt.todo,'還沒練過')}${tab('learning','學習中',cnt.learning,'練過但還不熟')}${tab('done','已學',cnt.done,'答對 3 次以上')}${tab('wrong','答錯過',wrongN,'錯題')}${tab('all','全部',L.words.length,'整份清單')}</div>
<p class="small">${rows.length} 個單字 <button class="mini" data-act="drill" ${rows.length?'':'disabled'}>用這些字練習 10 題</button>${f==='todo'&&rows.length?' <button class="mini" data-act="drillnew">學 8 個新字</button>':''}</p>
${rows.length?`<div class="wgrid">${rows.slice(0,WLIM).map(x=>{const m=mas(L.id,x.w),st=wstate(L.id,x.w);return`<div class="wc">${picHTML(x,'md')}<div class="wc-b"><div class="wc-w">${esc(x.w)}<button class="spk" data-act="say" data-w="${esc(x.w)}" data-l="${esc(L.id)}" aria-label="播放 ${esc(x.w)}">${SPK}</button></div><div>${esc(x.p||'')} ${esc(x.m)}</div>${x.s?`<div class="small">≈ ${esc(x.s)}</div>`:''}${x.e?`<div class="small e">${esc(x.e)}</div>`:''}<div class="wc-f"><span class="st ${st}">${lab[st]}</span><span class="dots">${[0,1,2,3,4].map(j=>`<i class="${j<m?'f':''}"></i>`).join('')}</span>${btn(x,st)}</div></div></div>`}).join('')}</div>${rows.length>WLIM?`<div class="btns" style="justify-content:center;margin-top:14px"><button class="btn alt" data-act="wmore">再顯示 60 個（還有 ${rows.length-WLIM} 個）</button></div>`:''}`:`<div class="empty card">${f==='done'?'還沒有已學的字，去地圖闖幾關吧。':f==='todo'?'這份清單的字都練過了！':'沒有符合的單字。'}</div>`}`;
}
function wrongItems(){
  const LS=new Map(lists().map(l=>[l.id,l])),idx=new Map();const out=[];for(const [kk,c] of Object.entries(S.wrong)){const i=kk.indexOf('|'),lid=kk.slice(0,i),w=kk.slice(i+1),L=LS.get(lid);if(!L)continue;if(!idx.has(lid))idx.set(lid,new Map(L.words.map(y=>[y.w,y])));const x=idx.get(lid).get(w);if(x)out.push({lid,x,c,L})}
  return out.sort((a,b)=>b.c-a.c);
}
function wrongView(){
  const it=wrongItems();
  return`<h2>錯題本</h2><p class="sub">答錯的字會自動收進來；在特訓或關卡中答對就會慢慢移出。</p>
${it.length?`<div class="btns" style="margin-bottom:14px"><button class="btn" data-act="wrongdrill">錯題特訓 ${Math.min(10,it.length)} 題</button></div>
<div class="wgrid">${it.map(o=>`<div class="wc">${picHTML(o.x,'md')}<div class="wc-b"><div class="wc-w">${esc(o.x.w)}<button class="spk" data-act="say" data-w="${esc(o.x.w)}" data-l="${esc(o.lid)}" aria-label="播放 ${esc(o.x.w)}">${SPK}</button></div><div>${esc(o.x.p||'')} ${esc(o.x.m)}</div>${o.x.s?`<div class="small">≈ ${esc(o.x.s)}</div>`:''}<div class="small">${esc(o.L.name)} · 錯 <b style="color:var(--bad)">${o.c}</b> 次</div></div></div>`).join('')}</div>`:`<div class="card empty"><p class="big" style="color:var(--ok)">0</p><p>目前沒有錯題，去地圖闖幾關吧。</p></div>`}`;
}
function importView(){
  return`<h2>匯入單字</h2><p class="sub">只貼英文也可以：${SAMPLE?'AI 會自動補上詞性、中文意思、例句和插圖。':CLAUDE?'在 claude.ai 開啟時，AI 會自動補上中文意思、例句和插圖。':'在內建題庫裡的字（約 1,100 個）會自動帶入中文、例句和插圖；其他字請在後面附上中文。'}匯入的清單會變成一座新島，自動切成關卡。</p>
<div class="imp"><div class="card"><label for="iname">清單名稱</label><input type="text" id="iname" placeholder="例如：我的雅思寫作字">
<label for="itext">貼上單字（一行一個）</label><textarea id="itext" placeholder="mitigate&#10;cohesive&#10;pragmatic, 務實的&#10;resilient - 有韌性的"></textarea>
<label for="ifile">或選擇檔案（.txt / .csv / .tsv）</label><input type="file" id="ifile" accept=".txt,.csv,.tsv,text/plain,text/csv">
<div class="btns" style="margin-top:14px"><button class="btn" data-act="doimport" ${impBusy?'disabled':''}>${impBusy?esc(impBusy):'匯入成新島嶼'}</button></div>${impMsg?`<p class="msg">${esc(impMsg)}</p>`:''}</div>
<div><div class="card"><h3 style="margin:0">格式</h3><p class="small">每行一個字。可以只寫英文；有中文就寫在後面：<b>英文, 中文, 例句</b>。分隔可用逗號、Tab、| 、「 - 」或冒號，中文前可加 n. / v. / adj.。也能從 Excel 或 Google 試算表直接複製貼上。</p>
<pre class="fmt">mitigate
cohesive
pragmatic | 務實的
resilient,adj. 有韌性的,She is resilient under pressure.</pre></div>
<div class="card" style="margin-top:16px"><h3 style="margin:0 0 10px">我的清單</h3>${S.custom.length?`<ul class="clist">${S.custom.map(c=>{const miss=c.words.filter(x=>!x.m).length,nop=c.words.filter(x=>x.m&&!svgOf(x)).length;return`<li><b>${esc(c.name)}</b><span class="small">${c.words.length} 字${miss?`，${miss} 個缺中文`:''}${nop?`，${nop} 個還沒有圖`:''}</span>${(miss||nop)&&SAMPLE?`<button class="mini" data-act="fill" data-id="${esc(c.id)}" ${impBusy?'disabled':''}>AI 補中文與畫圖</button>`:''}<button class="mini" data-act="play" data-id="${esc(c.id)}">去闖關</button><button class="mini" data-act="copylist" data-id="${esc(c.id)}">複製文字</button><button class="mini" data-act="del" data-id="${esc(c.id)}" style="${delArm===c.id?'border-color:var(--bad);color:var(--bad)':''}">${delArm===c.id?'再按一次刪除':'刪除'}</button></li>`}).join('')}</ul>`:'<p class="small">還沒有匯入任何清單。</p>'}</div></div></div>`;
}
function csvSplit(l){const out=[];let cur='',q=false;for(let i=0;i<l.length;i++){const c=l[i];if(c==='"'){if(q&&l[i+1]==='"'){cur+='"';i++}else q=!q}else if((c===','||c==='，')&&!q){out.push(cur);cur=''}else cur+=c}out.push(cur);return out.map(s=>s.trim())}
function parseImport(txt){
  const words=[],seen=new Set();
  txt.split(/\r?\n/).forEach(raw=>{const l=raw.trim();if(!l||l.startsWith('#'))return;let p;
    if(l.includes('\t'))p=l.split('\t').map(s=>s.trim());
    else if(l.includes('|'))p=l.split('|').map(s=>s.trim());
    else if(/[,，]/.test(l)){p=csvSplit(l);if(p.length>3){const last=p[p.length-1];p=/[a-z]+\s+[a-z]+\s+[a-z]+/i.test(last)&&!/[\u4e00-\u9fff]/.test(last)?[p[0],p.slice(1,-1).join('、'),last]:[p[0],p.slice(1).join('、')]}
      else if(p.length===2&&!/[\u4e00-\u9fff]/.test(p[1])&&!/^(n|v|adj|adv)\./i.test(p[1]))p=[p[0],'',p[1]]}
    else{const m=l.match(/^(.+?)\s*(?:\s-\s|\s=\s|:|：|\s{2,})\s*(.+)$/)||l.match(/^([A-Za-z][A-Za-z'\- ]*?)\s+([^A-Za-z(].*)$/);p=m?[m[1],m[2]]:[l]}
    let [w,m,e]=p;w=(w||'').trim();m=(m||'').trim();
    if(/^(word|english|單字|英文)$/i.test(w)||!w)return;
    let pos='';const pm=m.match(/^((?:n|v|adj|adv|prep|conj|phr|vt|vi|pron)\.(?:\s*\/\s*(?:n|v|adj|adv)\.)?)\s*(.*)$/i);if(pm){pos=pm[1];m=pm[2]}
    if(seen.has(w.toLowerCase()))return;seen.add(w.toLowerCase());words.push({w,p:pos,m,e:(e||'').trim()})});
  return{words};
}
const needAI=x=>!x.m||(!x.svg&&!SVGS[String(x.w).toLowerCase()]);
async function aiFill(c){
  const todo=c.words.filter(needAI);if(!todo.length||!SAMPLE)return 0;let done=0;c.pics=0;
  for(let i=0;i<todo.length;i+=10){const batch=todo.slice(i,i+10);impBusy=`AI 補中文、畫圖中… ${done}/${todo.length}`;render();
    const res=await SAMPLE.json(`You are a bilingual dictionary for a Taiwanese learner preparing for TOEFL and IELTS. For each English word or phrase below give: "w" (exactly as given), "p" (part of speech: n. v. adj. adv. prep. conj. or phr.), "m" (concise Traditional Chinese meaning as used in Taiwan, at most 14 characters, separate senses with 、), "e" (one natural example sentence of 8 to 16 words that contains the word or an inflected form), "s" (a simpler safe synonym in plain English, 1 to 4 words), "pic" (1 or 2 emoji that together picture the meaning as concretely as possible), "svg" (the inner content of a 100x100 SVG viewBox, no outer svg tag, single-quoted attributes, flat cartoon style with thick #2B2D42 outlines and bright colors, only g/path/circle/ellipse/rect/polygon/polyline/line elements, no text or letters, under 1500 characters, drawing one clear everyday scene that acts out the meaning so a student understands it at a glance; people should be large with exaggerated facial expressions; at most 4 main elements; fill the canvas). If a word already has a Chinese meaning, still return all fields. Return only a JSON array in the same order.
Words:
${batch.map(x=>x.w).join('\n')}`,{modelTier:'default'});
    if(Array.isArray(res))res.forEach(r=>{const x=batch.find(y=>y.w.toLowerCase()===String(r.w||'').toLowerCase());if(x&&(r.m||x.m)){x.m=x.m||String(r.m).slice(0,40);x.p=x.p||String(r.p||'').slice(0,10);x.e=x.e||String(r.e||'').slice(0,200);x.s=x.s||String(r.s||'').slice(0,40);if(r.pic)x.pic=String(r.pic).slice(0,12);if(r.svg&&!x.svg){x.svg=cleanSVG(r.svg);if(x.svg)c.pics++}done++}});
    save()}
  return done;
}
/* 匯入的字若在內建題庫裡，直接帶入中文、例句、簡單說法 */
function fillBuiltin(words){const idx=new Map();BUILTIN.forEach(L=>L.words.forEach(y=>{const kk=y.w.toLowerCase();if(!idx.has(kk))idx.set(kk,y)}));let n=0;
  words.forEach(x=>{const y=idx.get(x.w.toLowerCase());if(!y)return;if(!x.m){x.m=y.m;n++}x.p=x.p||y.p||'';x.e=x.e||y.e||'';x.s=x.s||y.s||''});return n}
async function doImport(){
  const name=$('iname').value.trim()||'我的單字',{words}=parseImport($('itext').value);
  if(!words.length){impMsg='請先貼上單字或選擇檔案。';render();return}
  const fromBank=fillBuiltin(words);const id='c'+Date.now().toString(36),c={id,name,words};S.custom.push(c);S.world=id;S.wlist=id;save();
  const miss=words.filter(needAI).length,built=words.length-words.filter(x=>!SVGS[String(x.w).toLowerCase()]).length;let note=(fromBank?`，${fromBank} 個字從內建題庫補上中文`:'')+(built?`，${built} 個字直接用內建插圖`:'');
  if(miss&&SAMPLE){try{const n=await aiFill(c);const left=c.words.filter(needAI).length;note+=`，AI 幫 ${n} 個字補好中文與例句、畫好 ${c.pics||0} 張圖${left?`（還有 ${left} 個沒完成，可再按「AI 補中文與畫圖」）`:''}`}catch(e){note+=e&&e.code==='not_granted'?`，${miss} 個字缺中文或圖（你沒有允許 AI）`:`，${miss} 個字缺中文或圖，AI 暫時失敗，可稍後按「AI 補中文與畫圖」`}}
  else if(miss)note+=CLAUDE?`，${miss} 個字缺中文或圖，可以按「AI 補中文與畫圖」`:`，${c.words.filter(x=>!x.m).length} 個字不在內建題庫，請在後面補上中文（例如 pragmatic, 務實的）`;
  impBusy='';impMsg=`已匯入「${name}」共 ${words.length} 個單字${note}。`;save();render();
}

/* ---------- render ---------- */
function render(){
  $('stats').innerHTML=statsHTML();
  document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',!B&&b.dataset.tab===S.tab));
  const v=$('view');
  if(B)v.innerHTML=battleView();
  else v.innerHTML=({words:wordsView,wrong:wrongView,import:importView,skills:skillsView,guide:guideView}[S.tab]||mapView)();
  $('modal').innerHTML=M&&!B?levelModal():'';
  if(B&&B.state==='ask'){const s=$('spellin');if(s)s.focus({preventScroll:true})}
  if(B&&B.state==='wrong'){const n=$('nextbtn');if(n)n.focus({preventScroll:true})}
}

/* ---------- events ---------- */
function go(tab){B=null;M=null;S.tab=tab;delArm='';save();render();scrollTo(0,0)}
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-act],[data-tab]');if(!t)return;
  if(t.dataset.tab){go(t.dataset.tab);if(t.dataset.tab==='skills')ST=null,render();return}
  const a=t.dataset.act,ds=t.dataset;
  if(a==='close'){if(e.target===t||t.tagName==='BUTTON'){M=null;render()}return}
  if(a==='world'){S.world=ds.id;save();render()}
  else if(a==='world-go'){S.world=ds.id;go('map')}
  else if(a==='diff'){S.diff=ds.d;save();render()}
  else if(a==='lvl'){const i=+ds.i;if(unlocked(S.world,i)){M={i};render()}}
  else if(a==='go'){if(B)S.world=B.lid;startLevel(S.world,+ds.i)}
  else if(a==='say'){const lid=ds.l||(B&&B.lid)||S.world;speak(ds.w,getList(lid).lang);e.stopPropagation()}
  else if(a==='sayq'){const q=B.qs[B.i];speak(q.say||q.w,q.lang)}
  else if(a==='sayslow'){const q=B.qs[B.i];speak(q.say||q.w,q.lang,.65)}
  else if(a==='ans'){const q=B.qs[B.i];answer(q.opts[+ds.v])}
  else if(a==='tok'){const j=+ds.j,p=B.ord.indexOf(j);if(p>=0)B.ord.splice(p,1);else B.ord.push(j);render()}
  else if(a==='ordclr'){B.ord=[];render()}
  else if(a==='ordsub'){const q=B.qs[B.i];answer(B.ord.map(j=>q.toks[j]).join(' '))}
  else if(a==='next')next();
  else if(a==='quit'){const wasLevel=B&&B.mode==='level';B=null;S.tab=wasLevel?'map':S.tab;render();scrollTo(0,0)}
  else if(a==='review'){const L=getList(S.world);const ws=shuffle(L.words.filter(x=>S.mas[k(L.id,x.w)]!==undefined)).sort((x,y)=>mas(L.id,x.w)-mas(L.id,y.w)).slice(0,10);wordDrill(ws.map(x=>[L.id,x]),'快速複習')}
  else if(a==='drill'){const{L,rows}=wordRows();wordDrill(shuffle(rows).slice(0,10).map(x=>[L.id,x]),'清單練習')}
  else if(a==='drillnew'){const{L,rows}=wordRows();wordDrill(rows.slice(0,8).map(x=>[L.id,x]),'學新字','en2zh')}
  else if(a==='wflt'){S.flt=ds.f;WLIM=60;save();render()}
  else if(a==='wmore'){WLIM+=60;render()}
  else if(a==='mark'){const kk=k(S.wlist,ds.w);if(ds.v==='done')S.mas[kk]=Math.max(3,S.mas[kk]||0);else delete S.mas[kk];save();render()}
  else if(a==='wrongdrill'){const it=wrongItems().slice(0,10);wordDrill(it.map(o=>[o.lid,o.x]),'錯題特訓')}
  else if(a==='skill'){S.tab='skills';skillStart(ds.s)}
  else if(a==='studio'){ST=ds.s||null;if(ST==='speak'&&ds.m)spNew(ds.m);S.tab='skills';stopDict();render();scrollTo(0,0)}
  else if(a==='practice-story'){S.tab='skills';ST='speak';spNew('p2',+ds.i);render();scrollTo(0,0)}
  else if(a==='practice-p3'){const p=D.P3[+ds.i];S.tab='skills';ST='speak';if(p.part){spNew('p1',D.P1Q.length)}else spNew('p3',D.P3.filter(x=>!x.part).indexOf(p));render();scrollTo(0,0)}
  else if(a==='saytext'){const i=+ds.i;if(ds.t==='story')speak(D.STORIES[i].text,'en-GB',.95);else if(ds.t==='p3')speak(D.P3[i].a,'en-GB',.95);else speak(D.PRON[i].good,'en-GB')}
  else if(a==='spmode'){stopDict();spNew(ds.m);render()}
  else if(a==='sprand'){stopDict();spNew(SP.m);render()}
  else if(a==='spkw'){SP.kw=!SP.kw;render()}
  else if(a==='spmodel'){SP.model=!SP.model;render()}
  else if(a==='spshow'){SP.model=!SP.model;render()}
  else if(a==='spgo'){const T=SPT[SP.m];SP.text='';SP.fb=null;if(T.prep){SP.phase='prep';SP.end=Date.now()+T.prep*1000}else{SP.phase='talk';SP.end=Date.now()+T.talk*1000;startDict()}render()}
  else if(a==='sptalk'){SP.phase='talk';SP.end=Date.now()+SPT[SP.m].talk*1000;beep(true);startDict();render()}
  else if(a==='spstop'){SP.phase='done';stopDict();render()}
  else if(a==='mic'){dictOn?stopDict():startDict();render()}
  else if(a==='spsay'){const it=spItems(SP.m)[SP.i];speak(it.q,getList(S.world).lang,ds.slow?.65:.9)}
  else if(a==='spcmp'){const it=spItems(SP.m)[SP.i];SP.cmp=compare(it.q,SP.text);if(SP.cmp.acc>=.85){S.xp+=5;save()}render()}
  else if(a==='spnext'){stopDict();const m=SP.m;spNew(m,(SP.i+1)%spItems(m).length);render();const it=spItems(m)[SP.i];speak(it.q,getList(S.world).lang)}
  else if(a==='spsaymodel'){const it=spItems(SP.m)[SP.i];speak(it.s!=null?D.STORIES[it.s].text:it.a||'','en-GB',.95)}
  else if(a==='spsaybetter'){if(SP.fb&&SP.fb.better)speak(SP.fb.better,'en-GB',.95)}
  else if(a==='spai'){stopDict();spAI()}
  else if(a==='wrgo'){WR.start=Date.now();render()}
  else if(a==='wrnew'){wrNew('w0');render()}
  else if(a==='wrai')wrAI();
  else if(a==='play'){S.world=ds.id;go('map')}
  else if(a==='fill'){const c=S.custom.find(x=>x.id===ds.id);if(c)aiFill(c).then(n=>{impBusy='';impMsg=`AI 處理好 ${n} 個字，畫好 ${c.pics||0} 張圖。`;save();render()},err=>{impBusy='';impMsg=err&&err.code==='not_granted'?'你沒有允許使用 AI。':'AI 暫時失敗，請稍後再試。';render()})}
  else if(a==='del'){const id=ds.id;if(delArm!==id){delArm=id;render();return}
    S.custom=S.custom.filter(c=>c.id!==id);delete S.stars[id];for(const kk of Object.keys(S.mas))if(kk.startsWith(id+'|'))delete S.mas[kk];for(const kk of Object.keys(S.wrong))if(kk.startsWith(id+'|'))delete S.wrong[kk];
    if(S.world===id)S.world='toefl';if(S.wlist===id)S.wlist='toefl';delArm='';impMsg='已刪除清單。';save();render()}
  else if(a==='copylist'){const c=S.custom.find(x=>x.id===ds.id);if(!c)return;const txt=c.words.map(x=>[x.w,(x.p?x.p+' ':'')+x.m,x.e].filter(Boolean).join('\t')).join('\n');
    navigator.clipboard?.writeText(txt).then(()=>{t.textContent='已複製'},()=>{t.textContent='無法複製'})}
  else if(a==='doimport')doImport();
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&M){M=null;render();return}
  if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('g.node')){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}));return}
  if(!B||/INPUT|TEXTAREA/.test(e.target.tagName))return;
  if(B.state==='ask'){const q=B.qs[B.i];const n=+e.key;if(q.opts&&q.kind!=='order'&&n>=1&&n<=q.opts.length)answer(q.opts[n-1])}
  else if(B.state==='wrong'&&e.key==='Enter'&&e.target.id!=='nextbtn')next();
});
document.addEventListener('submit',e=>{if(e.target.dataset.act==='spellform'){e.preventDefault();const v=$('spellin').value;if(v.trim())answer(v)}});
document.addEventListener('input',e=>{
  const id=e.target.id;
  if(id==='q'){S.q=e.target.value;const p=e.target.selectionStart;render();const q=$('q');q.focus();try{q.setSelectionRange(p,p)}catch(_){}}
  else if(id==='sptext'&&SP)SP.text=e.target.value;
  else if(id==='wrtext'&&WR){WR.text=e.target.value;const c=$('wc');if(c)c.textContent=wc(WR.text)}
});
document.addEventListener('change',e=>{
  const id=e.target.id;
  if(id==='wlsel'){S.wlist=e.target.value;WLIM=60;save();render()}
  else if(id==='flt'){S.flt=e.target.value;render()}
  else if(id==='spsel'){stopDict();spNew(SP.m,+e.target.value);render()}
  else if(id==='wrsel'){wrNew(e.target.value);render()}
  else if(id==='ifile'){const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const tx=String(r.result).replace(/^\uFEFF/,''),nm=$('iname').value||f.name.replace(/\.[^.]+$/,'');impMsg=`讀到 ${parseImport(tx).words.length} 個單字，按「匯入成新島嶼」完成。`;render();$('iname').value=nm;$('itext').value=tx};r.readAsText(f)}
});
addEventListener('claude:export',e=>{if(S.tab==='words'&&!B){const L=getList(S.wlist);e.detail.setRows('#wl',L.words.map(x=>({單字:x.w,詞性:x.p||'',意思:x.m,降維字:x.s||'',例句:x.e||'',熟練度:mas(L.id,x.w)})))}});

/* ---------- dictation & timers ---------- */
function startDict(){if(!DICT||dictOn)return;dictOn=true;DICT.start().catch(err=>{dictOn=false;const p=$('sppartial');if(p)p.textContent=err&&err.code==='not_granted'?'沒有麥克風權限，請用打字。':'語音輸入無法啟動，請用打字。';render()})}
function stopDict(){if(DICT&&dictOn){dictOn=false;DICT.stop().catch(()=>{})}}
function fmt(s){s=Math.max(0,Math.ceil(s));return`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`}
setInterval(()=>{
  if(SP&&S.tab==='skills'&&ST==='speak'&&(SP.phase==='prep'||SP.phase==='talk')){const left=(SP.end-Date.now())/1000,el=$('sptimer');
    if(el)el.textContent=(SP.phase==='prep'?'準備中 ':'作答中 ')+fmt(left);
    if(left<=0){if(SP.phase==='prep'){SP.phase='talk';SP.end=Date.now()+SPT[SP.m].talk*1000;beep(true);startDict()}else{SP.phase='done';stopDict();beep(false)}render()}}
  if(WR&&WR.start&&S.tab==='skills'&&ST==='write'){const el=$('wrtimer'),P=wrPrompts(),p=P.find(x=>x.id===WR.id)||P[0],left=p.time*60-(Date.now()-WR.start)/1000;if(el)el.textContent=left>0?`剩 ${fmt(left)}`:`超時 ${fmt(-left)}`}
},250);

/* ---------- boot ---------- */
const hot=self.claude?.hot;
hot?.snapshot?.(()=>({S,B,M,ST,SP:SP&&{...SP,busy:false},WR:WR&&{...WR,busy:false}}));
const start=d=>{S=d&&d.S?{...def(),...d.S}:load();B=d&&d.B||null;M=d&&d.M||null;ST=d&&d.ST||null;SP=d&&d.SP||null;WR=d&&d.WR||null;
  if(SP&&(SP.phase==='prep'||SP.phase==='talk'))SP.phase='done';
  if(B&&B.state==='right'){B.state='ask';B.i++;B.pick=null}if(B&&B.state!=='done'&&!B.qs[B.i])B=null;render()};
hot?.ready?hot.ready(start):start(hot?.data??{});
/* 離開 Claude 時改用瀏覽器內建的語音辨識 */
function webDict(){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return null;let rec=null,fin=()=>{},par=()=>{},sta=()=>{},want=false;
  const mk=()=>{rec=new SR();rec.lang='en-US';rec.continuous=true;rec.interimResults=true;
    rec.onresult=e=>{let p='';for(let i=e.resultIndex;i<e.results.length;i++){const r=e.results[i];if(r.isFinal)fin({text:r[0].transcript.trim()});else p+=r[0].transcript}par({text:p})};
    rec.onend=()=>{if(want){try{rec.start()}catch(_){want=false;sta({state:'idle'})}}else sta({state:'idle'})};
    rec.onerror=e=>{if(e.error==='not-allowed'||e.error==='service-not-allowed'){want=false;sta({state:'idle'})}}};
  return{start(){want=true;mk();try{rec.start();sta({state:'listening'});return Promise.resolve()}catch(e){want=false;return Promise.reject(e)}},stop(){want=false;try{rec&&rec.stop()}catch(_){}return Promise.resolve()},onFinal(f){fin=f},onPartial(f){par=f},onState(f){sta=f}}}
const use=n=>CLAUDE?window.claude.use(n).catch(()=>null):Promise.resolve(n==='dictation'?webDict():null);
use('sample').then(s=>{if(s){SAMPLE=s;if(!B)render()}});
use('dictation').then(d=>{if(!d)return;DICT=d;d.onFinal(({text})=>{if(!SP)return;SP.text=(SP.text?SP.text.replace(/\s+$/,'')+' ':'')+text;const ta=$('sptext');if(ta)ta.value=SP.text;const p=$('sppartial');if(p)p.textContent=''});
  d.onPartial(({text})=>{const p=$('sppartial');if(p)p.textContent=text?'聽到：'+text:''});
  d.onState(({state})=>{const was=dictOn;dictOn=state==='listening';if(was!==dictOn&&!B)render()});if(!B)render()});
Promise.all([use('db'),use('user')]).then(async([db,user])=>{if(!db||!user)return;try{const id=await user.id();if(!id)return;const ref=db.doc('data/users/'+id+'/progress');
  const snap=await ref.get();if(snap.exists){const d=snap.data();if((d.t||0)>(S.t||0)){try{S={...def(),...JSON.parse(d.s)};localStorage.setItem(KEY,d.s)}catch(_){}}}
  DB=ref;if(!snap.exists||(S.t||0)>((snap.data()||{}).t||0))save();if(!B)render()}catch(_){}});
}
