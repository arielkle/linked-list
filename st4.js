/* תחנה 4: סוכמים ומונים. הטעות שמטפלים בה: דילוג על החוליה האחרונה */
{
const N='Node<Integer>',INIT=`${N} pos = list;`,NX='pos = pos.getNext();',WH='while (pos != null)',WN='while (pos.hasNext())',ADD='sum = sum + pos.getValue();',INC='count = count + 1;',V=[4,7,2],NPE=o('NullPointerException');
const chain=(...v)=>mem(v.map((x,i)=>({v:x,nx:i<v.length-1?i+1:null})),{list:0});
const loop=(v,wh,body)=>`int ${v} = 0;\n${INIT}\n${wh}\n{\n    ${body}\n    ${NX}\n}\nSystem.out.println(${v});`;
const maxLoop=st=>`int max = ${st};\n${INIT}\n${WH}\n{\n    if (pos.getValue() > max)\n    {\n        max = pos.getValue();\n    }\n    ${NX}\n}\nSystem.out.println(max);`;
const EXIT=[
{id:'s4e1',s:'predict',t:`השרשרת היא ${o('5 → 1 → 3')}. מה יודפס?`,code:loop('sum',WN,ADD),op:['9','6','3'],a:1,w:`כש־${o('pos')} מגיע לחוליה האחרונה, ${o('hasNext')} מחזירה ${o('false')}. הלולאה נעצרת, ו־3 לא נוסף לסכום.`,
 x:{id:'s4x1',t:`ועכשיו, באותה שרשרת, ${o('5 → 1 → 3')}: מה יודפס?`,code:loop('sum',WH,ADD),op:['9','6'],a:0,w:'הפעם נכנסים ללולאה בכל אחת מהחוליות, גם באחרונה.',h:['',`האם התנאי ${o('pos != null')} מתקיים כש־${o('pos')} מפנה לחוליה של 3?`]}},
{id:'s4e2',s:'watch',t:`השרשרת ריקה, כלומר ${o('list')} הוא ${o('null')}. מה יודפס?`,code:loop('count',WH,INC),op:['0','1','תתקבל שגיאה'],a:0,w:'לא נכנסים ללולאה, והמונה נשאר 0. זו גם התשובה הנכונה: בשרשרת ריקה יש 0 חוליות.',
 x:{id:'s4x2',t:'ועכשיו, גם כאן השרשרת ריקה: מה יקרה?',code:loop('count',WN,INC),op:['יודפס 0','תתקבל שגיאה'],a:1,w:`${o('pos')} הוא ${o('null')}, ואי אפשר להפעיל עליו את ${o('hasNext')}. התוצאה: ${NPE}.`,h:[`על מה מפעילים את ${o('hasNext')} בבדיקה הראשונה?`]}},
{id:'s4e3',s:'code',t:`השרשרת היא ${o('-5 → -2 → -8')}. מה יודפס?`,code:maxLoop('0'),op:['-2','0','-8'],a:1,w:`אף ערך לא גדול מ־0, ולכן ${o('max')} לא משתנה. אבל 0 בכלל לא נמצא בשרשרת.`,
 x:{id:'s4x3',t:`ועכשיו, באותה שרשרת, ${o('-5 → -2 → -8')}: מה יודפס?`,code:maxLoop('list.getValue()'),op:['0','-2'],a:1,w:`${o('max')} מתחיל מערך שבאמת נמצא בשרשרת, 5-, ומתעדכן ל־2-.`.replace('5-',o('-5')).replace('2-',o('-2')),h:[`מהו הערך הראשון של ${o('max')} הפעם?`]}}];
for(const q of EXIT)for(const k of[q,q.x])k.op=k.op.map(x=>/^-?\d+$/.test(x)?o(x):x);

ST[4]={title:'סוכמים ומונים',sub:'לולאה אחת, והרבה שאלות שאפשר לענות עליהן.',
sheet:`<div class="row"><h2 id="sheet-h">דף עזר: סכום, מונה ומקסימום</h2><button data-x>סגירה</button></div><table><tr><th>בקוד</th><th>מה קורה</th></tr>${[['int sum = 0;','הסכום מתחיל מ־0, לפני הלולאה'],[ADD,'מוסיפים את הערך הנוכחי לסכום'],['int count = 0;','המונה מתחיל מ־0, לפני הלולאה'],[INC,'מונים עוד חוליה'],['int max = list.getValue();','המקסימום מתחיל מהערך הראשון. השרשרת לא ריקה'],[WH,'עוברים על כל החוליות, גם על האחרונה']].map(([a,b])=>`<tr><td>${o(a)}</td><td>${b}</td></tr>`).join('')}</table>`,
steps:[
{k:'riddle',n:'חידה',h:'החידה: למה הסכום לא נכון?',need:['s4r'],
html:guide('noa-think',`<p>רציתי לחשב את סכום הערכים בשרשרת. ${o('4 + 7 + 2')} הם 13, אבל התוכנית שלי הדפיסה 11. איזו חוליה לא נכנסה לסכום?</p>`)+lab('',`${pre(loop('sum',WN,ADD),2)}<p style="margin-top:16px">לחצו על החוליה שהלולאה פספסה.</p><div id="r-g"></div><div class="msg" id="r-m" aria-live="polite"></div>`),
init(){const g=$('#r-g'),hit=i=>{if(i==2){flag('s4r');g.innerHTML=walk(V,{pos:2,click:1,vals:{sum:11}});say($('#r-m'),`מצאתם! כש־${o('pos')} הגיע לחוליה של 2, התנאי ${o('pos.hasNext()')} שאל אם יש חוליה אחריה. התשובה היא לא, והלולאה נעצרה לפני שהוספנו את 2.`,'ok')}else say($('#r-m'),`אחרי החוליה של ${V[i]} יש עוד חוליה, ולכן התנאי התקיים והערך נוסף לסכום. נסו שוב.`,'no')};
 g.innerHTML=walk(V,{click:1});g.onclick=e=>{const x=e.target.closest('[data-i]');if(x)hit(+x.dataset.i)};g.onkeydown=e=>{const x=e.target.closest('[data-i]');if(x&&(e.key=='Enter'||e.key==' ')){e.preventDefault();const i=x.dataset.i;hit(+i);g.querySelector(`[data-i="${i}"]`).focus()}}}},

{k:'watch',n:'רואים',h:'רואים: הסכום גדל בכל סיבוב',need:['s4w'],
html:guide('noa',`<p>זו אותה לולאה מתחנה 3, עם משתנה אחד נוסף: ${o('sum')}. עקבו אחריו, ושימו לב מה קורה בחוליה האחרונה.</p>`)+lab('','<div id="w-t"></div>'),
init(){let s=0;const G=(pos,sum)=>()=>walk(V,{pos,vals:{sum}}),T=[{l:0,g:G(undefined,0),out:'',m:`${o('sum')} מתחיל מ־0, כי עוד לא הוספנו שום ערך.`},{l:1,g:G(0,0),out:'',m:`${o('pos')} מפנה לחוליה הראשונה.`}];
 V.forEach((v,i)=>{const b=s;s+=v;T.push({l:2,g:G(i,b),out:'',m:i<2?`${o('pos')} מפנה לחוליה, ולכן נכנסים ללולאה.`:`גם בחוליה האחרונה ${o('pos')} אינו ${o('null')}, ולכן נכנסים ללולאה.`},{l:4,g:G(i,s),out:'',m:`מוסיפים את הערך הנוכחי: ${o(`${b} + ${v} = ${s}`)}.`},{l:5,g:G(i+1,s),out:'',m:i<2?`${o('pos')} עובר לחוליה של ${V[i+1]}. ${o('sum')} לא משתנה.`:`${o('pos')} הוא עכשיו ${o('null')}.`})});
 T.push({l:2,g:G(3,s),out:'',m:'התנאי לא מתקיים, והלולאה נעצרת. כל הערכים כבר בסכום.'},{l:7,g:G(3,s),out:'13',m:'מדפיסים פעם אחת, אחרי הלולאה.'});
 trace($('#w-t'),{id:'s4w',code:loop('sum',WH,ADD),steps:T})}},

{k:'predict',n:'מנבאים',h:'מנבאים: מה יודפס?',need:['s4p1','s4p2','s4p3'],
html:guide('bit-think',`<p>עקבו על דף אחרי שני דברים: איפה ${o('pos')}, ומה הערך של ${o('count')}.</p>`)+lab('','<div id="p-q"></div>'),
init(){quiz($('#p-q'),[
 {id:'s4p1',t:'מה יודפס?',code:loop('count',WH,INC),g:chain(5,5,8),op:['2','3','18'],a:1,w:'מונה סופר חוליות, ולא מסתכל על הערכים שלהן.',h:['שתי חוליות עם אותו ערך הן עדיין שתי חוליות.','',`זה הסכום. בכמה גדל ${o('count')} בכל סיבוב?`]},
 {id:'s4p2',t:'שינינו רק את התנאי. מה יודפס?',code:loop('count',WN,INC),g:chain(5,5,8),op:['2','3','תתקבל שגיאה'],a:0,w:`הלולאה נעצרת כש־${o('pos')} על החוליה האחרונה, לפני שמנינו אותה. ${o('hasNext')} מתאימה כשרוצים לעצור על החוליה האחרונה, ולא כשצריך לטפל בכולן.`,h:['',`מה מחזירה ${o('hasNext')} כש־${o('pos')} מפנה לחוליה של 8?`,`${o('pos')} לא מגיע כאן ל־${o('null')}. באיזו חוליה הוא נעצר?`]},
 {id:'s4p3',t:'ועכשיו עם תנאי בתוך הלולאה. מה יודפס?',code:`int count = 0;\n${INIT}\n${WH}\n{\n    if (pos.getValue() > 10)\n    {\n        ${INC}\n    }\n    ${NX}\n}\nSystem.out.println(count);`,g:chain(12,5,20),op:['1','2','3'],a:1,w:'עוברים על כל החוליות, אבל מונים רק את אלה שהערך שלהן גדול מ־10: 12 ו־20.',h:['בדקו גם את החוליה האחרונה.','','האם גם 5 גדול מ־10?']}])}},

{k:'lab',n:'מתנסים',h:'מתנסים: מחשבים תוך כדי הליכה',need:['s4l0','s4l1','s4l2'],
html:guide('noa-left',`<p>הזיזו אותי מחוליה לחוליה, והחליטו בכל אחת אם לעדכן את המשתנה. כשסיימתם לעבור על כל השרשרת, החזירו את התוצאה.</p>`)
+lab('',`<ul class="goal" id="l-goal"></ul><div id="l-g"></div><p class="cap" style="margin-top:14px">לחצו על פקודה כדי לבצע אותה</p><div class="row cmd" id="l-c"></div><div class="msg" id="l-m" aria-live="polite"></div><div class="row"><button id="l-u">ביטול הפקודה האחרונה</button><button id="l-r">התחלת המשימה מחדש</button><button class="main" id="l-n" hidden>למשימה הבאה</button></div>`),
init(){const P=[{t:'חשבו את סכום כל הערכים',v:[6,3,8],x:'sum',s:0,c:ADD,f:(x,a)=>x+a,use:()=>1,r:17,h:`${o('sum')} מתחיל מ־0, ו־${o('pos')} כבר מפנה לחוליה הראשונה.`},
 {t:'מנו רק את החוליות שהערך שלהן זוגי',v:[4,7,2],x:'count',s:0,c:INC,f:x=>x+1,use:a=>a%2==0,no:a=>`${a} הוא אי־זוגי, ולא צריך למנות אותו.`,r:2,h:'בכל חוליה החליטו: למנות או רק להתקדם?'},
 {t:'מצאו את הערך הגדול ביותר',v:[3,5,9],x:'max',s:3,c:'max = pos.getValue();',f:(x,a)=>a,use:(a,x)=>a>x,no:(a,x)=>a==x?`${o('max')} כבר שווה ${a}, ולכן אין מה לעדכן.`:`${a} קטן מהמקסימום שכבר מצאתם.`,r:9,h:`${o('max')} מתחיל מהערך של החוליה הראשונה, 3. מתי צריך לעדכן אותו?`}];
 let k=[0,1,2].find(i=>!S.f['s4l'+i])??0,M,H,ok;
 const draw=()=>{const p=P[k];$('#l-goal').innerHTML=P.map((g,i)=>`<li class="${S.f['s4l'+i]||i==k&&ok?'ok':i==k?'now':''}">משימה ${i+1}: ${g.t}</li>`).join('');$('#l-g').innerHTML=walk(p.v,{pos:M.pos,vals:{[p.x]:M.x}});$('#l-c').innerHTML=[p.c,NX,`return ${p.x};`].map((c,i)=>`<button data-c="${i}" ${ok?'disabled':''}>${esc(c)}</button>`).join('');$('#l-u').disabled=!H.length||ok;$('#l-n').hidden=!ok||k==2};
 const start=()=>{M={pos:0,x:P[k].s,used:-1};H=[];ok=false;draw();say($('#l-m'),P[k].h)};start();
 $('#l-c').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;const i=+b.dataset.c,p=P[k],n=p.v.length,a=p.v[M.pos],no=m=>say($('#l-m'),m,'no');let m,cl='';
  if(i<2&&M.pos==n)return no(`${o('pos')} הוא ${o('null')}, ולכן אי אפשר להפעיל עליו פעולה. עברתם על כל השרשרת. מה נשאר לעשות?`);
  if(i==2){if(M.pos<n){const last=M.pos==n-1;return no(last&&M.used!=M.pos&&p.use(a,M.x)?`רגע! ${o('pos')} על החוליה האחרונה, והערך שלה, ${a}, עוד לא טופל. זו בדיוק הטעות של הלולאה עם ${o('hasNext')}.`:`${o('pos')} עוד לא ${o('null')}. הלולאה מחזירה תוצאה רק אחרי שעברה על כל החוליות.`)}
   if(M.x!=p.r)return no(`התוצאה ${M.x} לא נכונה. דילגתם על חוליה, או עדכנתם פעמיים. בטלו פקודות, או התחילו מחדש.`);
   ok=true;flag('s4l'+k);cl='ok';m=[`הוחזר 17. המשימה הושלמה! הסכום כולל גם את החוליה האחרונה.`,'הוחזר 2. המשימה הושלמה! עברתם על כל החוליות, אבל מניתם רק חלק מהן.','הוחזר 9. השלמתם את כל המשימות! המקסימום היה דווקא בחוליה האחרונה.'][k]}
  else{H.push(JSON.stringify(M));
   if(i==1){const miss=M.used!=M.pos&&p.use(a,M.x);M.pos++;m=M.pos==n?`${o('pos')} הוא עכשיו ${o('null')}.`:`${o('pos')} עבר לחוליה של ${p.v[M.pos]}.`;if(miss){cl='no';m+=` אבל לא עדכנתם את ${o(p.x)} בחוליה של ${a}. בטלו את הפקודה.`}}
   else{const dup=M.used==M.pos,good=p.use(a,M.x);M.x=p.f(M.x,a);M.used=M.pos;m=`${o(p.x)} הוא עכשיו ${M.x}.`;if(!good||dup){cl='no';m+=` ${!good?p.no(a,JSON.parse(H.at(-1)).x):'אבל כבר עדכנתם אותו בחוליה הזאת.'} בטלו את הפקודה.`}}}
  draw();say($('#l-m'),m,cl);(ok&&k<2?$('#l-n'):$(`#l-c [data-c="${i}"]`)).focus({preventScroll:true})};
 $('#l-u').onclick=()=>{M=JSON.parse(H.pop());draw();say($('#l-m'),'הפקודה האחרונה בוטלה.')};$('#l-r').onclick=start;$('#l-n').onclick=()=>{k++;start()}}},

{k:'code',n:'קוד',h:'עוברים לקוד',need:['s4c1','s4c2'],
html:codeGuide(3,'לחשב סכום, ערך מקסימלי ומספר ערכים, בעזרת לולאה שעוברת על כל השרשרת.')
+lab('שאלה 1: סדרו את השורות',`<p>השורה הראשונה כבר כתובה. השלימו אחריה קוד שמחשב את סכום כל הערכים. שורה אחת מיותרת. כל שורה שתבחרו אחרי שורת הלולאה תיכנס לתוכה.</p><div id="c-o"></div>`)
+lab('שאלה 2: השלימו את החסר',`<p>הפעולה ${o('getMax')} מקבלת שרשרת שיש בה לפחות חוליה אחת, ומחזירה את הערך הגדול ביותר.</p><div id="c-f"></div>`)
+lab('שאלה 3: כתבו פעולה שלמה',`<p>כתבו פעולה ${o('countAbove')} שמקבלת הפניה לחוליה הראשונה בשרשרת של מספרים שלמים, ומספר ${o('x')}. הפעולה מחזירה כמה ערכים בשרשרת גדולים מ־${o('x')}.</p><textarea id="c-t" aria-label="הפעולה שלכם" spellcheck="false"></textarea><details><summary>השוואה לפתרון</summary>${pre(`public static int countAbove(${N} list, int x)\n{\n    int count = 0;\n    ${INIT}\n    ${WH}\n    {\n        if (pos.getValue() > x)\n        {\n            ${INC}\n        }\n        ${NX}\n    }\n    return count;\n}`)}<p style="margin-top:14px">האתר לא מריץ את הקוד, אז הריצו גם בסביבת הפיתוח. בדקו את עצמכם:</p><ul class="tick"><li>גם הערך של החוליה האחרונה נבדק?</li><li>ההתקדמות נמצאת מחוץ ל־${o('if')}, ו־${o('return')} נמצא מחוץ ללולאה?</li><li>בשרשרת ריקה מוחזר 0?</li></ul></details>`),
init(){order($('#c-o'),{id:'s4c1',loop:1,top:INIT,pool:[ADD,WH,WN,'int sum = 0;',NX],ok:[3,1,0,4],yes:'נכון! קודם מאפסים, אחר כך עוברים על כל החוליות, ובכל אחת מוסיפים ומתקדמים.',
 why:C=>C.includes(2)?`עם ${o('hasNext')} הלולאה נעצרת לפני שהיא מטפלת בחוליה האחרונה. איזה תנאי מתאים?`:C.length<4?'חסרות שורות. צריך איפוס, תנאי, הוספה והתקדמות.':C[0]!=3?`את ${o('sum')} מאפסים פעם אחת, לפני הלולאה.`:C[1]!=1?'איזו שורה צריכה לבוא לפני כל מה שחוזר על עצמו?':'אם מתקדמים לפני שמוסיפים, הערך הראשון לא ייכנס לסכום, ובסוף תתקבל שגיאה.'});
 fill($('#c-f'),{id:'s4c2',code:`public static int
    getMax(${N} list)
{
    int max = [[0]];
    ${INIT}
    while ([[1]])
    {
        if (pos.getValue() > max)
        {
            max =
            [[2]];
        }
        ${NX}
    }
    return max;
}`,opts:[['0','list.getValue()','list'],['pos.hasNext()','pos != null'],['pos','max + 1','pos.getValue()']],ans:['list.getValue()','pos != null','pos.getValue()'],yes:'נכון! מתחילים מערך שנמצא בשרשרת, ומעדכנים רק כשמוצאים ערך גדול יותר.',
 hint:[`מה יקרה אם מתחילים מ־0 וכל הערכים בשרשרת שליליים? ושימו לב ש־${o('max')} הוא מספר, ולא חוליה.`,`עם ${o('hasNext')} החוליה האחרונה לא תיבדק. מה אם המקסימום נמצא דווקא בה?`,`${o('max')} צריך לקבל את הערך שזה עתה מצאנו. איך מוציאים אותו מהחוליה?`]});
 const t=$('#c-t');t.value=S.text.s4||'';t.oninput=()=>{S.text.s4=t.value;save()}}},

{k:'bug',n:'באג',h:'צדים את הבאג',need:['s4b1','s4b2','s4b3'],
html:guide('noa-right',`<p>בכל קוד יש שורה אחת שגורמת לתוצאה שגויה. לחצו עליה. השרשרת היא ${o('4 → 7 → 2')}.</p>`)+'<div id="b-l"></div>',
init(){bugs($('#b-l'),[{id:'s4b1',t:'יש 3 חוליות, אבל מודפס 2',code:loop('count','while (pos.getNext() != null)',INC),bad:2,w:`התנאי בודק את החוליה הבאה, בדיוק כמו ${o('hasNext')}, ולכן החוליה האחרונה לא נמנית. התיקון: ${o(WH)}`,h:`השורה הזאת בסדר. באיזו חוליה נמצא ${o('pos')} כשהלולאה נעצרת?`},
 {id:'s4b2',t:'הסכום צריך להיות 13, אבל מודפס 2',code:loop('sum',WH,'sum = pos.getValue();'),bad:4,w:`בכל סיבוב הערך החדש מחליף את הקודם, ובסוף נשאר רק הערך האחרון. התיקון: ${o(ADD)}`,h:`השורה הזאת בסדר. מה הערך של ${o('sum')} אחרי הסיבוב השני?`},
 {id:'s4b3',t:'יש 3 חוליות, אבל מודפס 1',code:`int count = 0;\n${INIT}\n${WH}\n{\n    count = 0;\n    ${INC}\n    ${NX}\n}\nSystem.out.println(count);`,bad:4,w:'המונה מתאפס מחדש בכל סיבוב. מאפסים פעם אחת בלבד, לפני הלולאה, ולכן צריך למחוק את השורה הזאת.',h:`השורה הזאת בסדר. מה הערך של ${o('count')} בתחילת כל סיבוב?`}])}},

exitStep({st:4,Q:EXIT,yes:'אתם יודעים לסכם, למנות ולמצוא מקסימום, בלי לדלג על החוליה האחרונה. בתחנה הבאה, "מחפשים", נלמד גם לעצור באמצע!',no:`כדאי לתרגל עוד קצת. בכל לולאה שאלו: מה קורה כש־${o('pos')} מפנה לחוליה האחרונה?`})
]};
}
