/* כלים משותפים לכל התחנות */
/* הגופנים נטענים ברקע, כדי שתקלה או איטיות בטעינתם לא ישאירו דף לבן */
{const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Assistant:wght@400;600;700&family=Frank+Ruhl+Libre:wght@700;900&family=JetBrains+Mono:wght@400;600&display=swap';document.head.append(l)}
/* esc מוסיף סימן כיוון אחרי מחרוזת בעברית, כדי ששורת הקוד לא תתהפך */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/([א-ת]")/g,'$1\u200e'),o=s=>`<x-o${String(s).length>24?' class="long"':''}>${esc(s)}</x-o>`;
const phone=matchMedia('(max-width:700px)');

/* התקדמות: נשמרת רק בדפדפן של התלמיד. f = משימות שהושלמו, a = תשובות, one = תשובה ראשונה, text = טקסט חופשי */
const KEY='chain-site-2';let S={f:{},a:{},one:{},text:{}};
try{S={...S,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
let onFlag=()=>{};const flag=k=>{if(!S.f[k]){S.f[k]=1;save();onFlag()}};

/* דמויות. w = תנוחה רחבה עם יד מושטת */
/* הדמות עומדת מימין לבועה, ולכן היא תמיד פונה שמאלה. flip הופך תמונות של נועה שצוירו כשהיא פונה ימינה */
const WHO={noa:'נועה',bit:"פרופ' ביט"},pic=(f,alt='')=>`<img src="img/${f}.webp" class="${/left|right/.test(f)?'w':''}${/^noa(-think|-right)?$/.test(f)?' flip':''}" alt="${alt}">`;
const guide=(f,html)=>`<div class="guide">${pic(f,WHO[f.split('-')[0]])}<div class="bub"><b class="n">${WHO[f.split('-')[0]]}</b><div>${html}</div></div></div>`;
const talk=(m,cl)=>{const f=cl=='ok'?'noa':cl=='no'?'bit-think':'bit-left';return `<div class="talk">${pic(f)}<div class="bub"><b class="n">${WHO[f.split('-')[0]]}</b>${m}</div></div>`};
const say=(el,m,cl='')=>{el.className='msg '+cl;el.innerHTML=m?talk(m,cl):''};
/* בטלפון ההזחה בקוד קטנה יותר, כדי ששורות לא יישברו */
const slim=t=>phone.matches?t.replace(/^ +/gm,x=>x.slice(x.length/2)):t;
/* שורה ארוכה שנשברת בטלפון ממשיכה מתחת לתחילת השורה, ולא משמאל לה */
const ind=x=>{const n=x.search(/\S/);return phone.matches&&n>0?[` style="padding-left:calc(22px + ${n}ch)"`,esc(x.slice(n))]:['',esc(x)||' ']};
const pre=(t,hot=-1)=>`<pre tabindex="0"><code>${slim(t).split('\n').map((x,i)=>`<span class="${[].concat(hot).includes(i)?'hot':''}"${ind(x)[0]}>${ind(x)[1]}</span>`).join('')}</code></pre>`;

/* ציור הזיכרון. nodes: [{v,nx}] ‏(nx: מספר חוליה, null, או undefined כשעוד לא נקבע). vars: {שם: מספר חוליה או null} */
const mem=(nodes,vars={},{fade,names,parts,label,tall,vals={}}={})=>{
 const m=phone.matches,V=m?66:86,N=m?62:64,B=V+N,gap=m?34:56,st=B+gap,H=62,adj=(i,j)=>j===i+1;
 const curved=tall||nodes.some((n,i)=>n&&n.nx!=null&&!adj(i,n.nx)),top=curved?88:names?44:18,X=i=>6+i*st;
 const reach=new Set();Object.values(vars).forEach(i=>{while(i!=null&&!reach.has(i)&&nodes[i]){reach.add(i);i=nodes[i].nx}});
 const nul=Object.keys(vars).filter(k=>vars[k]===null),W=Math.max(X(nodes.length)-gap+22,nul.length?250:0,m?300:420);let h='';
 nodes.forEach((n,i)=>{if(!n)return;const x=X(i),e=x+B,cy=top+H/2,dx=x+V+N/2,s=String(n.v);
  h+=`<g opacity="${fade&&!reach.has(i)?.32:1}"><path d="M${x} ${top}l12-12h${B}l-12 12z" fill="#7fd6dc"/><path d="M${e} ${top}l12-12v${H}l-12 12z" fill="#1d5a72"/>
  <g ${parts?`data-p="v${i}" role="button" tabindex="0" aria-label="התא value"`:''}><rect x="${x}" y="${top}" width="${V}" height="${H}" fill="#2d8597"/><text x="${x+V/2}" y="${cy+11}" font-size="${s.length>5?20:s.length>3?24:32}" text-anchor="middle" fill="#fff">${esc(s)}</text></g>
  <g ${parts?`data-p="n${i}" role="button" tabindex="0" aria-label="התא next"`:''}><rect x="${x+V}" y="${top}" width="${N}" height="${H}" fill="#d9a03a"/>${n.nx===null?`<text x="${dx}" y="${cy+7}" font-size="21" text-anchor="middle" fill="#2b1d05">null</text>`:n.nx===undefined?`<text x="${dx}" y="${cy+9}" font-size="26" text-anchor="middle" fill="#2b1d05">?</text>`:`<circle cx="${dx}" cy="${cy}" r="7" fill="#2b1d05"/>`}</g>
  <path d="M${x} ${top}h${B}v${H}h-${B}zM${x+V} ${top}v${H}" fill="none" stroke="#fff0c0" stroke-width="2.5"/>`;
  if(fade&&!reach.has(i))h+=`</g><g><text x="${x+B/2}" y="${top+H+34}" font-size="25" font-weight="700" text-anchor="middle" fill="#ff96a6" style="font-family:Assistant,Arial,sans-serif">אבדה</text></g><g opacity=".32">`;
  if(names)h+=`<text x="${x+V/2+6}" y="${top-19}" font-size="18" text-anchor="middle" fill="#7fd6dc">value</text><text x="${dx+8}" y="${top-19}" font-size="18" text-anchor="middle" fill="#f5c75c">next</text>`;
  if(n.nx!=null){const t=X(n.nx);h+=adj(i,n.nx)?`<path d="M${dx} ${cy}H${t-5}M${t-15} ${cy-9}l10 9-10 9" fill="none" stroke="#ffe39a" stroke-width="4"/>`:`<path d="M${dx} ${cy}C${dx} ${-4} ${t+V/2+8} ${-4} ${t+V/2} ${top-14}M${t+V/2-9} ${top-26}l9 12 9-12" fill="none" stroke="#ffe39a" stroke-width="4"/>`}
  h+='</g>'});
 const by={};for(const k in vars)if(vars[k]!=null)(by[vars[k]]??=[]).push(k);const y=top+H;
 for(const i in by){const cx=X(+i)+V/2;h+=`<path d="M${cx} ${y+34}V${y+7}M${cx-8} ${y+16}l8-9 8 9" fill="none" stroke="#ff96a6" stroke-width="4"/>${by[i].map((k,j)=>`<text x="${cx}" y="${y+60+j*28}" font-size="27" text-anchor="middle" fill="#ff96a6">${k}</text>`).join('')}`}
 const dp=Math.max(0,...Object.values(by).map(a=>a.length-1))*28;nul.forEach((k,j)=>h+=`<text x="6" y="${y+96+dp+j*30}" font-size="24" fill="#ff96a6">${k} → null</text>`);
 const HT=y+(Object.keys(by).length||nul.length?70:10)+dp+(nul.length+Object.keys(vals).length)*32;Object.keys(vals).forEach((k,j)=>h+=`<text x="6" y="${y+96+dp+(nul.length+j)*32}" font-size="24" fill="#62e0da">${k} = ${esc(vals[k])}</text>`);
 return `<svg class="mem" style="max-width:${W*(m?1.15:1)}px" viewBox="0 0 ${W} ${HT}" ${parts?'':'role="img"'} aria-label="${label||'ציור הזיכרון: '+(nodes.map((n,i)=>n?`${esc(n.v)}, next ${n.nx==null?n.nx===null?'null':'לא נקבע':'אל '+esc(nodes[n.nx].v)}`:'').filter(Boolean).join('; ')||'אין חוליות')+'. '+Object.keys(vars).map(k=>k+' על '+(vars[k]==null?'null':esc(nodes[vars[k]].v))).concat(Object.keys(vals).map(k=>k+' = '+esc(vals[k]))).join(', ')}">${h}</svg>`};

/* הליכה על שרשרת: נועה עומדת על החוליה ש-pos מפנה אליה. v: הערכים. pos: מספר חוליה, v.length כש-pos הוא null, או undefined כשעוד לא הוגדר. list: כנ"ל. cover(i): להסתיר ערך. click: חוליות לחיצות. vals: משתנים פשוטים שמוצגים מתחת */
const walk=(v,{pos,list=0,cover,click,vals={}}={})=>{const n=v.length,m=phone.matches,V=m?66:86,N=m?62:64,B=V+N,st=B+(m?34:56),H=62,top=196,cy=top+H/2,X=i=>6+i*st,nw=m?84:100,W=X(n)+nw+8,mid=i=>i==n?X(n)+nw/2:X(i)+B/2;let h='';
 const box=(on)=>`<rect x="${X(n)}" y="${top+4}" width="${nw}" height="54" rx="6" fill="${on?'#f5c75c22':'none'}" stroke="${on?'#f5c75c':'#8b9ac4'}" stroke-width="2.5" stroke-dasharray="6 5"/><text x="${mid(n)}" y="${cy+8}" font-size="25" text-anchor="middle" fill="${on?'#f5c75c':'#c0c9df'}">null</text>`;
 v.forEach((a,i)=>{const x=X(i),e=x+B,on=pos===i,cv=cover?.(i),lost=i<list&&!(pos<=i),dx=x+V+N/2;
  h+=`<g ${click?`data-i="${i}" role="button" tabindex="0" aria-label="חוליה ${i+1}${cv?'':', ערך '+a}"`:''} opacity="${lost?.32:1}"><path d="M${x} ${top}l12-12h${B}l-12 12z" fill="${on?'#ffe39a':'#7fd6dc'}"/><path d="M${e} ${top}l12-12v${H}l-12 12z" fill="${on?'#a8741f':'#1d5a72'}"/><rect x="${x}" y="${top}" width="${V}" height="${H}" fill="${cv?'#0c1737':'#2d8597'}"/><text x="${x+V/2}" y="${cy+11}" font-size="32" text-anchor="middle" fill="${cv?'#8fa0cf':'#fff'}">${cv?'?':esc(a)}</text><rect x="${x+V}" y="${top}" width="${N}" height="${H}" fill="#d9a03a"/><path d="M${x} ${top}h${B}v${H}h-${B}zM${x+V} ${top}v${H}" fill="none" stroke="${on?'#ffe39a':'#fff0c0'}" stroke-width="${on?5:2.5}"/>${i<n-1?`<circle cx="${dx}" cy="${cy}" r="7" fill="#2b1d05"/><path d="M${dx} ${cy}H${X(i+1)-5}M${X(i+1)-15} ${cy-9}l10 9-10 9" fill="none" stroke="#ffe39a" stroke-width="4"/>`:`<text x="${dx}" y="${cy+7}" font-size="21" text-anchor="middle" fill="#2b1d05">null</text>`}</g>${lost?`<text x="${x+B/2}" y="${top+H+34}" font-size="25" font-weight="700" text-anchor="middle" fill="#ff96a6" style="font-family:Assistant,Arial,sans-serif">אבדה</text>`:''}`});
 if(pos===n||list===n)h+=box(pos===n);
 const y=top+H,hx=list===n?mid(n):X(list)+V/2;h+=`<path d="M${hx} ${y+34}V${y+7}M${hx-8} ${y+16}l8-9 8 9" fill="none" stroke="#ff96a6" stroke-width="4"/><text x="${hx}" y="${y+60}" font-size="27" text-anchor="middle" fill="#ff96a6">list</text>`;
 if(pos!=null)h+=`<image href="img/noa.webp" x="${mid(pos)-33}" y="30" width="66" height="${pos===n?168:160}"/><text x="${mid(pos)}" y="23" font-size="28" text-anchor="middle" fill="#f5c75c">pos</text>`;
 const vk=Object.keys(vals);vk.forEach((k,j)=>h+=`<text x="6" y="${y+100+j*32}" font-size="26" fill="#62e0da">${k} = ${esc(vals[k])}</text>`);
 const at=i=>i===n?'null':cover?.(i)?'חוליה '+(i+1):v[i];
 return `<svg class="mem" style="max-width:${W*(m?1.15:1)}px" viewBox="0 0 ${W} ${y+72+vk.length*36}" ${click?'':'role="img"'} aria-label="${cover?'שרשרת חוליות':'שרשרת: '+v.join(', ')}. list על ${at(list)}${pos==null?'':'. pos על '+at(pos)}${vk.map(k=>`. ${k} = ${esc(vals[k])}`).join('')}">${h}</svg>`};

/* שאלות: {id,t,code,g,op,a,w,h}. h[j] = רמז לתשובה שגויה. once = ניסיון אחד */
const quiz=(el,L,{once,end}={})=>{const draw=()=>{el.innerHTML=L.map(q=>{const p=S.a[q.id],d=p!=null&&(once||p==q.a),ok=p==q.a;
  return `<div class="q"><h3>${q.t}</h3>${q.code?pre(q.code):''}${q.g||''}<div class="row">${q.op.map((x,j)=>`<button data-q="${q.id}" data-j="${j}" class="${d&&j==q.a?'ok':j==p?'no':''}" ${d?'disabled':''}>${x}</button>`).join('')}</div>${p!=null?`<div class="msg ${ok?'ok':'no'}" role="status">${talk(ok?'נכון! '+q.w:once?'לא מדויק. '+q.w:(q.h?.[p]||'לא מדויק.')+' נסו שוב.',ok?'ok':'no')}</div>`:''}</div>`}).join('');end?.()};
 el.onclick=e=>{const b=e.target.closest('[data-q]');if(!b)return;const q=L.find(x=>x.id==b.dataset.q),j=+b.dataset.j;S.one[q.id]??=j;S.a[q.id]=j;save();draw();if(once||j==q.a)flag(q.id);else $(`[data-q="${q.id}"][data-j="${j}"]`).focus({preventScroll:true})};draw()};

/* מעקב צעד אחר צעד: {id,code,steps:[{l,g,out,m}]} */
const trace=(el,{id,code,steps})=>{let i=0;const hasOut=steps.some(s=>s.out!=null);
 el.innerHTML=`<div data-g></div><div class="two"><div data-c></div><div>${hasOut?'<p class="cap">מה הודפס</p><div class="out"></div>':''}<div class="msg" aria-live="polite"></div></div></div><div class="row" style="margin-top:14px"><button class="main" data-m="1">הצעד הבא</button><button data-m="-1">צעד אחורה</button><button data-m="0">התחלה מחדש</button><span class="cap" data-n style="margin:0"></span></div>`;
 const f=s=>el.querySelector(s),draw=()=>{const s=steps[i];f('[data-g]').innerHTML=s.g();const p=f('[data-c] pre'),x=p?.scrollLeft||0;f('[data-c]').innerHTML=pre(s.code??code,s.l??-1);f('[data-c] pre').scrollLeft=x;if(hasOut)f('.out').textContent=s.out||'';say(f('.msg'),s.m);f('[data-m="1"]').disabled=i==steps.length-1;f('[data-m="-1"]').disabled=!i;f('[data-n]').textContent=`צעד ${i+1} מתוך ${steps.length}`;if(i==steps.length-1)flag(id)};
 el.onclick=e=>{const b=e.target.closest('[data-m]');if(b){i=+b.dataset.m?i+ +b.dataset.m:0;draw()}};draw();return draw};

/* סידור שורות: {id,pool,ok,why(C),loop,top,end}. loop = השורה של הלולאה: מה שאחריה מוזח פנימה, בין סוגריים מסולסלים.
   loop יכול להיות גם מערך, ו־ok יכול להיות מערך של כמה סדרים נכונים. top, end = שורות קבועות שמוצגות לפני ואחרי מה שהתלמיד מסדר */
const order=(el,{id,pool,ok,yes,why,loop,top,end})=>{let C=[];el.innerHTML='<div class="two even"><div><p class="cap">התוכנית שלכם</p><div class="slot"></div></div><div><p class="cap">שורות לבחירה</p><div class="pool"></div></div></div><button class="main" style="margin-top:14px">בדיקה</button><div class="msg" aria-live="polite"></div>';
 const f=s=>el.querySelector(s),b=(i,c)=>`<button data-i="${i}"${c?' class="in"':''}>${esc(pool[i])}</button>`,x=t=>t?`<pre class="fx">${esc(t)}</pre>`:'',draw=()=>{const w=C.findIndex(i=>[].concat(loop).includes(i));f('.slot').innerHTML=x(top)+(C.map((i,j)=>b(i,w>=0&&j>w)+(j==w?x('{'):'')).join('')||'<small>לחצו על שורה כדי להוסיף אותה</small>')+(w>=0?x('}'):'')+x(end);f('.pool').innerHTML=pool.map((_,i)=>C.includes(i)?'':b(i)).join('');say(f('.msg'),'')};
 el.onclick=e=>{const x=e.target.closest('[data-i]');if(x){const i=+x.dataset.i;C=C.includes(i)?C.filter(k=>k!=i):[...C,i];return draw()}if(e.target.closest('.main')){const r=(Array.isArray(ok[0])?ok:[ok]).some(k=>C.join()==k.join());say(f('.msg'),r?yes:why(C),r?'ok':'no');if(r)flag(id)}};draw()};

/* השלמות: code עם [[0]], opts[i], ans[i], hint[i] */
const fill=(el,{id,code,opts,ans,hint,yes})=>{const v=opts.map(()=>'');el.innerHTML=`<div class="fill">${slim(code).split('\n').map(x=>`<div class="${/\[\[/.test(x)?'s':''}">${esc(x).replace(/\[\[(\d)\]\]/g,(_,i)=>`<select data-i="${i}" aria-label="השלמה ${+i+1}"><option value="">בחרו</option>${opts[i].map(q=>`<option>${esc(q)}</option>`).join('')}</select>`)||' '}</div>`).join('')}</div><button class="main">בדיקה</button><div class="msg" aria-live="polite"></div>`;
 el.onchange=e=>{v[e.target.dataset.i]=e.target.value};el.onclick=e=>{if(!e.target.closest('.main'))return;const g=el.querySelector('.msg'),b=v.findIndex((x,i)=>x!=ans[i]);if(v.includes(''))return say(g,'בחרו תשובה בכל המקומות.','no');say(g,b<0?yes:hint[b],b<0?'ok':'no');if(b<0)flag(id)}};

/* ציד באגים: {id,t,code,bad,w,h}. לוחצים על שורה */
const bugs=(el,L)=>{const p={};const draw=()=>{el.innerHTML=L.map((b,i)=>{const ok=[].concat(b.bad).includes(p[i]);return `<div class="lab"><h3>${b.t}</h3><pre><code>${slim(b.code).split('\n').map((x,n)=>/^\s*[{}]?\s*$/.test(x)?`<span${ind(x)[0]}>${ind(x)[1]}</span>`:`<button${ind(x)[0]} data-b="${i}" data-n="${n}" class="${p[i]===n?ok?'good':'bad':''}">${ind(x)[1]}</button>`).join('')}</code></pre><div class="msg ${ok?'ok':'no'}" role="status">${p[i]==null?'':talk(ok?b.w:b.h,ok?'ok':'no')}</div></div>`}).join('')};
 el.onclick=e=>{const b=e.target.closest('[data-b]');if(!b)return;const i=+b.dataset.b,n=+b.dataset.n;p[i]=n;draw();$(`[data-b="${i}"][data-n="${n}"]`).focus({preventScroll:true});if([].concat(L[i].bad).includes(n))flag(L[i].id)};draw()};



/* ציור עצמים והפניות. list: [{n,g}] או null. vars: {שם: מספר עצם, null, או {v:ערך} למשתנה פשוט} */
const objs=(list,vars,{fade}={})=>{const m=phone.matches,w=m?142:176,st=w+(m?20:44),K=Object.keys(vars),has=list.length,vy=has?172:34,cols=Math.max(list.length,K.length,2),W=cols*st-st+w+12,X=i=>6+i*st,used=new Set(Object.values(vars));let h='';
 list.forEach((x,i)=>{if(!x)return;const a=X(i);h+=`<g opacity="${fade&&!used.has(i)?.32:1}"><rect x="${a}" y="6" width="${w}" height="104" rx="8" fill="#2d8597" stroke="#fff0c0" stroke-width="2.5"/><path d="M${a} 36h${w}" stroke="#fff0c0" stroke-width="2"/><text x="${a+w/2}" y="28" font-size="18" text-anchor="middle" fill="#d6fbf4">Student</text>${[['name',x.n],['grade',x.g]].map(([k,v],j)=>`<text x="${a+10}" y="${63+j*32}" font-size="18" fill="#d6fbf4">${k}</text><text x="${a+w-12}" y="${64+j*32}" font-size="23" text-anchor="end" fill="#fff" ${j?'':'style="font-family:Assistant,Arial,sans-serif" direction="ltr"'}>${esc(v)}</text>`).join('')}</g>`});
 K.forEach((k,i)=>{const v=vars[k],a=X(i)+w/2-44,cx=X(i)+w/2,ref=typeof v=='number';h+=`<rect x="${a}" y="${vy}" width="88" height="46" rx="6" fill="${v&&v.v!=null?'#17666c':'#d9a03a'}" stroke="#fff0c0" stroke-width="2.5"/><text x="${cx}" y="${vy+72}" font-size="24" text-anchor="middle" fill="#ff96a6">${k}</text>`;
  if(ref){const share=K.filter(q=>vars[q]===v),t=X(v)+w/2+(share.indexOf(k)-(share.length-1)/2)*34;h+=`<circle cx="${cx}" cy="${vy+23}" r="7" fill="#2b1d05"/><path d="M${cx} ${vy+18}C${cx} ${vy-24} ${t} ${vy-14} ${t} 117M${t-8} 128l8-11 8 11" fill="none" stroke="#ffe39a" stroke-width="4"/>`}
  else h+=`<text x="${cx}" y="${vy+31}" font-size="23" text-anchor="middle" fill="${v?'#fff':'#2b1d05'}">${v?v.v:'null'}</text>`});
 return `<svg class="mem" style="max-width:${W*(m?1.05:1)}px" viewBox="0 0 ${W} ${vy+82}" role="img" aria-label="${K.map(k=>{const v=vars[k];return k+(v==null?' הוא null':typeof v=='number'?` מפנה אל ${list[v].n}, ציון ${list[v].g}`:' הוא '+v.v)}).join('. ')}">${h}</svg>`};

/* הפתיחה של שלב הקוד: כמה שאלות יש, ומה מתרגלים בהן */
const codeGuide=(n,goal)=>guide('noa',`<p>לפניכם ${n} שאלות. קראו את ההנחיות בעיון, וענו על השאלות.</p><p><b>מטרת התרגול:</b> ${goal}</p>`);
const lab=(h,b)=>`<div class="lab">${h?`<h3>${h}</h3>`:''}${b}</div>`;

/* התחנות נרשמות כאן: ST[0], ST[1]... */
const ST=[],stepDone=s=>s.need.every(k=>S.f[k]),stationDone=st=>!!st&&stepDone(st.steps.at(-1));

/* יחידות ClassE. קישור אחד לכל היחידות. ההפניה מופיעה בראש השלב הראשון של תחנה st, והיחידה משרתת את התחנות st עד to */
const CLASSE={url:'https://www.classe.world/go/rc6752oqfj3ey3hl',units:[{n:1,name:'חוליה',st:1,to:2},{n:2,name:'פעולות על שרשרת חוליות',st:3,to:5},{n:3,name:'מחיקה והוספת חוליה לשרשרת חוליות',st:6,to:7}]};
const unitOf=i=>CLASSE.units.find(u=>u.st==i),unitDone=u=>!!S.f['unit'+u.n];
const unitBox=u=>{const a=`href="${CLASSE.url}" target="_blank" rel="noopener"`;const ok=unitDone(u);return`${guide('bit-left',`<p>עוצרים רגע! לפני שממשיכים באתר, לומדים ב־ClassE את יחידה ${u.n}, "${u.name}". תחנות ${u.st} ${u.to-u.st>1?'עד ':'ו־'}${u.to} בנויות על מה שתלמדו שם.</p>`)}<div class="lab unit"><h3>יחידה ${u.n} ב־ClassE: ${u.name}</h3><ol class="tick"><li>היכנסו ל־ClassE. היחידה תיפתח בעמוד חדש, והאתר הזה יישאר פתוח.</li><li>למדו את היחידה "${u.name}", ובצעו את המשימה עד הסוף.</li><li>חזרו לכאן, והמשיכו לחידה של תחנה ${u.st}.</li></ol><div class="row"><a class="btn main" ${a}>כניסה ליחידה "${u.name}" ב־ClassE</a><button id="u-ok">${ok?'✓ היחידה בוצעה, ממשיכים לחידה':'סיימתי את היחידה, ממשיכים'}</button></div></div>`};

/* כרטיס יציאה: 3 שאלות בניסיון אחד. לכל שאלה s = שלב לחזרה, x = תרגיל דומה למי שטעה */
const exitStep=({st,Q,yes,no,after=''})=>({k:'exit',n:'יציאה',h:'כרטיס יציאה',need:Q.map(q=>q.id),
html:guide('bit',`<p>שלוש שאלות, ניסיון אחד לכל אחת. אם משהו עוד לא יושב, תקבלו תרגיל דומה.</p>`)+lab('','<div id="e-q"></div>')+'<div class="lab" id="e-x" hidden><h3>תרגיל דומה, לחיזוק</h3><div></div></div><div class="lab" id="e-s" hidden></div>'+after,
init(){const el=$('#e-s'),me=ST[st],end=()=>{const all=Q.every(q=>S.a[q.id]!=null),bad=Q.filter(q=>S.a[q.id]!=q.a),n=3-bad.length;el.hidden=!all;$('#e-x').hidden=!all||!bad.length;if(!all)return;quiz($('#e-x>div'),bad.map(q=>q.x));
  el.innerHTML=`<div class="guide" style="margin:0 0 16px">${pic(n>1?'noa':'noa-think','נועה')}<div class="bub"><b class="n">נועה</b>${n} מתוך 3. ${n>1?yes:no}</div></div>${bad.length?`<p>אפשר גם לחזור אל:</p><div class="row" style="margin-bottom:16px">${[...new Set(bad.map(q=>{const s=me.steps.find(s=>s.k==q.s);return q.to!=null?`<a class="btn" href="#s${q.to}-riddle">תחנה ${q.to}: ${ST[q.to].title}</a>`:`<a class="btn" href="#s${st}-${s.k}">${s.h}</a>`}))].join('')}</div>`:''}<div class="row"><button data-x="again">מענה מחדש</button></div>`};
 const go=()=>quiz($('#e-q'),Q,{once:1,end});go();
 el.onclick=e=>{const x=e.target.closest('[data-x]')?.dataset.x;if(x=='again'){Q.forEach(q=>{for(const i of[q.id,q.x.id]){delete S.a[i];delete S.f[i]}});save();go();onFlag();$('#e-q').scrollIntoView()}}}});
