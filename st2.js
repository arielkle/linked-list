/* תחנה 2: בונים שרשרת. הטעות שמטפלים בה: איבוד ההפניה לחוליה הראשונה, list */
{
const N='Node<Integer>',nw=(...a)=>`new Node<Integer>(${a.join(', ')})`,links=(...v)=>v.map((x,i)=>({v:x,nx:i<v.length-1?i+1:null}));
const EXIT=[
{id:'s2e1',s:'predict',t:'איזו שרשרת נוצרת?',code:`${N} list = ${nw(2)};\nlist = ${nw(8,'list')};`,op:[o('2 → 8'),o('8 → 2'),'רק 8'],a:1,w:`החוליה של 8 מפנה למה שהיה ב־${o('list')}, כלומר ל־2, ואז ${o('list')} עובר אליה.`,
 x:{id:'s2x1',t:'ועכשיו: איזו שרשרת נוצרת?',code:`${N} list = ${nw(2)};\nlist = ${nw(8)};`,op:['רק 8',o('8 → 2')],a:0,w:'הפעם לא העברנו את החוליה הבאה, ולכן החוליה של 2 אבדה.',h:['',`כמה דברים העברנו לפעולה הבונה בשורה השנייה?`]}},
{id:'s2e2',s:'watch',t:'איזו שורה מוסיפה 5 בתחילת השרשרת?',op:[o(`list = ${nw(5)};`),o(`list.setNext(${nw(5)});`),o(`list = ${nw(5,'list')};`)],a:2,w:`החוליה החדשה מתחברת לשרשרת הקיימת, ו־${o('list')} מתעדכן. צריך את שני הדברים.`,
 x:{id:'s2x2',t:`השרשרת היא ${o('4 → 7')}. איך היא תיראה אחרי ${o(`list.setNext(${nw(5)});`)}`,op:[o('4 → 5'),o('5 → 4 → 7'),o('4 → 7 → 5')],a:0,w:'ההפניה מ־4 אל 7 נמחקה, והחוליה של 7 אבדה.',h:['',`${o('list')} לא השתנה, ולכן 4 נשארת ראשונה.`,`הפעולה שינתה את ${o('next')} של 4. לאן הוא הפנה קודם?`]}},
{id:'s2e3',s:'lab',t:`${o('last')} מפנה לחוליה האחרונה. איזו שורה מחברת 9 לסוף השרשרת?`,op:[o(`last.setNext(${nw(9)});`),o(`last = ${nw(9)};`),o('last.setValue(9);')],a:0,w:`משנים את ${o('next')} של החוליה האחרונה. אחר כך מעדכנים גם את ${o('last')}.`,
 x:{id:'s2x3',t:`ואחרי השורה הזאת, לאן מפנה ${o('last')}?`,code:`last.setNext(${nw(9)});`,op:['לחוליה של 9','לאותה חוליה שאליה הפנה קודם'],a:1,w:`${o('setNext')} משנה את החוליה, ולא את המשתנה. כדי לעדכן כותבים ${o('last = last.getNext();')}`,h:[`האם יש בשורה הזאת הצבה למשתנה ${o('last')}?`]}}];

ST[2]={title:'בונים שרשרת',sub:'מחברים חוליות בהתחלה ובסוף, בלי לאבד את הדרך.',
sheet:`<div class="row"><h2 id="sheet-h">דף עזר: בניית שרשרת</h2><button data-x>סגירה</button></div><table><tr><th>בקוד</th><th>מה קורה</th></tr>${[[`${N} list = null;`,'שרשרת ריקה'],[`list = ${nw(5,'list')};`,'הוספה בהתחלה. עובד גם בשרשרת ריקה'],[`last.setNext(${nw(5)});`,'הוספה אחרי החוליה האחרונה'],['last = last.getNext();','עדכון ההפניה לחוליה האחרונה'],['p = list;','שמירת ההפניה לראשונה, לפני שמזיזים את list']].map(([a,b])=>`<tr><td>${o(a)}</td><td>${b}</td></tr>`).join('')}</table>`,
steps:[
{k:'riddle',n:'חידה',h:'החידה: לאן נעלמו 7 ו־5?',need:['s2r'],
html:guide('noa-think',`<p>להפניה לחוליה הראשונה קוראים ${o('list')}. רציתי להוסיף 4 בתחילת השרשרת, אבל משהו השתבש. איזו שורה תצליח?</p>`)+lab('',`<div id="r-g"></div><p class="cap" style="margin-top:12px">נסו כל שורה. לפני כל ניסיון השרשרת חוזרת למצב ההתחלתי.</p><div class="row cmd" id="r-b">${[`list = ${nw(4)};`,`${nw(4,'list')};`,`list = ${nw(4,'list')};`].map((x,i)=>`<button data-i="${i}">${esc(x)}</button>`).join('')}</div><div class="msg" id="r-m" aria-live="polite"></div>`),
init(){const d=(a,h)=>{$('#r-g').innerHTML=mem([a,{v:7,nx:2},{v:5,nx:null}],{list:h},{fade:1})};d(null,1);
 $('#r-b').onclick=e=>{const i=e.target.closest('button')?.dataset.i;if(i==null)return;const ok=i==2;d({v:4,nx:i==0?null:1},i==1?1:0);say($('#r-m'),[`${o('list')} עבר לחוליה של 4, אבל היא לא מחוברת לאף חוליה. אף חץ כבר לא מוביל אל 7, ולכן השרשרת הישנה אבדה.`,`החוליה של 4 התחברה אל 7, אבל ${o('list')} נשאר במקום. אין הפניה אל 4, ולכן היא אבודה.`,`הצלחתם! החוליה החדשה מפנה לשרשרת הקיימת, ורק אז ${o('list')} עובר אליה. צריך את שני הדברים, ובסדר הזה.`][i],ok?'ok':'no');if(ok)flag('s2r')}}},

{k:'watch',n:'רואים',h:'רואים: הוספה בהתחלה ובסוף',need:['s2w'],
html:guide('bit-left',`<p>בכל הצבה, קודם מחושב הצד הימני, ורק אחר כך המשתנה משתנה. עקבו אחרי הסדר.</p>`)+lab('','<div id="w-t"></div>'),
init(){const n7={v:7,nx:null},g=(L,v)=>()=>mem(L,v);
 trace($('#w-t'),{id:'s2w',code:`${N} list = ${nw(7)};\nlist = ${nw(4,'list')};\n\n${N} last = list.getNext();\nlast.setNext(${nw(5)});\nlast = last.getNext();`,steps:[
 {l:0,g:g([null,n7,null],{list:1}),m:`יש שרשרת עם חוליה אחת, ו־${o('list')} מפנה אליה.`},
 {l:1,g:g([{v:4,nx:1},n7,null],{list:1}),m:`קודם הצד הימני: נוצרת חוליה של 4, והיא מפנה למה ש־${o('list')} מפנה אליו, 7. ${o('list')} עוד לא זז.`},
 {l:1,g:g([{v:4,nx:1},n7,null],{list:0}),m:`עכשיו ${o('list')} עובר לחוליה החדשה. 4 היא הראשונה, ו־7 עדיין מחוברת.`},
 {l:3,g:g([{v:4,nx:1},n7,null],{list:0,last:1}),m:`${o('last')} מפנה לחוליה שאחרי הראשונה. כרגע היא האחרונה.`},
 {l:4,g:g([{v:4,nx:1},n7,{v:5,nx:null}],{list:0,last:1}),m:'שוב, קודם נוצרת החוליה החדשה, 5. היא עוד לא מחוברת.'},
 {l:4,g:g(links(4,7,5),{list:0,last:1}),m:`${o('setNext')} מחברת את 7 אל 5. ${o('last')} עדיין על 7, אף ש־7 כבר לא האחרונה.`},
 {l:5,g:g(links(4,7,5),{list:0,last:2}),m:`לכן מקדמים את ${o('last')}. השרשרת מוכנה: ${o('list')} בהתחלה, ו־${o('last')} בסוף.`}]})}},

{k:'predict',n:'מנבאים',h:'מנבאים: איזו שרשרת תיווצר?',need:['s2p1','s2p2','s2p3'],
html:guide('bit-think',`<p>ציירו על דף את החוליות והחצים, שורה אחר שורה. רק אחר כך בחרו תשובה.</p>`)+lab('','<div id="p-q"></div>'),
init(){quiz($('#p-q'),[
 {id:'s2p1',t:'איזו שרשרת נוצרת?',code:`${N} list = ${nw(1)};\nlist = ${nw(2,'list')};\nlist = ${nw(3,'list')};`,op:[o('1 → 2 → 3'),o('3 → 2 → 1'),'רק 3'],a:1,w:'כל חוליה חדשה נכנסת לפני כולן, ולכן האחרונה שנוצרה היא הראשונה בשרשרת.',h:[`זה סדר היצירה. לאן מפנה ${o('list')} בסוף?`,'',`בכל שורה העברנו גם את ${o('list')} כחוליה הבאה.`]},
 {id:'s2p2',t:`השרשרת היא ${o('4 → 7 → 5')}. איך תיראה השרשרת בסיום שורות הקוד?`,code:`${N} p = list.getNext();\np.setNext(null);`,g:mem(links(4,7,5),{list:0}),op:[o('4'),o('4 → 7 → 5'),o('4 → 7')],a:2,w:`${o('p')} מפנה לחוליה של 7, וניתקנו את מה שאחריה. החוליה של 5 אבדה.`,h:[`לאיזו חוליה מפנה ${o('p')}? בה נעשה השינוי.`,`${o('p')} מפנה לחוליה שבתוך השרשרת, ולא לעותק שלה.`]},
 {id:'s2p3',t:'השרשרת ריקה. מה יקרה?',code:`${N} list = null;\nlist = ${nw(6,'list')};`,op:['נקבל שרשרת עם חוליה אחת, 6','תתקבל שגיאה','נקבל שתי חוליות'],a:0,w:`${o('next')} של החוליה מקבל את מה שהיה ב־${o('list')}, כלומר ${o('null')}. לכן אותה שורה עובדת גם בשרשרת ריקה.`,h:['',`לא הפעלנו פעולה על ${o('list')}, אלא רק העברנו אותו. מותר להעביר ${o('null')}.`,`ספרו כמה פעמים מופיעה המילה ${o('new')}.`]}])}},

{k:'lab',n:'מתנסים',h:'מתנסים: מחברים ומזיזים',need:['s2l0','s2l1','s2l2'],
html:guide('noa-left',`<p>הפעם כל פעולה מפורקת לצעדים קטנים, והסדר חשוב. אם אין יותר דרך להגיע לחוליה, יופיע מתחתיה הכיתוב "אבדה". בטלו את הפקודה ונסו סדר אחר.</p>`)
+lab('',`<ul class="goal" id="l-goal"></ul><div id="l-g"></div><p class="cap" style="margin-top:14px">לחצו על פקודה כדי לבצע אותה</p><div class="row cmd" id="l-c"></div><div class="msg" id="l-m" aria-live="polite"></div><div class="row"><button id="l-u">ביטול הפקודה האחרונה</button><button id="l-r">התחלת המשימה מחדש</button><button class="main" id="l-n" hidden>למשימה הבאה</button></div>`),
init(){const G=['הוסיפו 4 בתחילת השרשרת',`הוסיפו 9 בסוף השרשרת, ועדכנו את ${o('last')}`,`העבירו את החוליה הראשונה לסוף, ועדכנו את ${o('list')} ואת ${o('last')}`],HINT=['קודם יוצרים, אחר כך מחברים, ורק בסוף מזיזים.',`מי צריך להפנות לחוליה החדשה? ואל מי צריך ${o('last')} להפנות בסוף?`,`אתגר: לפני שמזיזים את ${o('list')}, שמרו הפניה לחוליה הראשונה.`];let k=[0,1,2].find(i=>!S.f['s2l'+i])??0,M,H,ok;
 const walk=()=>{const r=[],s=new Set();let i=M.v.list;while(i!=null&&!s.has(i)){s.add(i);r.push(M.d[i].v);i=M.d[i].nx}return i!=null?'loop':r.join()};
 const reach=()=>{const s=new Set();for(let i of Object.values(M.v))while(i!=null&&!s.has(i)){s.add(i);i=M.d[i].nx}return s};
 const win=()=>walk()==['4,7,5','7,5,9','5,9,7'][k]&&(k==0||M.d[M.v.last].v==[0,9,7][k]);
 const nm=i=>i==null?o('null'):'החוליה של '+M.d[i].v;
 const need=(x,f)=>!(x in M.v)?[`${o(x)} עוד לא קיבל ערך. איזו פקודה מציבה בו חוליה?`,'no',1]:f();
 const obj=(x,f)=>need(x,()=>M.v[x]==null?[`${o(x)} הוא ${o('null')}, ולכן אי אפשר להפעיל עליו פעולה. ב־Java תתקבל השגיאה ${o('NullPointerException')}.`,'no',1]:f(M.d[M.v[x]]));
 const asg=(x,y)=>[`${x} = ${y};`,()=>need(y,()=>{M.v[x]=M.v[y];return[`${o(x)} מפנה עכשיו אל ${nm(M.v[x])}.`]})];
 const con=(x,y)=>[`${x}.setNext(${y});`,()=>obj(x,n=>y=='null'?(n.nx=null,[`אחרי ${nm(M.v[x])} אין עכשיו חוליה.`]):need(y,()=>{n.nx=M.v[y];return[`${nm(M.v[x])} מפנה עכשיו אל ${nm(M.v[y])}.`]}))];
 const mk=(v,at)=>[`p = ${nw(v)};`,()=>{if(M.d[at])return['החוליה כבר קיימת. מה עושים איתה עכשיו?','',1];M.d[at]={v,nx:null};M.v.p=at;return[`נוצרה חוליה של ${v}, ו־${o('p')} מפנה אליה. היא עוד לא מחוברת לשרשרת.`]}];
 const CMDS=[[con('p','list'),asg('list','p'),mk(4,0),con('list','p')],[asg('last','p'),con('p','last'),mk(9,2),con('last','p')],[con('last','p'),['list = list.getNext();',()=>obj('list',n=>{M.v.list=n.nx;return[`${o('list')} מפנה עכשיו אל ${nm(n.nx)}.`]})],con('p','null'),asg('p','list'),asg('last','p')]];
 const START=[()=>({d:[null,{v:7,nx:2},{v:5,nx:null}],v:{list:1}}),()=>({d:[{v:7,nx:1},{v:5,nx:null},null],v:{list:0,last:1}}),()=>({d:links(7,5,9),v:{list:0,last:2}})];
 const draw=()=>{$('#l-goal').innerHTML=G.map((g,i)=>`<li class="${S.f['s2l'+i]||i==k&&ok?'ok':i==k?'now':''}">משימה ${i+1}: ${g}</li>`).join('');$('#l-g').innerHTML=mem(M.d,M.v,{fade:1});$('#l-c').innerHTML=CMDS[k].map((c,i)=>`<button data-c="${i}" ${ok?'disabled':''}>${esc(c[0])}</button>`).join('');$('#l-u').disabled=!H.length||ok;$('#l-n').hidden=!ok||k==2};
 const start=()=>{M=START[k]();H=[];ok=false;draw();say($('#l-m'),HINT[k])};start();
 $('#l-c').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;const i=b.dataset.c,sn=JSON.stringify(M),was=reach();let[m,cl='',no]=CMDS[k][i][1]();if(!no)H.push(sn);const now=reach(),lost=[...was].filter(j=>!now.has(j));ok=win();
  if(ok){flag('s2l'+k);cl='ok';m+=[' המשימה הושלמה!',' המשימה הושלמה!',' השלמתם את כל המשימות, גם את האתגר!'][k]}
  else if(lost.length){cl='no';m+=` אבל אין יותר דרך להגיע אל ${lost.map(j=>M.d[j].v).join(' ואל ')}. בטלו את הפקודה.`}
  else if(!no&&walk()=='loop'){m+=` עכשיו השרשרת היא מעגל, ואין לה סוף.${k==2?' איזו חוליה צריכה להיות האחרונה?':' בטלו את הפקודה.'}`;if(k<2)cl='no'}
  draw();say($('#l-m'),m,cl);(ok&&k<2?$('#l-n'):$(`#l-c [data-c="${i}"]`)).focus({preventScroll:true})};
 $('#l-u').onclick=()=>{M=JSON.parse(H.pop());draw();say($('#l-m'),'הפקודה האחרונה בוטלה.')};$('#l-r').onclick=start;$('#l-n').onclick=()=>{k++;start()}}},

{k:'code',n:'קוד',h:'עוברים לקוד',need:['s2c1','s2c2'],
html:codeGuide(3,'לבנות שרשרת, כשמוסיפים כל חוליה חדשה בהתחלה.')
+lab('שאלה 1: סדרו את השורות',`<p>בנו את השרשרת ${o('2 → 5 → 9')}. שורה אחת מיותרת.</p><div id="c-o"></div>`)
+lab('שאלה 2: השלימו את החסר',`<p>הפעולה ${o('addFirst')} מוסיפה חוליה בהתחלה, ומחזירה הפניה לחוליה הראשונה החדשה. השורה האחרונה מפעילה אותה.</p><div id="c-f"></div>`)
+lab('שאלה 3: כתבו פעולה שלמה',`<p>כתבו פעולה ${o('buildChain')} שמקבלת מערך של מספרים שלמים, ומחזירה שרשרת עם אותם ערכים ובאותו סדר. למשל, מהמערך ${o('{4, 7, 5}')} תיווצר השרשרת ${o('4 → 7 → 5')}.</p><p>רמז: אם מוסיפים תמיד בהתחלה, מאיזה צד של המערך כדאי להתחיל?</p><textarea id="c-t" aria-label="הפעולה שלכם" spellcheck="false"></textarea><details><summary>השוואה לפתרון</summary>${pre(`public static ${N} buildChain(int[] a)\n{\n    ${N} list = null;\n    for (int i = a.length - 1; i >= 0; i--)\n    {\n        list = ${nw('a[i]','list')};\n    }\n    return list;\n}`)}<p style="margin-top:14px">האתר לא מריץ את הקוד, אז הריצו גם בסביבת הפיתוח. בדקו את עצמכם:</p><ul class="tick"><li>הערכים יוצאים באותו סדר כמו במערך, ולא הפוך?</li><li>במערך ריק מוחזר ${o('null')}?</li><li>הפעולה מחזירה הפניה לחוליה הראשונה?</li></ul></details>`),
init(){order($('#c-o'),{id:'s2c1',pool:[`list = ${nw(2,'list')};`,`list = ${nw(2)};`,`${N} list = ${nw(9)};`,`list = ${nw(5,'list')};`],ok:[2,3,0],yes:'נכון! כשמוסיפים בהתחלה, בונים את השרשרת מהסוף.',
 why:C=>C.includes(1)?'באחת השורות יוצרים חוליה בלי לחבר אותה לשרשרת. מה יקרה לחוליות שכבר בנינו?':C.length<3?'חסרות שורות. צריך שלוש חוליות.':C[0]!=2?`משתמשים ב־${o('list')} לפני שהוא הוגדר.`:'כל חוליה חדשה נכנסת לפני כולן. איזה ערך צריך להיכנס אחרון?'});
 fill($('#c-f'),{id:'s2c2',code:`public static ${N}
    addFirst(${N} list, int x)
{
    return new Node<Integer>(
        [[0]], [[1]]);
}

[[2]] = addFirst(list, 3);`,opts:[['list','x','null'],['null','x','list'],['x','list','next']],ans:['x','list','list'],yes:`נכון! הפעולה מחזירה את הראשונה החדשה, ומי שקורא לה חייב לשמור אותה ב־${o('list')}.`,hint:['מהו הערך של החוליה החדשה?','מי צריכה לבוא אחרי החוליה החדשה?','הפעולה מחזירה הפניה לחוליה הראשונה. איזה משתנה צריך לשמור אותה?']});
 const t=$('#c-t');t.value=S.text.s2||'';t.oninput=()=>{S.text.s2=t.value;save()}}},

{k:'bug',n:'באג',h:'צדים את הבאג',need:['s2b1','s2b2','s2b3'],
html:guide('noa-right',`<p>בכל קוד יש שורה אחת שמאבדת חוליות. לחצו עליה.</p>`)+'<div id="b-l"></div>',
init(){bugs($('#b-l'),[{id:'s2b1',t:`רצינו ${o('1 → 5 → 8')}, אבל נשארה רק החוליה של 1`,code:`${N} list = ${nw(8)};\nlist = ${nw(5,'list')};\nlist = ${nw(1)};`,bad:2,w:`החוליה של 1 לא חוברה לשרשרת. התיקון: ${o(`list = ${nw(1,'list')};`)}`,h:'השורה הזאת בסדר. בדקו אחרי כל שורה לאן מפנה '+o('list')+'.'},
 {id:'s2b2',t:`רצינו ${o('4 → 7 → 5')}, אבל 7 נעלמה מהשרשרת`,code:`${N} list = ${nw(4)};\n${N} p = ${nw(7)};\n${N} last = ${nw(5)};\nlist.setNext(p);\nlist.setNext(last);`,bad:4,w:`השורה הזאת מוחקת את החיבור מ־4 אל 7. 5 צריכה לבוא אחרי 7: ${o('p.setNext(last);')}`,h:'השורה הזאת בסדר. ציירו את החצים. איזה חץ מוחלף באחר?'},
 {id:'s2b3',t:'הוספנו 3 בהתחלה, אבל עדיין מודפס 6',code:`${N} list = ${nw(6)};\naddFirst(list, 3);\nSystem.out.println(list.getValue());`,bad:1,w:`${o('addFirst')} החזירה הפניה לחוליה הראשונה החדשה, ואף אחד לא שמר אותה. התיקון: ${o('list = addFirst(list, 3);')}`,h:'השורה הזאת בסדר. מה קורה לערך שהפעולה מחזירה?'}])}},

exitStep({st:2,Q:EXIT,yes:'אתם יודעים לבנות שרשרת ולשמור על תחילתה. בתחנה הבאה עוברים עליה, חוליה אחר חוליה!',no:'כדאי לתרגל עוד קצת. בכל שורה שאלו: האם עדיין יש חץ שמוביל לכל חוליה?'})
]};
}
