/* ניווט: ‎#map, ‎#s<תחנה>-<שלב> */
{const app=$('#app');let cur='',no=0,T=ST[0];
const nav=()=>{const n=$('#steps');if(!n)return;const i=T.steps.findIndex(x=>x.k==cur);n.innerHTML=T.steps.map((x,j)=>`<button data-s="${x.k}" class="${stepDone(x)?'done':''}" ${j==i?'aria-current="step"':''} aria-label="שלב ${j+1}: ${x.n}${stepDone(x)?', הושלם':''}">${x.n}</button>`).join('');$('#stepname').textContent=`שלב ${i+1} מתוך ${T.steps.length}: ${T.steps[i].n}`};
onFlag=nav;
const show=()=>{const h=location.hash.match(/^#s(\d+)-(\w+)$/),t=h&&ST[h[1]],k=t?.steps.some(x=>x.k==h[2])?h[2]:'';if(k){no=+h[1];T=t}
 if(!k){cur='';app.innerHTML=mapView();document.title='שרשרת חוליות';return}
 const i=T.steps.findIndex(x=>x.k==k),st=T.steps[i];cur=k;document.title=`תחנה ${no}: `+T.title;
 app.innerHTML=`<div class="top"><div class="wrap"><h1>${T.title}</h1><p>${T.sub}</p></div></div><div class="bar"><div class="wrap"><a class="btn" href="#map">מפת התחנות</a><b>תחנה ${no}</b><button id="b-sheet">דף עזר</button></div></div><div class="wrap"><nav id="steps" aria-label="שלבי התחנה"></nav><p id="stepname"></p></div><main class="wrap">${!i&&unitOf(no)?`<div id="unit">${unitBox(unitOf(no))}</div>`:''}<h2 id="step-h" tabindex="-1">${st.h}</h2>${st.html}<div class="go">${i?`<a class="btn" href="#s${no}-${T.steps[i-1].k}">לשלב הקודם</a>`:'<span></span>'}${T.steps[i+1]?`<a class="btn main" href="#s${no}-${T.steps[i+1].k}">לשלב הבא: ${T.steps[i+1].n}</a>`:'<a class="btn main" href="#map">חזרה למפה</a>'}</div></main>`;
 if($('#unit'))$('#unit').onclick=e=>{if(!e.target.closest('#u-ok'))return;const u=unitOf(no);flag('unit'+u.n);$('#unit').innerHTML=unitBox(u);const h=$('#step-h');h.focus({preventScroll:true});h.scrollIntoView({block:'start'})};
 nav();st.init()};
app.addEventListener('click',e=>{const s=e.target.closest('[data-s]');if(s)location.hash=`s${no}-`+s.dataset.s;if(e.target.closest('#b-sheet')){$('#sheet').innerHTML=T.sheet;$('#sheet').showModal()}});
$('#sheet').onclick=e=>{if(e.target.closest('[data-x]')||e.target==$('#sheet'))$('#sheet').close()};
addEventListener('hashchange',()=>{const was=cur;show();const t=$('#steps');scrollTo(0,cur&&was&&t?t.getBoundingClientRect().top+scrollY-14:0)});
narrow.onchange=()=>{if($('.map'))show()};show()}
