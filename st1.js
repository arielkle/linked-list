/* תחנה 1: חוליה אחת. הטעות שמטפלים בה: בלבול בין הערך לחוליה */
{
const N='Node<Integer>',nw=(...a)=>`new Node<Integer>(${a.join(', ')})`,one=v=>[{v,nx:null}];
const EXIT=[
{id:'s1e1',s:'watch',t:'מה יודפס?',code:`${N} n = ${nw(5)};\nint x = n.getValue();\nn.setValue(8);\nSystem.out.println(x);`,op:['8','5','שגיאה'],a:1,w:`${o('x')} קיבל את המספר 5, ולא את החוליה. לכן שינוי בחוליה לא משפיע עליו.`,
 x:{id:'s1x1',t:'ועכשיו: מה יודפס?',code:`${N} n = ${nw(5)};\nint x = n.getValue();\nx = 8;\nSystem.out.println(n.getValue());`,op:['5','8'],a:0,w:`הפעם השתנה רק ${o('x')}. כדי לשנות את החוליה צריך ${o('setValue')}.`,h:['','איזו פקודה כאן משנה את החוליה?']}},
{id:'s1e2',s:'predict',t:`איזה ביטוי נותן את המספר 3?`,code:`${N} p = ${nw(3)};\n${N} n = ${nw(9,'p')};`,op:[o('n.getNext()'),o('n.getValue()'),o('n.getNext().getValue()')],a:2,w:`${o('getNext')} מביאה לחוליה הבאה, ו־${o('getValue')} מוציאה ממנה את הערך.`,
 x:{id:'s1x2',t:'ועכשיו: איזה ביטוי נותן את החוליה של 3, ולא את המספר?',code:`${N} p = ${nw(3)};\n${N} n = ${nw(9,'p')};`,op:[o('p.getValue()'),o('n.getNext()')],a:1,w:'הביטוי מחזיר הפניה לחוליה שלמה.',h:[`מהו הטיפוס של מה ש־${o('getValue')} מחזירה?`]}},
{id:'s1e3',s:'lab',t:'מה יודפס?',code:'Node<String> n = new Node<String>("דנה");\nSystem.out.println(n.hasNext());',op:[o('false'),o('true'),'דנה'],a:0,w:`החוליה נוצרה בלי חוליה אחריה, ולכן ${o('next')} הוא ${o('null')}.`,
 x:{id:'s1x3',t:'ועכשיו: מה מחזירה n.getNext() באותה חוליה?',code:'Node<String> n = new Node<String>("דנה");',op:['את המחרוזת "דנה"',o('null')],a:1,w:'אין חוליה אחריה, ולכן אין לאן להפנות.',h:[`את המחרוזת מחזירה ${o('getValue')}. על מה מפנה ${o('next')}?`]}}];

ST[1]={title:'חוליה אחת',sub:'מה ההבדל בין החוליה לבין הערך שבתוכה?',
sheet:`<div class="row"><h2 id="sheet-h">דף עזר: המחלקה Node</h2><button data-x>סגירה</button></div><table><tr><th>בקוד</th><th>מה קורה</th></tr>${[[nw(5),'נוצרת חוליה בודדת. next הוא null'],[nw(5,'p'),'נוצרת חוליה שמפנה לחוליה p'],['n.getValue()','מחזירה את הערך'],['n.setValue(x)','משנה את הערך ל־x'],['n.getNext()','מחזירה את החוליה הבאה, או null'],['n.setNext(p)','קובעת מהי החוליה הבאה. אפשר גם null'],['n.hasNext()','מחזירה true אם יש חוליה אחריה'],['n.toString()','מחזירה את הערך כמחרוזת']].map(([a,b])=>`<tr><td>${o(a)}</td><td>${b}</td></tr>`).join('')}</table>`,
steps:[
{k:'riddle',n:'חידה',h:'החידה: איך מוציאים את 25?',need:['s1r'],
html:guide('noa-think',`<p>יש לי חוליה, ואני רואה שכתוב בה 25. אני רוצה לשמור את המספר במשתנה ${o('x')}. איזו שורה תצליח?</p>`)+lab('',`${pre(`${N} n = ${nw(25)};`)}<div style="margin-top:16px">${mem(one(25),{n:0},{names:1})}</div><p class="cap" style="margin-top:12px">נסו כל שורה</p><div class="row cmd" id="r-b">${['int x = n;','int x = n.value;','int x = n.getValue();'].map((x,i)=>`<button data-i="${i}">${x}</button>`).join('')}</div><div class="msg" id="r-m" aria-live="polite"></div>`),
init(){$('#r-b').onclick=e=>{const i=e.target.closest('button')?.dataset.i;if(i==null)return;const ok=i==2;say($('#r-m'),[`שגיאת הידור. ${o('n')} מפנה לחוליה שלמה, עם ערך ועם ${o('next')}. אי אפשר להכניס חוליה למשתנה מטיפוס ${o('int')}.`,`כמעט. הערך באמת נמצא שם, אבל ${o('value')} היא תכונה פרטית, ומחוץ למחלקה אין אליה גישה. איזו פעולה מחזירה אותה?`,`הצלחתם! החוליה היא כמו קופסה, והערך נמצא בתוכה. ${o('getValue')} מוציאה את הערך. ההבדל הזה ילווה אתכם בכל התחנות.`][i],ok?'ok':'no');if(ok)flag('s1r')}}},

{k:'watch',n:'רואים',h:'רואים: החוליה והערך שלה',need:['s1w'],
html:guide('bit-left',`<p>עקבו אחרי שני דברים: מה קורה לחוליה, ומה קורה למשתנה ${o('x')}.</p>`)+lab('','<div id="w-t"></div>'),
init(){const g=(v,vars={n:0},vals={x:25})=>()=>mem(one(v),vars,{vals});
 trace($('#w-t'),{id:'s1w',code:`${N} n = ${nw(25)};\nint x = n.getValue();\nn.setValue(40);\n${N} p = n.getNext();\n\nSystem.out.println(x);\nSystem.out.println(n);\nSystem.out.println(n.hasNext());`,steps:[
 {l:0,g:g(25,{n:0},{}),out:'',m:`נוצרה חוליה. הערך שלה הוא 25, ו־${o('next')} הוא ${o('null')}, כי עוד אין חוליה אחריה.`},
 {l:1,g:g(25),out:'',m:`${o('getValue')} החזירה את המספר 25, והוא נשמר ב־${o('x')}. שימו לב: מ־${o('x')} לא יוצא חץ. זה מספר, ולא הפניה.`},
 {l:2,g:g(40),out:'',m:`הערך בחוליה השתנה ל־40. ${o('x')} נשאר 25, כי הוא עותק של המספר.`},
 {l:3,g:g(40,{n:0,p:null}),out:'',m:`${o('getNext')} מחזירה את מה ששמור ב־${o('next')}. אין חוליה הבאה, ולכן ${o('p')} הוא ${o('null')}.`},
 {l:5,g:g(40,{n:0,p:null}),out:'25',m:`מודפס הערך של ${o('x')}.`},
 {l:6,g:g(40,{n:0,p:null}),out:'25\n40',m:`כשמדפיסים חוליה, מופעלת ${o('toString')}, והיא מחזירה את הערך כמחרוזת. לכן מודפס 40.`},
 {l:7,g:g(40,{n:0,p:null}),out:'25\n40\nfalse',m:`אין חוליה אחרי ${o('n')}, ולכן מודפס ${o('false')}.`}]})}},

{k:'predict',n:'מנבאים',h:'מנבאים: ערך או חוליה?',need:['s1p1','s1p2','s1p3'],
html:guide('bit-think',`<p>לפני שעונים, שאלו את עצמכם: הפעולה מחזירה ערך, חוליה, או ${o('null')}?</p>`)+lab('','<div id="p-q"></div>'),
init(){const two=mem([{v:4,nx:1},{v:7,nx:null}],{n:0});quiz($('#p-q'),[
 {id:'s1p1',t:`מה צריך לכתוב במקום סימני השאלה?`,code:'Node<String> n = new Node<String>("שלום");\n??? s = n.getValue();',op:[o('Node<String>'),o('String'),o('Node')],a:1,w:`${o('getValue')} מחזירה את הערך, והערך בחוליה הזאת הוא מחרוזת.`,h:['זה הטיפוס של החוליה כולה. מה יש בתוכה?','','זה הטיפוס של החוליה. מה יש בתוכה?']},
 {id:'s1p2',t:`ומה צריך לכתוב כאן?`,code:'??? p = n.getNext();',g:two,op:[o('Node<Integer>'),o('int'),o('Integer')],a:0,w:`${o('getNext')} מחזירה את החוליה של 7, ולא את המספר 7.`,h:['',`מ־${o('next')} יוצא חץ. לאן הוא מוביל, למספר או לחוליה?`,`מ־${o('next')} יוצא חץ. לאן הוא מוביל, למספר או לחוליה?`]},
 {id:'s1p3',t:`מה יקרה כשנכתוב ${o('n.getNext().getValue()')}?`,g:mem(one(9),{n:0}),op:['יוחזר 9','יוחזר '+o('null'),'תתקבל שגיאה'],a:2,w:`${o('n.getNext()')} מחזירה ${o('null')}, ואי אפשר לבקש ערך ממשהו שאינו חוליה. התוצאה: ${o('NullPointerException')}. לכן בודקים קודם עם ${o('hasNext')}.`,h:[`9 הוא הערך של ${o('n')} עצמה. לאן מובילה ${o('getNext')}?`,`זה מה שמחזירה ${o('n.getNext()')}. ומה קורה כשמפעילים עליו ${o('getValue')}?`]}])}},

{k:'lab',n:'מתנסים',h:'מתנסים: עובדים על חוליות',need:['s1l0','s1l1','s1l2'],
html:guide('noa-left',`<p>יש לכם שתי חוליות שלא מחוברות זו לזו. שלוש משימות, ובכל אחת צריך לבחור: לשנות ערך, או לשנות את ${o('next')}?</p>`)
+lab('',`<ul class="goal" id="l-goal"></ul><div id="l-g"></div><p class="cap" style="margin-top:12px">מה הודפס</p><div class="out" id="l-o"></div><p class="cap" style="margin-top:14px">לחצו על פקודה כדי לבצע אותה</p><div class="row cmd" id="l-c"></div><div class="msg" id="l-m" aria-live="polite"></div><div class="row"><button id="l-u">ביטול הפקודה האחרונה</button><button id="l-r">התחלת המשימה מחדש</button><button class="main" id="l-n" hidden>למשימה הבאה</button></div>`),
init(){const G=[`הגדילו ב־1 את הערך של ${o('n')}`,`העתיקו את הערך של ${o('n')} אל ${o('p')}, בלי לחבר בין החוליות`,`הדפיסו ${o('true')}`];let k=[0,1,2].find(i=>!S.f['s1l'+i])??0,M,H,ok;
 const win=()=>[M.d[0].v==7,M.v.p===1&&M.d[1].v==M.d[0].v&&M.d[0].nx==null,M.out.at(-1)=='true'][k];
 const CMD=[['x = n.getValue();',()=>{M.x=M.d[0].v;return[`המספר ${M.x} הועתק ל־${o('x')}. החוליה לא השתנתה.`]}],
 ['n.setValue(x + 1);',()=>{if(M.x==null)return[`${o('x')} עוד לא קיבל ערך. מאיפה תיקחו אותו?`,'no',1];M.d[0].v=M.x+1;return[`הערך של ${o('n')} הוא עכשיו ${M.x+1}.`]}],
 ['p.setValue(n.getValue());',()=>{if(M.v.p==null)return[`${o('p')} הוא ${o('null')}, ולכן אין חוליה לשנות. ב־Java תתקבל השגיאה ${o('NullPointerException')}.`,'no',1];M.d[1].v=M.d[0].v;return['הערך הועתק מחוליה לחוליה. אלה עדיין שתי חוליות שונות, שבמקרה כתוב בהן אותו מספר.']}],
 ['n.setNext(p);',()=>{const on=M.v.p!=null;M.d[0].nx=M.v.p;return[on?`${o('n')} מחוברת עכשיו לחוליה של ${o('p')}. הערכים לא השתנו.`:`${o('p')} הוא ${o('null')}, ולכן גם ${o('next')} של ${o('n')} הוא ${o('null')}.`]}],
 ['p = n.getNext();',()=>{const l=M.v.p!=null&&M.d[0].nx==null;M.v.p=M.d[0].nx;return M.v.p==null?[`אחרי ${o('n')} אין חוליה, ולכן ${o('p')} הוא עכשיו ${o('null')}.${l?' אל החוליה השנייה כבר אי אפשר להגיע.':''}`,l?'no':'']:[`${o('p')} מפנה לחוליה שאחרי ${o('n')}. היא כבר הייתה שם, ולכן דבר לא השתנה.`]}],
 ['System.out.println(n.hasNext());',()=>{const h=M.d[0].nx!=null;M.out.push(String(h));return[h?`${o('next')} מפנה לחוליה, ולכן מודפס ${o('true')}.`:`${o('next')} הוא ${o('null')}, ולכן מודפס ${o('false')}.`]}]];
 const draw=()=>{$('#l-goal').innerHTML=G.map((g,i)=>`<li class="${S.f['s1l'+i]||i==k&&ok?'ok':i==k?'now':''}">משימה ${i+1}: ${g}</li>`).join('');$('#l-g').innerHTML=mem(M.d,M.v,{fade:1,names:1,vals:M.x==null?{}:{x:M.x}});$('#l-o').textContent=M.out.join('\n');$('#l-c').innerHTML=CMD.map((c,i)=>`<button data-c="${i}" ${ok?'disabled':''}>${esc(c[0])}</button>`).join('');$('#l-u').disabled=!H.length||ok;$('#l-n').hidden=!ok||k==2};
 const start=()=>{M={d:[{v:6,nx:null},{v:2,nx:null}],v:{n:0,p:1},x:null,out:[]};H=[];ok=false;draw();say($('#l-m'),['קודם מוציאים את הערך, ואחר כך מחזירים ערך חדש.','מעתיקים ערך, לא חוליה.',`מה צריך לקרות כדי ש־${o('hasNext')} תחזיר ${o('true')}?`][k])};start();
 $('#l-c').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;const i=b.dataset.c,sn=JSON.stringify(M);let[m,cl='',no]=CMD[i][1]();if(!no)H.push(sn);ok=win();if(ok){flag('s1l'+k);cl='ok';m+=k<2?' המשימה הושלמה!':' השלמתם את כל המשימות!'}draw();say($('#l-m'),m,cl);(ok&&k<2?$('#l-n'):$(`#l-c [data-c="${i}"]`)).focus({preventScroll:true})};
 $('#l-u').onclick=()=>{M=JSON.parse(H.pop());draw();say($('#l-m'),'הפקודה האחרונה בוטלה.')};$('#l-r').onclick=start;$('#l-n').onclick=()=>{k++;start()}}},

{k:'code',n:'קוד',h:'עוברים לקוד',need:['s1c1','s1c2'],
html:codeGuide(3,'ליצור חוליה אחת, לקרוא את הערך שלה ולשנות אותו.')
+lab('שאלה 1: סדרו את השורות','<p>התוכנית יוצרת חוליה, מכפילה את הערך שלה ב־2 ומדפיסה אותו. שורה אחת מיותרת.</p><div id="c-o"></div>')
+lab('שאלה 2: השלימו את המחלקה','<p>לפניכם המחלקה <x-o>Node</x-o>. בחרו מה חסר בכל מקום.</p><div id="c-f"></div>')
+lab('שאלה 3: כתבו פעולה שלמה',`<p>כתבו פעולה ${o('swapValues')} שמקבלת שתי חוליות של מספרים שלמים, ומחליפה בין הערכים שלהן. ${o('next')} של החוליות לא משתנה.</p><p>האתר לא מריץ את הקוד, אז השוו לפתרון והריצו גם בסביבת הפיתוח.</p><textarea id="c-t" aria-label="הפעולה שלכם" spellcheck="false"></textarea><details><summary>השוואה לפתרון</summary>${pre(`public static void swapValues(${N} a, ${N} b)\n{\n    int temp = a.getValue();\n    a.setValue(b.getValue());\n    b.setValue(temp);\n}`)}<p style="margin-top:14px">בדקו את עצמכם:</p><ul class="tick"><li>שמרתם את הערך הראשון לפני ששיניתם אותו?</li><li>המשתנה ${o('temp')} שומר מספר, ולכן הטיפוס שלו הוא ${o('int')} ולא ${o('Node<Integer>')}?</li><li>השתמשתם רק ב־${o('getValue')} וב־${o('setValue')}?</li></ul></details>`),
init(){order($('#c-o'),{id:'s1c1',pool:['n.setValue(x * 2);','int x = n.getNext();','System.out.println(n.getValue());',`${N} n = ${nw(15)};`,'int x = n.getValue();'],ok:[3,4,0,2],yes:'נכון! מוציאים את הערך, מחשבים, ומחזירים אותו לחוליה. יודפס 30.',
 why:C=>C.includes(1)?`${o('getNext')} מחזירה חוליה, ולא מספר. איזו פעולה מחזירה את הערך?`:C.length<4?'חסרות שורות. צריך ליצור, להוציא, לשנות ולהדפיס.':C[0]!=3?`אי אפשר להשתמש ב־${o('n')} לפני שיוצרים את החוליה.`:C.indexOf(0)<C.indexOf(4)?`השורה שמכפילה משתמשת ב־${o('x')} לפני שהוא קיבל ערך.`:'ההדפסה צריכה לבוא אחרי השינוי.'});
 fill($('#c-f'),{id:'s1c2',code:`public class Node<T>
{
    private T value;
    private [[0]] next;

    public Node(T x)
    {
        this.value = x;
        this.next = [[1]];
    }

    public T getValue()
    {
        return [[2]];
    }

    public boolean hasNext()
    {
        return [[3]];
    }
}`,opts:[['T','Node<T>','int'],['null','x','next'],['this.next','this.value','x'],['this.next == null','this.value != null','this.next != null']],ans:['Node<T>','null','this.value','this.next != null'],yes:'מצוין! זה הלב של המחלקה: ערך אחד, והפניה אחת לחוליה הבאה.',hint:[`${o('T')} הוא הטיפוס של הערך. ${o('next')} מפנה לחוליה שלמה.`,'חוליה חדשה עוד לא מחוברת לאף חוליה.','איזו תכונה שומרת את הערך?',`הפעולה מחזירה ${o('true')} כשיש חוליה הבאה.`]});
 const t=$('#c-t');t.value=S.text.s1||'';t.oninput=()=>{S.text.s1=t.value;save()}}},

{k:'bug',n:'באג',h:'צדים את הבאג',need:['s1b1','s1b2','s1b3'],
html:guide('noa-right',`<p>בכל קוד יש שורה אחת שגורמת לתקלה. לחצו עליה. רמז: שוב ושוב מתבלבלים בין הערך לחוליה.</p>`)+'<div id="b-l"></div>',
init(){bugs($('#b-l'),[{id:'s1b1',t:'רצינו להדפיס את הערך של החוליה השנייה, אבל יש שגיאת הידור',code:`${N} p = ${nw(7)};\n${N} n = ${nw(4,'p')};\nint x = n.getNext();\nSystem.out.println(x);`,bad:2,w:`${o('getNext')} מחזירה חוליה, ו־${o('x')} הוא מספר. התיקון: ${o('n.getNext().getValue()')}`,h:'השורה הזאת בסדר. בכל שורה, השוו בין הטיפוס של המשתנה לבין מה שמציבים בו.'},
 {id:'s1b2',t:'רצינו להוסיף 5 לערך שבחוליה, אבל עדיין מודפס 10',code:`${N} n = ${nw(10)};\nint x = n.getValue();\nx = x + 5;\nSystem.out.println(n.getValue());`,bad:2,w:`השורה הזאת משנה רק את המספר ב־${o('x')}. כדי לשנות את החוליה כותבים ${o('n.setValue(x + 5);')}`,h:'השורה הזאת בסדר. איפה התכוונו לשנות את החוליה, ומה השתנה בפועל?'},
 {id:'s1b3',t:`הפעולה צריכה להחזיר ${o('true')} כשאין חוליה אחרי ${o('n')}, אבל היא מחזירה ${o('false')}`,code:`public static boolean isLast(${N} n)\n{\n    return n.getValue() == null;\n}`,bad:2,w:`הבדיקה היא על הערך, במקום על ההפניה. התיקון: ${o('return n.getNext() == null;')} או ${o('return !n.hasNext();')}`,h:'הכותרת תקינה. מה בדיוק נבדק בגוף הפעולה?'}])}},

exitStep({st:1,Q:EXIT,yes:'אתם יודעים להבדיל בין חוליה לערך. בתחנה הבאה מחברים חוליות לשרשרת!',no:'כדאי לתרגל עוד קצת. לפני כל שורה שאלו: יש לי ביד ערך, או חוליה?'})
]};
}
