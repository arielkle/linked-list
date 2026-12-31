/* תחנה 7: מוחקים חוליה. הטעויות שמטפלים בהן: עצירה על החוליה הלא נכונה, ניתוק לפני חיבור, וערך שלא נמצא */
{
const N='Node<Integer>',nw=(...a)=>`new Node<Integer>(${a.join(', ')})`,IP=`${N} pos = list;`,IT=`${N} temp = list.getNext();`,PX='pos = pos.getNext();',TX='temp = temp.getNext();',L1='pos.setNext(temp.getNext());',L2='temp.setNext(null);',LX='list = list.getNext();',NPE=o('NullPointerException');
const links=(...v)=>v.map((x,i)=>({v:x,nx:i<v.length-1?i+1:null}));
const EXIT=[
{id:'s7e1',s:'watch',t:`מוחקים את 9 מהשרשרת ${o('3 → 6 → 9 → 2')}. איפה צריכים לעצור ${o('pos')} ו־${o('temp')}?`,op:[`${o('pos')} על 9, ${o('temp')} על 2`,`${o('pos')} על 6, ${o('temp')} על 9`,`${o('pos')} על 3, ${o('temp')} על 9`],a:1,w:`${o('temp')} עוצר על החוליה שמוחקים, ו־${o('pos')} על זו שלפניה, כי את ההפניה שלה משנים.`,
 x:{id:'s7x1',t:`ועכשיו מוחקים את 2 מהשרשרת ${o('3 → 6 → 9 → 2')}. איפה עוצרים?`,op:[`${o('pos')} על 9, ${o('temp')} על 2`,`${o('pos')} על 2, ${o('temp')} הוא ${o('null')}`],a:0,w:'גם בסוף השרשרת משנים את החוליה שלפני החוליה שמוחקים.',h:['',`איזו חוליה צריכה להשתנות כדי ש־2 תצא מהשרשרת?`]}},
{id:'s7e2',s:'predict',t:`השרשרת היא ${o('5 → 1 → 7')}. איך היא תיראה בסיום שורות הקוד?`,code:`${N} pos = list;\n${IT}\n${L2}\n${L1}`,op:[o('5 → 7'),o('5 → 1'),o('5')],a:2,w:`${o('temp')} נותק לפני הזמן. לכן ${o('temp.getNext()')} כבר מחזירה ${o('null')}, והחוליה של 7 אבדה.`,
 x:{id:'s7x2',t:`ועכשיו, שוב מהשרשרת ${o('5 → 1 → 7')}: איך היא תיראה בסיום?`,code:`${N} pos = list;\n${IT}\n${L1}\n${L2}`,op:[o('5 → 7'),o('5')],a:0,w:'הפעם קודם חיברנו את 5 אל 7, ורק אז ניתקנו את 1.',h:['',`לאן ${o('temp')} עוד מפנה כשמבצעים את ${o(L1)}`]}},
{id:'s7e3',s:'lab',t:'איזו שורה מוחקת את החוליה הראשונה, ומשאירה את כל השאר?',op:[o('list.setNext(null);'),o(LX),o('list = null;')],a:1,w:`${o('list')} עובר לחוליה השנייה, והיא הופכת לראשונה.`,
 x:{id:'s7x3',t:`השרשרת היא ${o('4 → 6 → 2')}. איך היא תיראה אחרי ${o(LX)} ?`,op:[o('6 → 2'),o('4 → 2')],a:0,w:'החוליה של 4 כבר לא בשרשרת, והחוליה של 6 היא הראשונה.',h:['',`${o('list')} מפנה עכשיו לחוליה השנייה. איזה ערך יש בה?`]}}];

ST[7]={title:'מוחקים חוליה',sub:'איך מוציאים חוליה מהשרשרת, ושומרים על כל השאר.',
sheet:`<div class="row"><h2 id="sheet-h">דף עזר: מחיקת חוליה</h2><button data-x>סגירה</button></div><table><tr><th>בקוד</th><th>מה קורה</th></tr>${[['while (temp != null && temp.getValue() != x)','מתקדמים עד החוליה שמוחקים. אם הערך לא נמצא, temp הוא null'],['if (temp != null)','מוחקים רק אם הערך נמצא'],[L1,'קודם: החוליה שלפני מתחברת לחוליה שאחרי'],[L2,'ואז: מנתקים את החוליה שמחקנו'],[LX,'מחיקת החוליה הראשונה. list משתנה, ולכן הפעולה מחזירה אותו']].map(([a,b])=>`<tr><td>${o(a)}</td><td>${b}</td></tr>`).join('')}</table>`,
steps:[
{k:'riddle',n:'חידה',h:'החידה: איך מוציאים את האמצעית?',need:['s7r'],
html:guide('noa-think',`<p>השרשרת היא ${o('5 → 8 → 3')}, ואני רוצה למחוק את 8. ${o('pos')} נמצא על החוליה שלפניה, ו־${o('temp')} עליה. איזו שורה תוציא את 8 מהשרשרת, ותשאיר בה את 3?</p>`)+lab('',`<div id="r-g"></div><p class="cap" style="margin-top:12px">נסו כל שורה. לפני כל ניסיון השרשרת חוזרת למצב ההתחלתי.</p><div class="row cmd" id="r-b">${['pos.setNext(null);',L2,L1].map((x,i)=>`<button data-i="${i}">${x}</button>`).join('')}</div><div class="msg" id="r-m" aria-live="polite"></div>`),
init(){const d=(a,b)=>{$('#r-g').innerHTML=mem([{v:5,nx:a},{v:8,nx:b},{v:3,nx:null}],{list:0,pos:0,temp:1},{fade:1,tall:1})};d(1,2);
 $('#r-b').onclick=e=>{const i=e.target.closest('button')?.dataset.i;if(i==null)return;const ok=i==2;d(...[[null,2],[1,null],[2,2]][i]);say($('#r-m'),[`8 יצאה מהשרשרת, אבל גם 3 יצאה איתה. השרשרת שמתחילה ב־${o('list')} היא עכשיו רק 5.`,`8 עדיין בשרשרת, ודווקא 3 אבדה. ניתקנו את החוליה מההמשך שלה, לפני שמישהו אחר הפנה אליו.`,`הצלחתם! 5 מפנה עכשיו ישר אל 3, והשרשרת היא ${o('5 → 3')}. ${o('temp')} עדיין מפנה אל 8, אבל היא כבר לא חלק מהשרשרת.`][i],ok?'ok':'no');if(ok)flag('s7r')}}},

{k:'watch',n:'רואים',h:'רואים: מחפשים, מחברים ומנתקים',need:['s7w'],
html:guide('bit-left',`<p>מוחקים את 5. שתי הפניות מתקדמות יחד: ${o('temp')} מחפש את החוליה שמוחקים, ו־${o('pos')} תמיד נמצא חוליה אחת לפניו. למה צריך את שתיהן? כי מוחקים את החוליה של ${o('temp')}, אבל משנים את ההפניה של ${o('pos')}.</p>`)+lab('','<div id="w-t"></div>'),
init(){const g=(b,n,v)=>()=>mem([{v:3,nx:1},{v:7,nx:b},{v:5,nx:n},{v:9,nx:null}],{list:0,...v},{tall:1,vals:{x:5}});
 trace($('#w-t'),{id:'s7w',code:`int x = 5;\n${IP}\n${IT}\nwhile (temp != null && temp.getValue() != x)\n{\n    ${PX}\n    ${TX}\n}\nif (temp != null)\n{\n    ${L1}\n    ${L2}\n}`,steps:[
 {l:1,g:g(2,3,{pos:0}),m:`השרשרת היא ${o('3 → 7 → 5 → 9')}, ו־${o('pos')} מתחיל בחוליה הראשונה.`},
 {l:2,g:g(2,3,{pos:0,temp:1}),m:`${o('temp')} מתחיל בחוליה השנייה, אחת אחרי ${o('pos')}.`},
 {l:3,g:g(2,3,{pos:0,temp:1}),m:`${o('temp')} אינו ${o('null')}, והערך שלו, 7, שונה מ־5. נכנסים ללולאה.`},
 {l:5,g:g(2,3,{pos:1,temp:1}),m:`${o('pos')} מתקדם לחוליה של 7.`},
 {l:6,g:g(2,3,{pos:1,temp:2}),m:`גם ${o('temp')} מתקדם, ושוב הוא חוליה אחת אחרי ${o('pos')}.`},
 {l:3,g:g(2,3,{pos:1,temp:2}),m:'הערך הוא 5. מצאנו את החוליה, ויוצאים מהלולאה.'},
 {l:8,g:g(2,3,{pos:1,temp:2}),m:`${o('temp')} אינו ${o('null')}, כלומר הערך נמצא ואפשר למחוק. אם הערך לא היה בשרשרת, ${o('temp')} היה מגיע ל־${o('null')}, ולא היינו מוחקים דבר.`},
 {l:10,g:g(3,3,{pos:1,temp:2}),m:`7 מפנה עכשיו ישר אל 9. החוליה של 5 כבר לא בשרשרת, אבל היא עוד מפנה אל 9.`},
 {l:11,g:g(3,null,{pos:1,temp:2}),m:`מנתקים את החוליה של 5. השרשרת היא ${o('3 → 7 → 9')}.`}]})}},

{k:'predict',n:'מנבאים',h:'מנבאים: מה יישאר בשרשרת?',need:['s7p1','s7p2','s7p3','s7p4'],
html:guide('bit-think',`<p>ציירו את השרשרת על דף, ובצעו שורה אחר שורה. בסוף עברו על השרשרת מ־${o('list')}, וכתבו רק את החוליות שהגעתם אליהן.</p>`)+lab('','<div id="p-q"></div>'),
init(){const G=mem(links(2,6,8,1),{list:0});quiz($('#p-q'),[
 {id:'s7p1',t:'איך תיראה השרשרת בסיום שורות הקוד?',code:`${IT}\nlist.setNext(temp.getNext());\n${L2}`,g:G,op:[o('2 → 8 → 1'),o('6 → 8 → 1'),o('2')],a:0,w:'2 מפנה ישר אל 8, ואז החוליה של 6 מתנתקת. שאר השרשרת לא השתנתה.',h:['',`${o('list')} לא השתנה, ולכן 2 נשארת ראשונה.`,`כשמבצעים את השורה השנייה, ${o('temp')} עוד מפנה אל 8.`]},
 {id:'s7p2',t:'ועכשיו? שימו לב לסדר השורות',code:`${IT}\n${L2}\nlist.setNext(temp.getNext());`,g:G,op:[o('2 → 8 → 1'),o('2'),o('2 → 6')],a:1,w:`אחרי השורה השנייה ${o('temp.getNext()')} מחזירה ${o('null')}. לכן 2 מפנה אל ${o('null')}, והחוליות של 8 ושל 1 אבדו.`,h:[`מה מחזירה ${o('temp.getNext()')} אחרי השורה השנייה?`,'',`השורה השלישית משנה את ${o('next')} של 2.`]},
 {id:'s7p3',t:`השרשרת היא ${o('4 → 7')}, ו־9 לא נמצא בה. מה יהיה הערך של ${o('temp')} אחרי הלולאה?`,code:`${IP}\n${IT}\nwhile (temp != null && temp.getValue() != 9)\n{\n    ${PX}\n    ${TX}\n}`,op:['הפניה לחוליה של 7',o('null'),'תהיה שגיאה בלולאה'],a:1,w:`${o('temp')} עבר את סוף השרשרת. לכן לפני שמוחקים בודקים ש־${o('temp')} אינו ${o('null')}.`,h:['7 שונה מ־9. האם הלולאה נעצרת שם?','',`כש־${o('temp')} הוא ${o('null')}, החלק הראשון של התנאי לא מתקיים. האם Java בודקת גם את השני?`]},
 {id:'s7p4',t:`הפעולה ${o('removeFirst')} נועדה למחוק את החוליה הראשונה. איזו שורה בתוכנית הראשית באמת מוחקת אותה מהשרשרת של ${o('list')}?`,code:`public static ${N}\n    removeFirst(${N} list)\n{\n    ${LX}\n    return list;\n}`,op:[o('removeFirst(list);'),o('list = removeFirst(list);'),o('list.setNext(removeFirst(list));')],a:1,w:`הפעולה שינתה רק עותק של ההפניה, והחזירה הפניה לחוליה השנייה. צריך לשמור אותה ב־${o('list')} של התוכנית הראשית.`,h:[`הפעולה מחזירה הפניה, אבל כאן אף אחד לא שומר אותה.`,'',`השורה הזאת מחברת את הראשונה אל השנייה, והן כבר היו מחוברות.`]}])}},

{k:'lab',n:'מתנסים',h:'מתנסים: מוחקים מכל מקום',need:['s7l0','s7l1','s7l2'],
html:guide('noa-left',`<p>מוחקים מהאמצע, מהסוף ומההתחלה. לפני כל מחיקה שאלו: האם ${o('temp')} על החוליה שמוחקים, ו־${o('pos')} על זו שלפניה? ומה עושים כשאין חוליה לפניה?</p>`)
+lab('',`<ul class="goal" id="l-goal"></ul><div id="l-g"></div><p class="cap" style="margin-top:14px">לחצו על פקודה כדי לבצע אותה</p><div class="row cmd" id="l-c"></div><div class="msg" id="l-m" aria-live="polite"></div><div class="row"><button id="l-u">ביטול הפקודה האחרונה</button><button id="l-r">התחלת המשימה מחדש</button><button class="main" id="l-n" hidden>למשימה הבאה</button></div>`),
init(){const P=[{t:'מחקו את 7 מהאמצע, ונתקו אותה',v:[4,7,9],x:1,r:'4,9',h:`${o('pos')} ו־${o('temp')} כבר במקום הנכון. מה עושים קודם?`},{t:'מחקו את 8 מסוף השרשרת',v:[2,5,8],x:2,r:'2,5',h:`האם ${o('temp')} כבר נמצא על החוליה שמוחקים?`},{t:'מחקו את 6, החוליה הראשונה',v:[6,1,3],x:0,r:'1,3',h:'לפני החוליה הראשונה אין חוליה. איזו הפניה צריך לשנות?'}];
 let k=[0,1,2].find(i=>!S.f['s7l'+i])??0,M,H,ok;
 const chain=()=>{const r=[],s=new Set();let i=M.v.list;while(i!=null&&!s.has(i)){s.add(i);r.push(i);i=M.d[i].nx}return i!=null?null:r};
 const reach=()=>{const s=new Set();for(let i of Object.values(M.v))while(i!=null&&!s.has(i)){s.add(i);i=M.d[i].nx}return s};
 const nm=i=>i==null?o('null'):'החוליה של '+M.d[i].v;
 const NUL=x=>[`${o(x)} הוא ${o('null')}, ולכן אי אפשר להפעיל עליו פעולה. ב־Java תתקבל השגיאה ${NPE}. בטלו את הפקודה הקודמת.`,'no',1];
 const mv=x=>()=>{if(M.v[x]==null)return NUL(x);M.v[x]=M.d[M.v[x]].nx;return[`${o(x)} מפנה עכשיו אל ${nm(M.v[x])}.`]};
 const C=[[L2,()=>{if(M.v.temp==null)return NUL('temp');M.d[M.v.temp].nx=null;return[`${nm(M.v.temp)} מפנה עכשיו אל ${o('null')}.`]}],[PX,mv('pos')],[LX,mv('list')],[TX,mv('temp')],
  [L1,()=>{if(M.v.temp==null)return NUL('temp');if(M.v.pos==null)return NUL('pos');const t=M.d[M.v.temp].nx;M.d[M.v.pos].nx=t;return[`${nm(M.v.pos)} מפנה עכשיו אל ${nm(t)}.`]}]];
 const draw=()=>{$('#l-goal').innerHTML=P.map((g,i)=>`<li class="${S.f['s7l'+i]||i==k&&ok?'ok':i==k?'now':''}">משימה ${i+1}: ${g.t}</li>`).join('');$('#l-g').innerHTML=mem(M.d,M.v,{fade:1,tall:1});$('#l-c').innerHTML=C.map((c,i)=>`<button data-c="${i}" ${ok?'disabled':''}>${esc(c[0])}</button>`).join('');$('#l-u').disabled=!H.length||ok;$('#l-n').hidden=!ok||k==2};
 const start=()=>{M={d:links(...P[k].v),v:{list:0,pos:0,temp:1}};H=[];ok=false;draw();say($('#l-m'),P[k].h)};start();
 const vals=L=>L.map(j=>M.d[j].v).join(' ואל ');
 $('#l-c').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;const i=b.dataset.c,sn=JSON.stringify(M);let[m,cl='',no]=C[i][1]();if(!no)H.push(sn);
  const x=P[k].x,now=reach(),c=chain(),good=c&&c.map(j=>M.d[j].v).join()==P[k].r,rest=M.d.map((_,j)=>j).filter(j=>j!=x),lost=rest.filter(j=>!now.has(j)),out=c?rest.filter(j=>now.has(j)&&!c.includes(j)):[];
  ok=!no&&good&&(k==2||M.d[x].nx==null||!now.has(x));
  if(ok){flag('s7l'+k);cl='ok';m+=[' המשימה הושלמה! קודם חיברתם, ורק אז ניתקתם.',` המשימה הושלמה! ${o('pos')} הגיע לחוליה שלפני האחרונה, והיא הפכה לאחרונה.`,` השלמתם את כל המשימות! בתחילת השרשרת משנים את ${o('list')} עצמו.`][k]}
  else if(no);
  else if(!c){cl='no';m+=' עכשיו השרשרת היא מעגל, ואין לה סוף. בטלו את הפקודה.'}
  else if(lost.length){cl='no';m+=` אבל אין יותר דרך להגיע אל ${vals(lost)}. בטלו את הפקודה.`}
  else if(out.length){cl='no';m+=` אבל עכשיו אי אפשר להגיע מ־${o('list')} אל ${vals(out)}, ולא ביקשנו למחוק ${out.length>1?'אותן':'אותה'}. בטלו את הפקודה.`}
  else if(good)m+=` ${M.d[x].v} כבר לא בשרשרת. נשאר לנתק אותה מההמשך.`;
  draw();say($('#l-m'),m,cl);(ok&&k<2?$('#l-n'):$(`#l-c [data-c="${i}"]`)).focus({preventScroll:true})};
 $('#l-u').onclick=()=>{M=JSON.parse(H.pop());draw();say($('#l-m'),'הפקודה האחרונה בוטלה.')};$('#l-r').onclick=start;$('#l-n').onclick=()=>{k++;start()}}},

{k:'code',n:'קוד',h:'עוברים לקוד',need:['s7c1','s7c2'],
html:codeGuide(3,'למחוק חוליה מכל מקום בשרשרת, בלי לאבד את שאר החוליות.')
+lab('שאלה 1: סדרו את השורות',`<p>הפעולה ${o('remove')} מוחקת את החוליה הראשונה שהערך שלה ${o('x')}, ואם אין כזאת היא לא משנה דבר. הניחו שהשרשרת אינה ריקה, ושהערך ${o('x')} לא נמצא בחוליה הראשונה שלה. ההתחלה והסוף כבר כתובים. שורה אחת מיותרת. כל שורה שתבחרו אחרי שורת הלולאה תיכנס לתוכה.</p><div id="c-o"></div>`)
+lab('שאלה 2: השלימו את החסר',`<p>הפעולה ${o('delete')} מוחקת את החוליה הראשונה שהערך שלה ${o('x')}, גם אם היא בתחילת השרשרת. לכן היא מחזירה הפניה לחוליה הראשונה.</p><div id="c-f"></div>`)
+lab('שאלה 3: כתבו פעולה שלמה',`<p>כתבו פעולה ${o('removeLast')} שמקבלת הפניה לחוליה הראשונה בשרשרת של מספרים שלמים. הפעולה מוחקת את החוליה האחרונה, ומחזירה הפניה לחוליה הראשונה. חשבו גם על שרשרת ריקה, ועל שרשרת שיש בה חוליה אחת.</p><textarea id="c-t" aria-label="הפעולה שלכם" spellcheck="false"></textarea><details><summary>השוואה לפתרון</summary>${pre(`public static ${N}\n    removeLast(${N} list)\n{\n    if (list == null)\n    {\n        return null;\n    }\n    if (list.getNext() == null)\n    {\n        return null;\n    }\n    ${IP}\n    ${IT}\n    while (temp.hasNext())\n    {\n        ${PX}\n        ${TX}\n    }\n    pos.setNext(null);\n    return list;\n}`)}<p style="margin-top:14px">האתר לא מריץ את הקוד, אז הריצו גם בסביבת הפיתוח. בדקו את עצמכם:</p><ul class="tick"><li>בשרשרת ריקה אין שגיאה?</li><li>בשרשרת של חוליה אחת מוחזר ${o('null')}?</li><li>בסוף הלולאה ${o('pos')} נמצא על החוליה שלפני האחרונה?</li></ul></details>`),
init(){order($('#c-o'),{id:'s7c1',loop:[0,2],top:`public static void\n    remove(${N} list, int x)\n{\n${IP}\n${IT}`,end:`if (temp != null)\n{\n    ${L1}\n    ${L2}\n}\n}`,pool:['while (temp != null &&\n    temp.getValue() != x)',TX,'while (temp.getValue() != x)',PX],ok:[[0,3,1],[0,1,3]],yes:`נכון! שתי ההפניות מתקדמות יחד. אם ${o('x')} לא נמצא, ${o('temp')} מגיע ל־${o('null')}, הלולאה נעצרת, והשרשרת לא משתנה.`,
 why:C=>C.includes(2)?`מה יקרה בלולאה הזאת אם ${o('x')} לא נמצא בשרשרת?`:C.length<3?`חסרות שורות. ${o('pos')} צריך להישאר תמיד חוליה אחת לפני ${o('temp')}.`:'ההתקדמות צריכה להיות בתוך הלולאה. איזו שורה באה ראשונה?'});
 fill($('#c-f'),{id:'s7c2',code:`public static ${N}
    delete(
        ${N} list, int x)
{
    if (list == null)
    {
        return null;
    }
    if (list.getValue() == x)
    {
        return [[0]];
    }
    ${IP}
    ${IT}
    while (temp [[1]] null &&
        temp.getValue() != x)
    {
        ${PX}
        ${TX}
    }
    if (temp != null)
    {
        pos.setNext(
            [[2]]);
        ${L2}
    }
    return [[3]];
}`,opts:[['list','list.getNext()','null'],['==','!='],['temp','null','temp.getNext()'],['pos','temp','list']],ans:['list.getNext()','!=','temp.getNext()','list'],yes:`נכון! הפעולה מטפלת בכל המקרים: שרשרת ריקה, מחיקה בהתחלה, באמצע ובסוף, וערך שלא נמצא.`,
 hint:['מוחקים את החוליה הראשונה. איזו חוליה תהיה הראשונה עכשיו?',`ממשיכים כל עוד לא עברנו את סוף השרשרת.`,`לאיזו חוליה צריכה להפנות החוליה של ${o('pos')}, אחרי שהחוליה של ${o('temp')} תצא?`,`הפעולה מחזירה הפניה לחוליה הראשונה. איפה נמצאים ${o('pos')} ו־${o('temp')} עכשיו?`]});
 const t=$('#c-t');t.value=S.text.s7||'';t.oninput=()=>{S.text.s7=t.value;save()}}},

{k:'bug',n:'באג',h:'צדים את הבאג',need:['s7b1','s7b2','s7b3'],
html:guide('noa-right',`<p>בכל קוד יש שורה שגורמת לתקלה. לחצו עליה.</p>`)+'<div id="b-l"></div>',
init(){bugs($('#b-l'),[{id:'s7b1',t:`מחקנו את 7 מהשרשרת ${o('4 → 7 → 9')}, אבל נשארה רק 4`,code:`${IP}\n${IT}\n${L2}\n${L1}`,bad:[2,3],w:`שתי השורות נכונות, אבל הסדר הפוך. אחרי ${o(L2)} הפעולה ${o('temp.getNext()')} כבר מחזירה ${o('null')}. התיקון: להחליף ביניהן.`,h:'השורה הזאת בסדר. בדקו את החיבור ואת הניתוק: מה קורה ראשון?'},
 {id:'s7b2',t:`רצינו למחוק את 5 מהשרשרת ${o('1 → 3')}, אבל התוכנית נעצרה בשגיאה`,code:`${IP}\n${IT}\nwhile (temp.getValue() != 5)\n{\n    ${PX}\n    ${TX}\n}\nif (temp != null)\n{\n    ${L1}\n}`,bad:2,w:`5 לא נמצא, ולכן ${o('temp')} מגיע ל־${o('null')}, והלולאה מבקשת ממנו ערך. התיקון: ${o('while (temp != null && temp.getValue() != 5)')}`,h:`השורה הזאת בסדר. 5 לא נמצא בשרשרת. איזו שורה תבקש ערך מ־${o('null')}?`},
 {id:'s7b3',t:`רצינו למחוק את 5 מהשרשרת ${o('2 → 4 → 5 → 8')}, אבל השרשרת לא השתנתה`,code:`${IP}\n${IT}\nwhile (temp != null && temp.getValue() != 5)\n{\n    pos = temp.getNext();\n    ${TX}\n}\nif (temp != null)\n{\n    ${L1}\n}`,bad:4,w:`${o('pos')} התקדם אל אותה חוליה כמו ${o('temp')}, ולא נשאר לפניו. לכן 5 חוברה אל 8, והן כבר היו מחוברות. התיקון: ${o(PX)}`,h:`השורה הזאת בסדר. איפה נמצא ${o('pos')} כש־${o('temp')} מגיע אל 5?`}])}},

exitStep({st:7,Q:EXIT,yes:'אתם יודעים למחוק חוליה מכל מקום בשרשרת, וגם להתמודד עם ערך שלא נמצא. בתחנה הבאה, "שרשרת חדשה", נבנה שרשרת חדשה מתוך שרשרת קיימת!',no:'כדאי לתרגל עוד קצת. זכרו: קודם מחברים את החוליה שלפני לחוליה שאחרי, ורק אז מנתקים.'})
]};
}
