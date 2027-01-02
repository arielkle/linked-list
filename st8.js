/* תחנה 8: שרשרת חדשה. העתקה, סינון ובנייה בלולאה. הטעויות: copy = list, ושכחה לקדם את last */
{
const N='Node<Integer>',nw=(...a)=>`new Node<Integer>(${a.join(', ')})`,IP=`${N} pos = list;`,PX='pos = pos.getNext();',LX='last = last.getNext();',V=nw('pos.getValue()'),F1=`first = ${V};`,LF='last = first;',LS=`last.setNext(${V});`,NPE=o('NullPointerException');
const links=(...v)=>v.map((x,i)=>({v:x,nx:i<v.length-1?i+1:null}));
/* שתי שורות ציור באותו קנה מידה: המקור למעלה, השרשרת החדשה למטה */
const two=(a,va,b,vb,n=3)=>{const pad=x=>[...x,...Array(Math.max(0,Math.max(n,a.length,b.length)-x.length)).fill(null)];return`<p class="cap">השרשרת המקורית</p>${mem(pad(a),va)}<p class="cap" style="margin-top:10px">השרשרת החדשה</p>${mem(pad(b),vb,{fade:1})}`};
const EXIT=[
{id:'s8e1',s:'riddle',t:`השרשרת של ${o('list')} היא ${o('3 → 5')}. איך היא תיראה בסיום שורות הקוד?`,code:`${N} copy = list;\ncopy.setValue(8);`,op:[o('3 → 5'),o('8 → 5'),o('8')],a:1,w:`לא נוצרה חוליה חדשה. ${o('copy')} ו־${o('list')} מפנים לאותה חוליה.`,
 x:{id:'s8x1',t:`ועכשיו, שוב כש־${o('list')} היא ${o('3 → 5')}: איך השרשרת של ${o('list')} תיראה בסיום?`,code:`${N} copy = ${nw('list.getValue()')};\ncopy.setValue(8);`,op:[o('3 → 5'),o('8 → 5')],a:0,w:`הפעם נוצרה חוליה חדשה, ורק הערך שלה השתנה.`,h:['',`כמה חוליות חדשות נוצרו? לאיזו מהן מפנה ${o('copy')}?`]}},
{id:'s8e2',s:'predict',t:`איך תיראה השרשרת שמתחילה ב־${o('first')} בסיום שורות הקוד?`,code:`${N} first = ${nw(1)};\n${N} last = first;\nlast.setNext(${nw(2)});\nlast.setNext(${nw(3)});`,op:[o('1 → 2 → 3'),o('1 → 2'),o('1 → 3')],a:2,w:`${o('last')} לא התקדם, ולכן החוליה של 3 תפסה את המקום של 2.`,
 x:{id:'s8x2',t:'הוספנו שורה אחת. איך השרשרת תיראה עכשיו?',code:`${N} first = ${nw(1)};\n${N} last = first;\nlast.setNext(${nw(2)});\n${LX}\nlast.setNext(${nw(3)});`,op:[o('1 → 2 → 3'),o('1 → 3')],a:0,w:`${o('last')} התקדם לחוליה של 2, ולכן 3 חוברה אחריה.`,h:['',`על איזו חוליה נמצא ${o('last')} כשמחברים את 3?`]}},
{id:'s8e3',s:'lab',t:`נתונה השרשרת ${o('6 → 1 → 9 → 2')}. עוברים עליה מההתחלה לסוף, ומעתיקים לשרשרת חדשה רק את הערכים שקטנים מ־5. איך תיראה השרשרת החדשה?`,op:[o('6 → 9'),o('1 → 9 → 2'),o('1 → 2')],a:2,w:'עוברים על כל המקור, ומעתיקים רק ערכים שמקיימים את התנאי.',
 x:{id:'s8x3',t:`העתקנו מהשרשרת ${o('6 → 1 → 9 → 2')} לשרשרת חדשה רק את הערכים שקטנים מ־5. מה קרה לשרשרת המקורית?`,op:['היא לא השתנתה',`נשארו בה רק ${o('6 → 9')}`],a:0,w:'רק קראנו ממנה ערכים. את השרשרת החדשה בנינו מחוליות חדשות.',h:['',`האם שינינו חוליה כלשהי במקור?`]}}];

ST[8]={title:'שרשרת חדשה',sub:'איך בונים שרשרת חדשה מתוך שרשרת קיימת, בלי לשנות את המקור.',
sheet:`<div class="row"><h2 id="sheet-h">דף עזר: שרשרת חדשה</h2><button data-x>סגירה</button></div><table><tr><th>בקוד</th><th>מה קורה</th></tr>${[['copy = list;','לא נוצר עותק. שתי הפניות לאותה שרשרת'],[F1,'יוצרים את החוליה הראשונה בשרשרת החדשה'],[LF,'בהתחלה הראשונה היא גם האחרונה'],[LS,'מחברים חוליה חדשה אחרי האחרונה'],[LX,'last מתקדם לחוליה שהוספנו'],['return first;','מחזירים הפניה לתחילת השרשרת החדשה']].map(([a,b])=>`<tr><td>${o(a)}</td><td>${b}</td></tr>`).join('')}</table>`,
steps:[
{k:'riddle',n:'חידה',h:'החידה: מתי זה באמת עותק?',need:['s8r'],
html:guide('noa-think',`<p>אני רוצה עותק של השרשרת ${o('4 → 7')}, כדי לשנות אותו בלי לשנות את המקור. איזו שורה יוצרת עותק כזה?</p>`)+lab('',`<div id="r-g"></div><p class="cap" style="margin-top:12px">בחרו שורה. אחריה נשנה את שני הערכים של ${o('copy')} ל־0, ונראה מה קרה ל־${o('list')}.</p><div class="row cmd" id="r-b">${[`${N} copy = list;`,`${N} copy =\n  new Node<Integer>(\n    list.getValue(),\n    list.getNext());`,`${N} copy =\n  new Node<Integer>(\n    list.getValue(),\n    new Node<Integer>(\n      list.getNext()\n        .getValue()));`].map((x,i)=>`<button data-i="${i}" style="white-space:pre;text-align:left">${esc(x)}</button>`).join('')}</div><div class="msg" id="r-m" aria-live="polite"></div>`),
init(){const g=(a,v)=>{$('#r-g').innerHTML=mem(a,v,{tall:1})};g(links(4,7),{list:0});
 const G=[[links(0,0),{list:0,copy:0}],[[{v:0,nx:2},{v:4,nx:2},{v:0,nx:null}],{copy:0,list:1}],[[{v:4,nx:1},{v:7,nx:null},{v:0,nx:3},{v:0,nx:null}],{list:0,copy:2}]];
 $('#r-b').onclick=e=>{const i=e.target.closest('button')?.dataset.i;if(i==null)return;const ok=i==2;g(...G[i]);say($('#r-m'),[`לא נוצרה אף חוליה חדשה. ${o('copy')} ו־${o('list')} מפנים לאותה שרשרת, ולכן גם המקור השתנה.`,`כמעט. החוליה הראשונה חדשה, אבל היא מפנה לחוליה השנייה של המקור. לכן 7 השתנה גם ב־${o('list')}.`,`הצלחתם! לכל חוליה במקור נוצרה חוליה חדשה, והמקור נשאר ${o('4 → 7')}. אבל מה עושים כשיש בשרשרת 100 חוליות?`][i],ok?'ok':'no');if(ok)flag('s8r')}}},

{k:'watch',n:'רואים',h:'רואים: מעתיקים בלולאה',need:['s8w'],
html:guide('bit-left',`<p>ביחידה "פעולות על שרשרת חוליות" בניתם שרשרת בלולאה, עם ${o('first')} ו־${o('last')}. כאן הערכים מגיעים משרשרת קיימת: ${o('pos')} עובר על המקור, ו־${o('last')} נמצא תמיד על החוליה האחרונה בשרשרת החדשה.</p>`)+lab('','<div id="w-t"></div>'),
init(){const A=links(4,7),g=(pos,b,first,last)=>()=>two(A,pos===undefined?{list:0}:{list:0,pos},b,{first,last},2),B1=links(4),B2=links(4,7);
 trace($('#w-t'),{id:'s8w',code:`${N} first = null;\n${N} last = null;\n${IP}\nwhile (pos != null)\n{\n    if (first == null)\n    {\n        ${F1}\n        ${LF}\n    }\n    else\n    {\n        ${LS}\n        ${LX}\n    }\n    ${PX}\n}`,steps:[
 {l:1,g:g(undefined,[],null,null),m:`השרשרת החדשה עוד ריקה, ולכן ${o('first')} ו־${o('last')} הם ${o('null')}.`},
 {l:2,g:g(0,[],null,null),m:`${o('pos')} מתחיל בחוליה הראשונה של המקור.`},
 {l:5,g:g(0,[],null,null),m:`${o('first')} הוא ${o('null')}, כלומר זו החוליה הראשונה שניצור.`},
 {l:7,g:g(0,B1,0,null),m:`נוצרת חוליה חדשה עם הערך של ${o('pos')}, ו־${o('first')} מפנה אליה.`},
 {l:8,g:g(0,B1,0,0),m:`בשרשרת של חוליה אחת, הראשונה היא גם האחרונה.`},
 {l:15,g:g(1,B1,0,0),m:`${o('pos')} מתקדם במקור. השרשרת החדשה לא משתנה.`},
 {l:5,g:g(1,B1,0,0),m:`הפעם ${o('first')} אינו ${o('null')}, ולכן עוברים ל־${o('else')}.`},
 {l:12,g:g(1,B2,0,0),m:`נוצרת חוליה של 7, ומחברים אותה אחרי ${o('last')}.`},
 {l:13,g:g(1,B2,0,1),m:`${o('last')} מתקדם אל החוליה החדשה, כדי שהבאה תתחבר אחריה.`},
 {l:15,g:g(null,B2,0,1),m:`${o('pos')} הגיע ל־${o('null')}. עברנו על כל המקור.`},
 {l:3,g:g(null,B2,0,1),m:`הלולאה נעצרת. יש שתי שרשראות נפרדות, ו־${o('first')} מפנה לתחילת החדשה.`}]})}},

{k:'predict',n:'מנבאים',h:'מנבאים: איזו שרשרת נבנתה?',need:['s8p1','s8p2','s8p3','s8p4'],
html:guide('bit-think',`<p>ציירו את החוליות על דף, ואחרי כל שורה סמנו איפה ${o('first')} ואיפה ${o('last')}.</p>`)+lab('','<div id="p-q"></div>'),
init(){const S3=`${N} first = ${nw(4)};\n${N} last = first;\nlast.setNext(${nw(7)});\n`;quiz($('#p-q'),[
 {id:'s8p1',t:`איך תיראה השרשרת שמתחילה ב־${o('first')} בסיום שורות הקוד?`,code:`${S3}${LX}\nlast.setNext(${nw(9)});`,op:[o('4 → 7 → 9'),o('4 → 9'),o('7 → 9')],a:0,w:`${o('last')} התקדם לחוליה של 7, ולכן 9 חוברה אחריה.`,h:['',`לפני השורה האחרונה ${o('last')} התקדם. על איזו חוליה הוא נמצא?`,`${o('first')} עדיין מפנה לחוליה של 4.`]},
 {id:'s8p2',t:`הורדנו שורה אחת. איך תיראה השרשרת שמתחילה ב־${o('first')} עכשיו?`,code:`${S3}last.setNext(${nw(9)});`,op:[o('4 → 7 → 9'),o('4 → 9'),o('4 → 7')],a:1,w:`${o('last')} נשאר על 4. השורה האחרונה שינתה שוב את ${o('next')} שלו, והחוליה של 7 אבדה.`,h:[`איפה נמצא ${o('last')} כשמבצעים את השורה האחרונה?`,'',`השורה האחרונה שינתה את ${o('next')} של ${o('last')}. לאן הוא מפנה עכשיו?`]},
 {id:'s8p3',t:`פעולה בנתה את השרשרת ${o('4 → 7 → 9')}, ו־${o('last')} נמצא על החוליה האחרונה. איזו שרשרת תתקבל בתוכנית הראשית, אם השורה האחרונה בפעולה היא ${o('return last;')} ?`,op:[o('4 → 7 → 9'),o('9'),o('4')],a:1,w:`הוחזרה הפניה לחוליה האחרונה, ואחריה אין חוליות. צריך להחזיר את ${o('first')}.`,h:[`מ־${o('last')} אפשר להתקדם רק קדימה.`,'',`איזו הפניה נמצאת על החוליה של 4?`]},
 {id:'s8p4',t:`נתונה השרשרת ${o('3 → 8 → 5')}. עוברים עליה מההתחלה לסוף, ומעתיקים לשרשרת חדשה רק את הערכים שגדולים מ־4. איזה ערך יהיה בחוליה הראשונה של השרשרת החדשה?`,op:[o('3'),o('8'),o('5')],a:1,w:`3 לא גדול מ־4, ולכן הוא לא מועתק. 8 הוא הערך הראשון שמועתק, והשרשרת החדשה תהיה ${o('8 → 5')}.`,h:['3 לא גדול מ־4. האם מעתיקים אותו?','','5 אכן מועתק, אבל האם הועתק ערך לפניו?']}])}},

{k:'lab',n:'מתנסים',h:'מתנסים: בונים שרשרת חדשה',need:['s8l0','s8l1','s8l2'],
html:guide('noa-left',`<p>עכשיו אתם הלולאה. עברו עם ${o('pos')} על כל המקור עד ${o('null')}, והוסיפו לשרשרת החדשה רק את מה שצריך.</p>`)
+lab('',`<ul class="goal" id="l-goal"></ul><div id="l-g"></div><p class="cap" style="margin-top:14px">לחצו על פקודה כדי לבצע אותה</p><div class="row cmd" id="l-c"></div><div class="msg" id="l-m" aria-live="polite"></div><div class="row"><button id="l-u">ביטול הפקודה האחרונה</button><button id="l-r">התחלת המשימה מחדש</button><button class="main" id="l-n" hidden>למשימה הבאה</button></div>`),
init(){const P=[{t:'העתיקו את כל השרשרת',v:[5,2],f:()=>true,h:`השרשרת החדשה ריקה. איזו פקודה יוצרת את החוליה הראשונה שלה?`},{t:'העתיקו רק ערכים שגדולים מ־4',v:[3,8,6],f:x=>x>4,h:`האם הערך של ${o('pos')} צריך להיכנס לשרשרת החדשה?`},{t:'העתיקו רק ערכים זוגיים',v:[2,7,4],f:x=>x%2==0,h:`זכרו: אחרי כל חוליה שמוסיפים, ${o('last')} צריך להיות עליה.`}];
 let k=[0,1,2].find(i=>!S.f['s8l'+i])??0,M,H,ok;
 const chain=()=>{const r=[],s=new Set();let i=M.first;while(i!=null&&!s.has(i)){s.add(i);r.push(i);i=M.d[i].nx}return r};
 const src=()=>P[k].v[M.pos];
 const NUL=x=>[`${o(x)} הוא ${o('null')}, ולכן אי אפשר להפעיל עליו פעולה. ב־Java תתקבל השגיאה ${NPE}.`,'no',1];
 const mk=()=>{M.d.push({v:src(),nx:null});return M.d.length-1};
 const C=[[LX,()=>{if(M.last==null)return NUL('last');M.last=M.d[M.last].nx;return[M.last==null?`אחרי ${o('last')} אין חוליה, ולכן הוא עכשיו ${o('null')}.`:`${o('last')} מפנה עכשיו אל החוליה של ${M.d[M.last].v}.`,M.last==null?'no':'']}],
  [F1,()=>{if(M.pos==null)return NUL('pos');M.first=mk();return[`נוצרה חוליה של ${src()}, ו־${o('first')} מפנה אליה.`]}],
  [PX,()=>{if(M.pos==null)return NUL('pos');M.pos=M.pos+1<P[k].v.length?M.pos+1:null;return[M.pos==null?`${o('pos')} הוא עכשיו ${o('null')}.`:`${o('pos')} מפנה עכשיו אל החוליה של ${src()}.`]}],
  [LS,()=>{if(M.last==null)return NUL('last');if(M.pos==null)return NUL('pos');const j=mk();M.d[M.last].nx=j;return[`נוצרה חוליה של ${src()}, והיא חוברה אחרי החוליה של ${M.d[M.last].v}.`]}],
  [LF,()=>{M.last=M.first;return[M.first==null?`${o('first')} הוא ${o('null')}, ולכן גם ${o('last')}.`:`${o('last')} מפנה עכשיו אל החוליה של ${M.d[M.first].v}.`]}]];
 const draw=()=>{$('#l-goal').innerHTML=P.map((g,i)=>`<li class="${S.f['s8l'+i]||i==k&&ok?'ok':i==k?'now':''}">משימה ${i+1}: ${g.t}</li>`).join('');$('#l-g').innerHTML=two(links(...P[k].v),{list:0,pos:M.pos},M.d,{first:M.first,last:M.last});$('#l-c').innerHTML=C.map((c,i)=>`<button data-c="${i}" ${ok?'disabled':''}>${esc(c[0])}</button>`).join('');$('#l-u').disabled=!H.length||ok;$('#l-n').hidden=!ok||k==2};
 const start=()=>{M={d:[],first:null,last:null,pos:0};H=[];ok=false;draw();say($('#l-m'),P[k].h)};start();
 $('#l-c').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;const i=b.dataset.c,sn=JSON.stringify(M);let[m,cl='',no]=C[i][1]();if(!no)H.push(sn);
  const p=P[k],c=chain(),got=c.map(j=>M.d[j].v),want=p.v.filter(p.f),out=M.d.map((_,j)=>j).filter(j=>!c.includes(j)),n=M.pos==null?p.v.length:M.pos,due=p.v.slice(0,n).filter(p.f),upto=p.v.slice(0,n+1).filter(p.f);
  ok=!no&&!out.length&&M.pos==null&&got.join()==want.join();
  if(ok){flag('s8l'+k);cl='ok';m+=[' המשימה הושלמה! יש לכם עותק מלא, והמקור לא השתנה.',' המשימה הושלמה! 3 לא נכנס, ולכן 8 היא הראשונה בשרשרת החדשה.',' השלמתם את כל המשימות! כך בדיוק עובדת לולאה שמסננת ערכים.'][k]}
  else if(no)m+=' חשבו איזו פקודה חסרה לפני כן.';
  else if(out.length){cl='no';m+=out.includes(M.last)?` אבל ${o('last')} נשאר על חוליה שלא נמצאת בשרשרת של ${o('first')}. בטלו את הפקודה.`:' אבל החוליה שמסומנת במילה "אבדה" יצאה מהשרשרת החדשה. בטלו את הפקודה.'}
  else if(got.length>upto.length||got.some((x,j)=>x!=upto[j])){cl='no';m+=p.f(M.d.at(-1).v)?' אבל הערך הזה כבר הועתק. בטלו את הפקודה.':' אבל הערך הזה לא צריך להיכנס לשרשרת החדשה. בטלו את הפקודה.'}
  else if(got.length<due.length){cl='no';m+=` אבל ${due[got.length]} עוד לא הועתק. בטלו את הפקודה.`}
  draw();say($('#l-m'),m,cl);(ok&&k<2?$('#l-n'):$(`#l-c [data-c="${i}"]`)).focus({preventScroll:true})};
 $('#l-u').onclick=()=>{M=JSON.parse(H.pop());draw();say($('#l-m'),'הפקודה האחרונה בוטלה.')};$('#l-r').onclick=start;$('#l-n').onclick=()=>{k++;start()}}},

{k:'code',n:'קוד',h:'עוברים לקוד',need:['s8c1','s8c2','s8c3'],
html:codeGuide(4,'לבנות שרשרת חדשה בלולאה, להעתיק שרשרת קיימת, ולבחור אילו ערכים ייכנסו לשרשרת החדשה.')
+lab('שאלה 1: סדרו את השורות',`<p>הפעולה ${o('build')} מחזירה שרשרת חדשה של המספרים מ־1 עד ${o('n')}. הניחו ש־${o('n')} גדול מ־0. ההתחלה והסוף כבר כתובים. שורה אחת מיותרת. כל שורה שתבחרו אחרי שורת הלולאה תיכנס לתוכה.</p><div id="c-o"></div>`)
+lab('שאלה 2: השלימו את החסר',`<p>הפעולה ${o('bigger')} מחזירה שרשרת חדשה, רק עם הערכים שגדולים מ־${o('x')}, באותו סדר. השרשרת המקורית לא משתנה.</p><div id="c-f"></div>`)
+lab('שאלה 3: חוליה זמנית בהתחלה',`<p>אפשר לוותר על ה־${o('if')} שבודק אם זו החוליה הראשונה. מתחילים מחוליה זמנית, שהערך שלה לא חשוב. כך תמיד יש חוליה שאפשר לחבר אליה.</p>${pre(`${N} first = ${nw(0)};\n${N} last = first;\n${IP}\nwhile (pos != null)\n{\n    ${LS}\n    ${LX}\n    ${PX}\n}`)}<div id="c-q" style="margin-top:14px"></div>`)
+lab('שאלה 4: כתבו פעולה שלמה',`<p>כתבו פעולה ${o('copy')} שמקבלת הפניה לחוליה הראשונה בשרשרת של מספרים שלמים, ומחזירה הפניה לעותק שלה. כל החוליות בעותק צריכות להיות חדשות. חשבו גם על שרשרת ריקה. אפשר לבחור באחת משתי הדרכים.</p><textarea id="c-t" aria-label="הפעולה שלכם" spellcheck="false"></textarea><details><summary>השוואה לפתרון</summary>${pre(`public static ${N}\n    copy(${N} list)\n{\n    ${N} first = ${nw(0)};\n    ${N} last = first;\n    ${IP}\n    while (pos != null)\n    {\n        ${LS}\n        ${LX}\n        ${PX}\n    }\n    return first.getNext();\n}`)}<p style="margin-top:14px">האתר לא מריץ את הקוד, אז הריצו גם בסביבת הפיתוח. בדקו את עצמכם:</p><ul class="tick"><li>שינוי של ערך בעותק לא משנה את המקור?</li><li>בשרשרת ריקה מוחזר ${o('null')}?</li><li>אם השתמשתם בחוליה זמנית, היא לא נמצאת בשרשרת שהוחזרה?</li></ul></details>`),
init(){order($('#c-o'),{id:'s8c1',loop:0,top:`public static ${N}\n    build(int n)\n{\n${N} first = ${nw(1)};\n${N} last = first;`,end:'return first;\n}',pool:['for (int i = 2; i <= n; i++)',LX,LF,`last.setNext(${nw('i')});`],ok:[0,3,1],yes:`נכון! בכל סיבוב מחברים חוליה אחרי ${o('last')}, ואז ${o('last')} מתקדם אליה.`,
 why:C=>C.includes(2)?`אחת השורות מחזירה את ${o('last')} להתחלה. לאן תתחבר החוליה הבאה?`:C.length<3?`חסרות שורות. מה צריך לקרות ל־${o('last')} אחרי שמוסיפים חוליה?`:C[0]!=0?'ההוספה וההתקדמות צריכות להיות בתוך הלולאה. איזו שורה באה ראשונה?':`${o('last')} יכול להתקדם רק אחרי שחיברנו אליו חוליה.`});
 fill($('#c-f'),{id:'s8c2',code:`public static ${N}
    bigger(
        ${N} list, int x)
{
    ${N} first = null;
    ${N} last = null;
    ${IP}
    while (pos != null)
    {
        if (pos.getValue() [[0]] x)
        {
            if (first == null)
            {
                first = new Node<Integer>(
                    pos.getValue());
                last = [[1]];
            }
            else
            {
                last.setNext(
                    new Node<Integer>(
                        pos.getValue()));
                last = [[2]];
            }
        }
        ${PX}
    }
    return [[3]];
}`,opts:[['<','>'],['pos','null','first'],['first','last.getNext()','pos'],['last','pos','first']],ans:['>','first','last.getNext()','first'],yes:`נכון! שימו לב ש־${o('pos')} מתקדם מחוץ ל־${o('if')}, כי צריך להתקדם גם כשהערך לא נכנס לשרשרת החדשה.`,
 hint:[`מעתיקים רק ערכים שגדולים מ־${o('x')}.`,'יש בשרשרת החדשה חוליה אחת. מי האחרונה?',`חיברנו חוליה אחרי ${o('last')}. איך מגיעים אליה?`,`הפעולה מחזירה הפניה לתחילת השרשרת החדשה.`]});
 quiz($('#c-q'),[{id:'s8c3',t:'איזו שורה צריכה לבוא בסוף, כדי שהחוליה הזמנית לא תהיה בשרשרת שמחזירים?',op:[o('return first;'),o('return first.getNext();'),o('return last;')],a:1,w:`החוליה הזמנית היא הראשונה, והשרשרת האמיתית מתחילה אחריה. אם המקור ריק, ${o('first.getNext()')} הוא ${o('null')}, וזו בדיוק שרשרת ריקה.`,h:[`לאיזו חוליה מפנה ${o('first')}? האם היא חלק מהעותק?`,'',`${o('last')} נמצא על החוליה האחרונה.`]}]);
 const t=$('#c-t');t.value=S.text.s8||'';t.oninput=()=>{S.text.s8=t.value;save()}}},

{k:'bug',n:'באג',h:'צדים את הבאג',need:['s8b1','s8b2','s8b3'],
html:guide('noa-right',`<p>בכל קוד יש שורה שגורמת לתקלה. לחצו עליה.</p>`)+'<div id="b-l"></div>',
init(){bugs($('#b-l'),[{id:'s8b1',t:`רצינו להעתיק את השרשרת ${o('4 → 7 → 9')}, אבל בעותק שמתחיל ב־${o('first')} יש רק ${o('4 → 9')}`,code:`${N} first = ${nw('list.getValue()')};\n${N} last = first;\n${N} pos = list.getNext();\nwhile (pos != null)\n{\n    ${LS}\n    ${LF}\n    ${PX}\n}`,bad:6,w:`${o('last')} חוזר בכל פעם לחוליה הראשונה, ולכן כל חוליה חדשה תופסת את המקום של הקודמת. התיקון: ${o(LX)}`,h:`השורה הזאת בסדר. איפה נמצא ${o('last')} כשמחברים את 9?`},
 {id:'s8b2',t:`רצינו להעתיק מהשרשרת ${o('6 → 1 → 8')} רק ערכים שגדולים מ־4, אבל התוכנית לא נעצרת`,code:`${N} first = ${nw(0)};\n${N} last = first;\n${IP}\nwhile (pos != null)\n{\n    if (pos.getValue() > 4)\n    {\n        ${LS}\n        ${LX}\n        ${PX}\n    }\n}`,bad:9,w:`${o('pos')} מתקדם רק כשהתנאי מתקיים. כשהוא מגיע ל־1 הוא נשאר שם לתמיד. התיקון: להוציא את השורה מתוך ה־${o('if')}, כך שתתבצע בכל סיבוב.`,h:`השורה הזאת בסדר. מה קורה ל־${o('pos')} כשהוא נמצא על 1?`},
 {id:'s8b3',t:`פעולה מעתיקה שרשרת עם חוליה זמנית. עבור ${o('5 → 2')} היא החזירה ${o('0 → 5 → 2')}`,code:`${N} first = ${nw(0)};\n${N} last = first;\n${IP}\nwhile (pos != null)\n{\n    ${LS}\n    ${LX}\n    ${PX}\n}\nreturn first;`,bad:9,w:`${o('first')} מפנה לחוליה הזמנית, ולכן גם היא הוחזרה. התיקון: ${o('return first.getNext();')}`,h:'השורה הזאת בסדר. החוליה הזמנית נחוצה בזמן הבנייה. מתי צריך לדלג עליה?'}])}},

exitStep({st:8,Q:EXIT,yes:'אתם יודעים לבנות שרשרת חדשה, להעתיק ולסנן, בלי לשנות את המקור. בתחנה הבאה, "שתי שרשראות", נעבוד עם שתי שרשראות בבת אחת!',no:'כדאי לתרגל עוד קצת. אחרי כל חוליה חדשה שאלו: האם last כבר נמצא עליה?',
after:`<div class="lab" id="game"><h3>משחק לסיום התחנה</h3><iframe title="משחק לסיום התחנה" style="max-width:100%" src="https://wordwall.net/he/embed/da468d329e394e70b3cbc940b82b99c4?themeId=65&amp;templateId=5&amp;fontStackId=0" width="500" height="380" frameborder="0" allowfullscreen></iframe><p><a href="https://wordwall.net/he/embed/da468d329e394e70b3cbc940b82b99c4?themeId=65&amp;templateId=5&amp;fontStackId=0" target="_blank" rel="noopener">המשחק לא נפתח כאן? פתחו אותו בעמוד חדש</a></p></div>`})
]};
}
