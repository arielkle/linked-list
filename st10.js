/* תחנה 10: אתגרים. היפוך שרשרת, מחיקת כפילויות ובדיקת מיון. הטעות המרכזית: לשנות next לפני ששמרנו את ההמשך */
{
const N='Node<Integer>',IP=`${N} pos = list;`,PX='pos = pos.getNext();',PV=`${N} prev = null;`,TT='temp = pos.getNext();',T=`${N} ${TT}`,SP='pos.setNext(prev);',PP='prev = pos;',PT='pos = temp;',SK='pos.setNext(pos.getNext().getNext());',NPE=o('NullPointerException');
const links=(...v)=>v.map((x,i)=>({v:x,nx:i<v.length-1?i+1:null}));
const DUP=`${IP}\nwhile (pos.hasNext())\n{\n    int x = pos.getValue();\n    if (pos.getNext().getValue() == x)\n    {\n        ${SK}\n    }\n    else\n    {\n        ${PX}\n    }\n}`;
const EXIT=[
{id:'s10e1',s:'riddle',t:`הופכים את השרשרת ${o('6 → 2 → 9')} בלי ליצור חוליות חדשות. ${o('pos')} נמצא על 6. איזו שורה צריך לבצע ראשונה?`,op:[o(SP),o(TT),o(PT)],a:1,w:`קודם שומרים ב־${o('temp')} הפניה להמשך השרשרת, ורק אז משנים את ${o('next')} של 6.`,
 x:{id:'s10x1',t:`השרשרת היא ${o('6 → 2 → 9')}, ${o('pos')} נמצא על 6, ו־${o('prev')} הוא ${o('null')}. ביצענו ${o(SP)} מה תחזיר עכשיו ${o('pos.getNext()')}?`,op:['הפניה לחוליה של 2',o('null')],a:1,w:`${o('next')} של 6 כבר השתנה ל־${o('null')}. לכן צריך לשמור את ההמשך לפני השינוי.`,h:[`השורה שינתה את ${o('next')} של 6. מה הערך של ${o('prev')}?`]}},
{id:'s10e2',s:'watch',t:`סיימנו להפוך את השרשרת ${o('6 → 2 → 9')}, והיא עכשיו ${o('9 → 2 → 6')}. לאן מפנה ${o('prev')}?`,op:['לחוליה של 6','לחוליה של 9',`הוא ${o('null')}`],a:1,w:`${o('prev')} מפנה לחוליה האחרונה שטיפלנו בה, והיא הראשונה בשרשרת ההפוכה. לכן מחזירים אותו.`,
 x:{id:'s10x2',t:`הלולאה שהופכת את ${o('6 → 2 → 9')} הסתיימה. מה הערך של ${o('pos')}?`,op:[o('null'),'הפניה לחוליה של 9'],a:0,w:`הלולאה נעצרת רק כש־${o('pos')} הוא ${o('null')}. לכן אי אפשר להחזיר אותו.`,h:['',`תנאי הלולאה הוא ${o('pos != null')}. מתי היא נעצרת?`]}},
{id:'s10e3',s:'predict',t:`השרשרת היא ${o('1 → 1 → 1 → 4')}. איך היא תיראה בסיום שורות הקוד?`,code:DUP,op:[o('1 → 4'),o('1 → 1 → 4'),o('4')],a:0,w:`כל עוד הערך הבא שווה, מוחקים את החוליה הבאה, ו־${o('pos')} נשאר במקום.`,
 x:{id:'s10x3',t:`ועכשיו השרשרת היא ${o('5 → 6 → 6')}. איך היא תיראה בסיום אותן שורות קוד?`,code:DUP,op:[o('5 → 6'),o('6'),o('5 → 6 → 6')],a:0,w:'5 שונה מ־6, ולכן מתקדמים. אחר כך מוחקים את ה־6 השני.',h:['','5 מופיע פעם אחת. האם הוא נמחק?',`מה קורה כש־${o('pos')} על ה־6 הראשון?`]}}];

ST[10]={title:'אתגרים',sub:'בעיות שמשלבות את כל מה שלמדתם: הופכים שרשרת, מוחקים כפילויות ובודקים מיון.',
sheet:`<div class="row"><h2 id="sheet-h">דף עזר: אתגרים</h2><button data-x>סגירה</button></div><table><tr><th>בקוד</th><th>מה קורה</th></tr>${[[TT,'היפוך, שורה 1: שומרים הפניה להמשך השרשרת'],[SP,'היפוך, שורה 2: החוליה מפנה לזו שהייתה לפניה'],[PP,'היפוך, שורה 3: prev מתקדם'],[PT,'היפוך, שורה 4: pos מתקדם להמשך ששמרנו'],[SK,'מוחקים את החוליה שאחרי pos'],['while (pos.hasNext())','הלולאה מתאימה כשמשווים חוליה לחוליה שאחריה']].map(([a,b])=>`<tr><td>${o(a)}</td><td>${b}</td></tr>`).join('')}</table>`,
steps:[
{k:'riddle',n:'חידה',h:'החידה: איך הופכים שרשרת?',need:['s10r'],
html:guide('noa-think',`<p>השרשרת היא ${o('1 → 2 → 3')}, ואני רוצה להפוך אותה ל־${o('3 → 2 → 1')}, בלי ליצור חוליות חדשות. בסוף 1 תהיה האחרונה, ולכן ה־${o('next')} שלה צריך להיות ${o('null')}. איזה קוד משנה אותו, בלי לאבד את 2 ואת 3?</p>`)+lab('',`<div id="r-g"></div><p class="cap" style="margin-top:12px">נסו כל אפשרות. לפני כל ניסיון השרשרת חוזרת למצב ההתחלתי.</p><div class="row cmd" id="r-b">${['pos.setNext(null);','temp = pos;\npos.setNext(null);',`${TT}\npos.setNext(null);`].map((x,i)=>`<button data-i="${i}" style="white-space:pre;text-align:left">${x}</button>`).join('')}</div><div class="msg" id="r-m" aria-live="polite"></div>`),
init(){const d=(a,v)=>{$('#r-g').innerHTML=mem([{v:1,nx:a},{v:2,nx:2},{v:3,nx:null}],{list:0,pos:0,...v},{fade:1})};d(1,{});
 $('#r-b').onclick=e=>{const i=e.target.closest('button')?.dataset.i;if(i==null)return;const ok=i==2;d(null,[{},{temp:0},{temp:1}][i]);say($('#r-m'),[`ה־${o('next')} של 1 הוא ${o('null')}, אבל אין יותר דרך להגיע אל 2 ואל 3.`,`${o('temp')} מפנה אל 1, ולא להמשך השרשרת. לכן 2 ו־3 אבדו.`,`הצלחתם! קודם שמרנו ב־${o('temp')} הפניה אל 2, ורק אז שינינו את 1. עכשיו אפשר להמשיך אל 2 ולהפוך גם אותה.`][i],ok?'ok':'no');if(ok)flag('s10r')}}},

{k:'watch',n:'רואים',h:'רואים: הופכים שרשרת צעד אחר צעד',need:['s10w'],
html:guide('bit-left',`<p>הופכים את השרשרת ${o('4 → 7 → 9')}. משתמשים בשלוש הפניות: ${o('pos')} נמצא על החוליה שמטפלים בה, ${o('prev')} על החוליה שלפניה, ו־${o('temp')} שומר את ההמשך. לחצו על "הצעד הבא", ועקבו אחרי החצים.</p>`)+lab('','<div id="w-t"></div>'),
init(){const g=(a,b,c,v)=>()=>mem([{v:4,nx:a},{v:7,nx:b},{v:9,nx:c}],{list:0,...v},{tall:1,fade:1});
 trace($('#w-t'),{id:'s10w',code:`${PV}\n${IP}\nwhile (pos != null)\n{\n    ${T}\n    ${SP}\n    ${PP}\n    ${PT}\n}\nlist = prev;`,steps:[
 {l:[0,1],g:g(1,2,null,{prev:null,pos:0}),m:`לפני החוליה הראשונה אין חוליה, ולכן ${o('prev')} הוא ${o('null')}.`},
 {l:4,g:g(1,2,null,{prev:null,pos:0,temp:1}),m:`${o('temp')} שומר הפניה אל 7, כדי שלא נאבד את ההמשך.`},
 {l:5,g:g(null,2,null,{prev:null,pos:0,temp:1}),m:`4 מפנה עכשיו ל־${o('null')}. היא תהיה האחרונה.`},
 {l:6,g:g(null,2,null,{prev:0,pos:0,temp:1}),m:`${o('prev')} מתקדם אל 4.`},
 {l:7,g:g(null,2,null,{prev:0,pos:1,temp:1}),m:`${o('pos')} מתקדם אל 7, בעזרת ההפניה ששמרנו.`},
 {l:4,g:g(null,2,null,{prev:0,pos:1,temp:2}),m:`סיבוב שני. ${o('temp')} שומר הפניה אל 9.`},
 {l:5,g:g(null,0,null,{prev:0,pos:1,temp:2}),m:'7 מפנה עכשיו אל 4. החץ התהפך!'},
 {l:[6,7],g:g(null,0,null,{prev:1,pos:2,temp:2}),m:`${o('prev')} מתקדם אל 7, ו־${o('pos')} אל 9.`},
 {l:4,g:g(null,0,null,{prev:1,pos:2,temp:null}),m:`סיבוב שלישי. אחרי 9 אין חוליה, ולכן ${o('temp')} הוא ${o('null')}.`},
 {l:5,g:g(null,0,1,{prev:1,pos:2,temp:null}),m:'9 מפנה עכשיו אל 7.'},
 {l:[6,7],g:g(null,0,1,{prev:2,pos:null,temp:null}),m:`${o('prev')} מתקדם אל 9, ו־${o('pos')} הוא ${o('null')}. הלולאה תיעצר.`},
 {l:9,g:g(null,0,1,{list:2,prev:2,pos:null}),m:`${o('list')} מפנה לתחילת השרשרת ההפוכה: ${o('9 → 7 → 4')}.`}]})}},

{k:'predict',n:'מנבאים',h:'מנבאים: איך תיראה השרשרת?',need:['s10p1','s10p2','s10p3','s10p4'],
html:guide('bit-think',`<p>לפניכם 4 שאלות. בכל שאלה ציירו את השרשרת על דף, בצעו את הקוד שורה אחר שורה, ורק אז ענו.</p>`)+lab('','<div id="p-q"></div>'),
init(){const R=`${T}\n${SP}\n${PP}\n${PT}`;quiz($('#p-q'),[
 {id:'s10p1',t:`השרשרת היא ${o('3 → 5 → 8')}, ${o('pos')} נמצא על 3, ו־${o('prev')} הוא ${o('null')}. איך תיראה השרשרת שמתחילה ב־${o('prev')} אחרי הסיבוב הראשון של ההיפוך?`,code:R,op:[o('3 → 5 → 8'),o('3'),o('5 → 3')],a:1,w:`3 מפנה ל־${o('null')}, ו־${o('prev')} מפנה אל 3.`,h:[`השורה השנייה שינתה את ${o('next')} של 3. לאן הוא מפנה?`,'','בסיבוב הראשון מטפלים רק בחוליה של 3.']},
 {id:'s10p2',t:`ממשיכים לסיבוב השני. ${o('pos')} נמצא על 5, ו־${o('prev')} על 3. איך תיראה השרשרת שמתחילה ב־${o('prev')} בסיום הסיבוב השני?`,code:R,op:[o('3 → 5'),o('5 → 3'),o('8 → 5 → 3')],a:1,w:`5 מפנה עכשיו אל 3, ו־${o('prev')} מפנה אל 5.`,h:[`לאיזו חוליה מפנה 5 אחרי השורה השנייה?`,'','ב־8 נטפל רק בסיבוב השלישי.']},
 {id:'s10p3',t:`השרשרת היא ${o('2 → 2 → 5 → 5')}. איך היא תיראה בסיום שורות הקוד?`,code:DUP,op:[o('2 → 2 → 5 → 5'),o('2 → 5'),o('5')],a:1,w:'כשהערך הבא שווה לערך הנוכחי, החוליה הבאה נמחקת. לכן כל ערך נשאר פעם אחת.',h:[`מה קורה לחוליה שאחרי ${o('pos')}, כששני הערכים שווים?`,'',`${o('pos')} נשאר על ה־2 הראשון. האם מישהו מחק אותו?`]},
 {id:'s10p4',t:`השרשרת היא ${o('1 → 2 → 3 → 4 → 5')}. בכל סיבוב ${o('pos1')} מתקדם חוליה אחת, ו־${o('pos2')} מתקדם שתי חוליות. על איזו חוליה יהיה ${o('pos1')} בסיום הלולאה?`,code:`${N} pos1 = list;\n${N} pos2 = list;\nwhile (pos2.hasNext())\n{\n    pos1 = pos1.getNext();\n    pos2 = pos2.getNext().getNext();\n}`,op:['על 2','על 3','על 5'],a:1,w:`אחרי שני סיבובים ${o('pos2')} על 5, ו־${o('pos1')} על 3. כך מוצאים את האמצע במעבר אחד, כשמספר החוליות אי־זוגי.`,h:[`אחרי סיבוב אחד ${o('pos2')} נמצא על 3. האם הלולאה נעצרת?`,'',`זו החוליה ש־${o('pos2')} נמצא עליה.`]}])}},

{k:'lab',n:'מתנסים',h:'מתנסים: שלושה אתגרים',need:['s10l0','s10l1','s10l2'],
html:guide('noa-left',`<p>לפניכם 3 משימות. בראשונה הופכים שרשרת, ובשתי האחרות מוחקים חוליות. לחצו על הפקודות לפי הסדר שנראה לכם נכון. אם פקודה שגויה, תקבלו הסבר, ותצטרכו לבטל אותה לפני שתמשיכו.</p>`)
+lab('',`<ul class="goal" id="l-goal"></ul><div id="l-g"></div><p class="cap" style="margin-top:14px">לחצו על פקודה כדי לבצע אותה</p><div class="row cmd" id="l-c"></div><div class="msg" id="l-m" aria-live="polite"></div><div class="row"><button id="l-u">ביטול הפקודה האחרונה</button><button id="l-r">התחלת המשימה מחדש</button><button class="main" id="l-n" hidden>למשימה הבאה</button></div>`),
init(){const P=[{t:`הפכו את השרשרת, עד ש־${o('prev')} יפנה לשרשרת ${o('3 → 2 → 1')}. בסוף ה־${o('next')} של 1 יהיה ${o('null')}, וגם ${o('pos')} יהיה ${o('null')}`,v:[1,2,3],h:`לפני שמשנים את ${o('next')} של 1, מה צריך לשמור?`},{t:`השרשרת ממוינת. מחקו כפילויות, כך שכל ערך יופיע פעם אחת`,v:[4,4,6,6],r:[4,6],h:`השוו את הערך של ${o('pos')} לערך של החוליה הבאה.`},{t:'מחקו מהשרשרת את כל החוליות שהערך שלהן 5',v:[5,2,5,7],r:[2,7],h:'החוליה הראשונה צריכה להימחק. איזו הפניה משנים?'}];
 let k=[0,1,2].find(i=>!S.f['s10l'+i])??0,M,H,ok,bad;
 const chain=i=>{const r=[],s=new Set();while(i!=null&&!s.has(i)){s.add(i);r.push(i);i=M.d[i].nx}return i!=null?null:r};
 const reach=()=>{const s=new Set();for(let i of Object.values(M.v))while(i!=null&&!s.has(i)){s.add(i);i=M.d[i].nx}return s};
 const nm=i=>i==null?o('null'):'החוליה של '+M.d[i].v;
 const NUL=x=>[`${o(x)} ${x.includes('(')?'מחזירה':'הוא'} ${o('null')}, ולכן אי אפשר להפעיל עליו פעולה. ב־Java תתקבל השגיאה ${NPE}. בטלו את הפקודה הקודמת, או בחרו פקודה אחרת.`,'no',1];
 const to=(x,i)=>{M.v[x]=i;return[`${o(x)} ${i==null?'הוא עכשיו '+o('null'):'מפנה עכשיו אל '+nm(i)}.`]};
 const REV=[[SP,()=>{if(M.v.pos==null)return NUL('pos');M.d[M.v.pos].nx=M.v.prev;return[`${nm(M.v.pos)} מפנה עכשיו אל ${nm(M.v.prev)}.`]}],[PT,()=>'temp' in M.v?to('pos',M.v.temp):[`${o('temp')} עוד לא קיבל ערך. קודם צריך לשמור בו הפניה.`,'no',1]],[PP,()=>to('prev',M.v.pos)],[TT,()=>M.v.pos==null?NUL('pos'):to('temp',M.d[M.v.pos].nx)]];
 const DEL=[[PX,()=>M.v.pos==null?NUL('pos'):to('pos',M.d[M.v.pos].nx)],[SK,()=>{if(M.v.pos==null)return NUL('pos');const j=M.d[M.v.pos].nx;if(j==null)return NUL('pos.getNext()');M.d[M.v.pos].nx=M.d[j].nx;return[`${nm(M.v.pos)} מפנה עכשיו אל ${nm(M.d[j].nx)}.`]}],['list = list.getNext();',()=>M.v.list==null?NUL('list'):to('list',M.d[M.v.list].nx)]];
 const cmds=()=>k?DEL:REV;
 const draw=()=>{$('#l-goal').innerHTML=P.map((g,i)=>`<li class="${S.f['s10l'+i]||i==k&&ok?'ok':i==k?'now':''}">משימה ${i+1}: ${g.t}</li>`).join('');const v=k?(({list,pos})=>({list,pos}))(M.v):M.v;$('#l-g').innerHTML=mem(M.d,v,{fade:!k,tall:1});$('#l-c').innerHTML=cmds().map((c,i)=>`<button data-c="${i}" ${ok||bad?'disabled':''}>${esc(c[0])}</button>`).join('');$('#l-u').disabled=!H.length||ok;$('#l-u').classList.toggle('main',!!bad);$('#l-n').hidden=!ok||k==2};
 const start=()=>{M={d:links(...P[k].v),v:k?{list:0,pos:0}:{list:0,prev:null,pos:0}};H=[];ok=bad=false;draw();say($('#l-m'),P[k].h)};start();
 $('#l-c').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;const i=b.dataset.c,sn=JSON.stringify(M);let[m,cl='',no]=cmds()[i][1]();if(!no)H.push(sn);
  if(no);
  else if(!k){const o0=JSON.parse(sn),was=o0.v.pos,op=o0.v.prev,p=M.v.pos,lost=M.d.map((_,j)=>j).filter(j=>!reach().has(j)),onx=was==null?null:o0.d[was].nx,flip=onx===op||op===was;
   const err=x=>{cl='no';m+=' '+x};
   if(M.d.some((x,j)=>x.nx==j))err('החוליה מפנה לעצמה, וכך השרשרת הופכת למעגל. בטלו את הפקודה.');
   else if(lost.length)err(`אבל אין יותר דרך להגיע אל ${lost.map(j=>M.d[j].v).join(' ואל ')}. בטלו את הפקודה.`);
   else if(i==0&&!flip&&o0.v.temp!==onx)err(`אבל לפני כן לא שמרתם ב־${o('temp')} את ההמשך. בטלו את הפקודה, ובצעו קודם ${o(TT)}`);
   else if(i==3&&flip)err(`אבל כבר הפכתם את החץ של החוליה של ${M.d[was].v}, ולכן ${o('pos.getNext()')} לא מחזירה את המשך השרשרת. בטלו את הפקודה, והמשיכו עם ההפניה ששמרתם קודם.`);
   else if((i==2||i==1&&p!==was)&&!flip)err(`אבל עוד לא הפכתם את החץ של החוליה של ${M.d[was].v}. היא עדיין מפנה אל ${nm(onx)}, במקום אל ${nm(op)}. בטלו את הפקודה, ובצעו קודם ${o(SP)}`);
   else if(i==1&&p!==was&&op!==was)err(`אבל ${o('prev')} עוד לא מפנה אל החוליה של ${M.d[was].v}. בטלו את הפקודה, ובצעו קודם ${o(PP)}`);
   else ok=p==null&&chain(M.v.prev)?.join()=='2,1,0'}
  else{const c=(chain(M.v.list)||[]).map(j=>M.d[j].v),r=P[k].r;let q=0;c.forEach(x=>{if(x==r[q])q++});ok=c.join()==r.join();if(q<r.length){cl='no';m+=' אבל יצאה מהשרשרת חוליה שצריכה להישאר. בטלו את הפקודה.'}else if(!ok&&i==1&&!(chain(M.v.list)||[]).includes(M.v.pos)){cl='no';m+=` אבל ${o('pos')} נמצא על חוליה שכבר לא שייכת לשרשרת, ולכן השרשרת לא השתנתה. בטלו את הפקודה, וקדמו את ${o('pos')}.`}else if(!ok&&i==0&&M.v.pos!=null&&(k==1?M.d[JSON.parse(sn).v.pos].v==M.d[M.v.pos].v:M.d[M.v.pos].v==5)&&M.v.pos!=M.v.list){cl='no';m+=` אבל את החוליה הזאת היה צריך למחוק, ומוחקים חוליה כש־${o('pos')} נמצא על החוליה שלפניה. בטלו את הפקודה.`}else if(!ok&&M.v.pos==null){cl='no';m+=` ${o('pos')} עבר את סוף השרשרת, ועוד נשארו חוליות למחוק. בטלו פקודות ונסו שוב.`}}
  if(ok){flag('s10l'+k);cl='ok';m+=[` המשימה הושלמה! בכל סיבוב חזרתם על אותן ארבע שורות: לשמור, להפוך, לקדם את ${o('prev')} ולקדם את ${o('pos')}.`,` המשימה הושלמה! אחרי מחיקה ${o('pos')} נשאר במקום, כי ייתכן שגם הערך הבא שווה.`,` השלמתם את כל האתגרים! בתחילת השרשרת שיניתם את ${o('list')}, ובאמצע את ${o('next')} של החוליה שלפני.`][k]}
  bad=cl=='no'&&!no;draw();say($('#l-m'),m,cl);(bad?$('#l-u'):ok&&k<2?$('#l-n'):$(`#l-c [data-c="${i}"]`)).focus({preventScroll:true})};
 $('#l-u').onclick=()=>{M=JSON.parse(H.pop());bad=false;draw();say($('#l-m'),'הפקודה האחרונה בוטלה.')};$('#l-r').onclick=start;$('#l-n').onclick=()=>{k++;start()}}},

{k:'code',n:'קוד',h:'עוברים לקוד',need:['s10c1','s10c2'],
html:codeGuide(3,'לפתור בעיות שמשלבות כמה דברים שלמדתם: להפוך שרשרת, למחוק כפילויות ולבדוק אם שרשרת ממוינת.')
+lab('שאלה 1: סדרו את השורות',`<p>הפעולה ${o('reverse')} מקבלת הפניה לחוליה הראשונה בשרשרת, הופכת את השרשרת בלי ליצור חוליות חדשות, ומחזירה הפניה לתחילת השרשרת ההפוכה.</p><p>ההתחלה והסוף כבר כתובים. שורה אחת מיותרת. כל שורה שתבחרו אחרי שורת הלולאה תיכנס לתוכה.</p><div id="c-o"></div>`)
+lab('שאלה 2: השלימו את החסר',`<p>הפעולה ${o('removeDuplicates')} מקבלת שרשרת ממוינת, ומוחקת ממנה כפילויות, כך שכל ערך יופיע בה פעם אחת. למשל, ${o('2 → 2 → 5')} תהפוך ל־${o('2 → 5')}. השלימו את שלושת המקומות החסרים.</p><div id="c-f"></div>`)
+lab('שאלה 3: כתבו פעולה שלמה',`<p>כתבו פעולה ${o('isSorted')} שמקבלת הפניה לחוליה הראשונה בשרשרת של מספרים שלמים. הפעולה מחזירה ${o('true')} אם השרשרת ממוינת מהקטן לגדול, ואחרת ${o('false')}. ערכים שווים זה אחרי זה מותרים. שרשרת ריקה ושרשרת של חוליה אחת נחשבות ממוינות.</p><textarea id="c-t" aria-label="הפעולה שלכם" spellcheck="false"></textarea><details><summary>השוואה לפתרון</summary>${pre(`public static boolean\n    isSorted(${N} list)\n{\n    if (list == null)\n    {\n        return true;\n    }\n    ${IP}\n    while (pos.hasNext())\n    {\n        if (pos.getValue() >\n            pos.getNext().getValue())\n        {\n            return false;\n        }\n        ${PX}\n    }\n    return true;\n}`)}<p style="margin-top:14px">האתר לא מריץ את הקוד, אז הריצו גם בסביבת הפיתוח. בדקו את עצמכם:</p><ul class="tick"><li>הלולאה נעצרת על החוליה האחרונה, כי אין אחריה ערך להשוות אליו?</li><li>${o('return true;')} נמצא אחרי הלולאה, ולא בתוכה?</li><li>בשרשרת ריקה מוחזר ${o('true')} בלי שגיאה?</li></ul></details>`),
init(){order($('#c-o'),{id:'s10c1',loop:2,top:`public static ${N}\n    reverse(${N} list)\n{\n${PV}\n${IP}`,end:'return prev;\n}',pool:[PP,PX,'while (pos != null)',SP,T,PT],ok:[2,4,3,0,5],yes:`נכון! שומרים את ההמשך, הופכים את החץ, ומקדמים את ${o('prev')} ואת ${o('pos')}.`,
 why:C=>C.includes(1)?`אחרי שהפכנו את החץ, מה תחזיר ${o('pos.getNext()')}? האם זה ההמשך של השרשרת?`:C.length<5?'חסרות שורות. בכל סיבוב יש ארבע פעולות: לשמור, להפוך, ולקדם שתי הפניות.':C[0]!=2?'כל ארבע השורות צריכות להיות בתוך הלולאה. איזו שורה באה ראשונה?':C[1]!=4?'מה צריך לעשות לפני שמשנים משהו בשרשרת?':C.indexOf(5)<C.indexOf(0)?`${o('prev')} צריך להגיע לחוליה ש־${o('pos')} נמצא עליה. מה יקרה אם ${o('pos')} יתקדם קודם?`:`אם ${o('prev')} כבר נמצא על אותה חוליה כמו ${o('pos')}, לאן החוליה תפנה?`});
 fill($('#c-f'),{id:'s10c2',code:`public static void
    removeDuplicates(
        ${N} list)
{
    if (list == null)
    {
        return;
    }
    ${IP}
    while ([[0]])
    {
        int x = pos.getValue();
        if (pos.getNext()
            .getValue() == x)
        {
            pos.setNext(
${' '.repeat(innerWidth<=600?4:16)}[[1]]);
        }
        else
        {
            pos = [[2]];
        }
    }
}`,opts:[['pos != null','pos.hasNext()'],['pos.getNext()','pos.getNext().getNext()','null'],['list','pos.getNext()']],ans:['pos.hasNext()','pos.getNext().getNext()','pos.getNext()'],yes:`נכון! מתקדמים רק כשהערכים שונים. אחרי מחיקה ${o('pos')} נשאר במקום, כדי לבדוק גם את החוליה החדשה שאחריו.`,
 hint:[`בתוך הלולאה מבקשים את הערך של החוליה הבאה. מה יקרה כש־${o('pos')} על החוליה האחרונה?`,`מוחקים את החוליה שאחרי ${o('pos')}. לאיזו חוליה הוא צריך להפנות עכשיו?`,`הערכים שונים, ואפשר לעבור לחוליה הבאה.`]});
 $('#c-f [data-i="1"]').style.maxWidth='262px';
 const t=$('#c-t');t.value=S.text.s10||'';t.oninput=()=>{S.text.s10=t.value;save()}}},

{k:'bug',n:'באג',h:'צדים את הבאג',need:['s10b1','s10b2','s10b3'],
html:guide('noa-right',`<p>לפניכם 3 קטעי קוד. מעל כל קטע כתוב מה רצינו לקבל, ומה קיבלנו. מצאו את השורה שגורמת לתקלה, ולחצו עליה.</p>`)+'<div id="b-l"></div>',
init(){bugs($('#b-l'),[{id:'s10b1',t:`רצינו להפוך את ${o('1 → 2 → 3')} ולקבל ${o('3 → 2 → 1')}. קיבלנו רק ${o('1')}`,code:`${PV}\n${IP}\nwhile (pos != null)\n{\n    ${SP}\n    ${PP}\n    ${PX}\n}\nreturn prev;`,bad:6,w:`אחרי ${o(SP)} הפעולה ${o('pos.getNext()')} כבר לא מחזירה את ההמשך. התיקון: בתחילת הסיבוב לשמור ${o(T)} ובסופו לכתוב ${o(PT)}`,h:`השורה הזאת בסדר. הלולאה נעצרה אחרי סיבוב אחד. איזו שורה הפכה את ${o('pos')} ל־${o('null')}?`},
 {id:'s10b2',t:`רצינו להפוך את ${o('1 → 2 → 3')} ולהחזיר ${o('3 → 2 → 1')}. הלולאה עבדה נכון, אבל הפעולה החזירה רק ${o('1')}`,code:`${PV}\n${IP}\nwhile (pos != null)\n{\n    ${T}\n    ${SP}\n    ${PP}\n    ${PT}\n}\nreturn list;`,bad:9,w:`${o('list')} עדיין מפנה אל 1, והיא עכשיו האחרונה. התיקון: ${o('return prev;')}`,h:'השורה הזאת בסדר. איזו הפניה נמצאת בסוף על החוליה של 3?'},
 {id:'s10b3',t:`רצינו למחוק כפילויות מ־${o('2 → 2 → 2 → 5')} ולקבל ${o('2 → 5')}. קיבלנו ${o('2 → 2 → 5')}`,code:`${IP}\nwhile (pos.hasNext())\n{\n    int x = pos.getValue();\n    if (pos.getNext().getValue() == x)\n    {\n        ${SK}\n    }\n    if (pos.hasNext())\n    {\n        ${PX}\n    }\n}`,bad:[8,10],w:`${o('pos')} מתקדם גם אחרי מחיקה, ולכן לא בדקנו אם גם הערך החדש שאחריו שווה. התיקון: להתקדם רק אם לא מחקנו, כלומר ב־${o('else')}.`,h:`השורה הזאת בסדר. אחרי שמחקנו את ה־2 השני, איפה ${o('pos')} צריך להיות?`}])}},

exitStep({st:10,Q:EXIT,yes:'אתם יודעים לפתור אתגרים שמשלבים כמה רעיונות. בתחנה הבאה, "רקורסיה ויעילות", נפתור בעיות על שרשרת בדרך אחרת לגמרי!',no:'כדאי לתרגל עוד קצת. לפני שמשנים next של חוליה, שאלו: האם שמרתי הפניה להמשך השרשרת?'})
]};
}
