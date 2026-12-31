/* תחנה 0: בדיקת מוכנות, עצמים והפניות. שבעת שלבי המעגל. need = המשימות שמסמנות את השלב כהושלם */
{
const stu=(n,g)=>`new Student("${n}", ${g})`,NOA={n:'נועה',g:80},DANA={n:'דנה',g:70};
const RID=`Student a = ${stu('נועה',80)};\nStudent backup = a;\na.setGrade(95);\nSystem.out.println(backup.getGrade());`;
const EXIT=[
{id:'s0e1',s:'watch',t:'כמה עצמים מסוג Student נוצרו?',code:`Student a = ${stu('נועה',80)};\nStudent b = a;\nStudent c = ${stu('דנה',70)};`,op:['3','1','2'],a:2,w:`עצם נוצר רק כשכותבים ${o('new')}. ${o('b')} מפנה לעצם שכבר קיים.`,
 x:{id:'s0x1',t:'ועכשיו: כמה עצמים נוצרו כאן?',code:`Student a = ${stu('נועה',80)};\nStudent b = a;\nStudent c = b;`,op:['1','2','3'],a:0,w:'שלושת המשתנים מפנים לאותו עצם.',h:['',`ספרו כמה פעמים מופיעה המילה ${o('new')}.`,`ספרו כמה פעמים מופיעה המילה ${o('new')}.`]}},
{id:'s0e2',s:'lab',t:'מה יודפס?',code:`Student a = ${stu('נועה',60)};\nStudent b = a;\nb.setGrade(90);\nSystem.out.println(a.getGrade());`,op:['60','90','שגיאה'],a:1,w:`יש כאן עצם אחד ושתי הפניות אליו, ולכן השינוי דרך ${o('b')} נראה גם דרך ${o('a')}.`,
 x:{id:'s0x2',t:'ועכשיו: מה יודפס?',code:`Student a = ${stu('נועה',60)};\nStudent b = ${stu('נועה',60)};\nb.setGrade(90);\nSystem.out.println(a.getGrade());`,op:['90','60'],a:1,w:`הפעם יש שני ${o('new')}, ולכן שני עצמים נפרדים. רק השני השתנה.`,h:[`ציירו את הזיכרון: כמה עצמים יש, ולאיזה מהם מפנה ${o('a')}?`]}},
{id:'s0e3',s:'predict',t:'מה יודפס?',code:`Student a = ${stu('נועה',70)};\nStudent b = a;\na = null;\nSystem.out.println(b.getGrade());`,op:['70',o('null'),'שגיאה'],a:0,w:`ההצבה שינתה רק את המשתנה ${o('a')}. העצם נשאר, ו־${o('b')} עדיין מפנה אליו.`,
 x:{id:'s0x3',t:'ועכשיו: מה יודפס?',code:`Student a = ${stu('נועה',70)};\nStudent b = a;\na = ${stu('דנה',50)};\nSystem.out.println(b.getName());`,op:['דנה','נועה'],a:1,w:`${o('a')} עבר לעצם חדש. ${o('b')} נשאר עם העצם הראשון.`,h:[`איזה משתנה השתנה בשורה השלישית, ${o('a')} או ${o('b')}?`]}}];

ST[0]={title:'בדיקת מוכנות',sub:'עצמים והפניות: מה שצריך לדעת לפני שבונים שרשרת.',
sheet:`<div class="row"><h2 id="sheet-h">דף עזר: עצמים והפניות</h2><button data-x>סגירה</button></div><table><tr><th>בקוד</th><th>מה קורה בזיכרון</th></tr>${[[`Student a = ${stu('נועה',80)};`,'נוצר עצם חדש, ו־a מפנה אליו'],['b = a;','לא נוצר עצם. b מפנה לאותו עצם כמו a'],['b.setGrade(95);','העצם עצמו משתנה, וכל מי שמפנה אליו רואה את השינוי'],['a = null;','a לא מפנה לשום עצם. העצם עצמו לא משתנה'],['int y = x;','במשתנה פשוט מועתק הערך עצמו']].map(([a,b])=>`<tr><td>${o(a)}</td><td>${b}</td></tr>`).join('')}</table>`,
steps:[
{k:'riddle',n:'חידה',h:'החידה: הגיבוי שהשתנה',need:['s0r'],
html:guide('noa-think',`<p>לפני ששיניתי את הציון שלי שמרתי גיבוי, כדי לזכור את הציון הישן. מה יודפס, לדעתכם?</p>`)+lab('',`${pre(RID)}<p class="cap" style="margin-top:16px">מה הניחוש שלכם?</p><div class="row" id="r-b"><button>80</button><button>95</button></div><div class="msg" id="r-m" aria-live="polite"></div>`),
init(){$('#r-b').onclick=e=>{const b=e.target.closest('button');if(!b)return;const ok=b.textContent=='95';$$('#r-b button').forEach(x=>{x.disabled=true});say($('#r-m'),`${ok?'ניחשתם נכון: מודפס 95.':'מודפס 95, ולא 80!'} שינינו רק את ${o('a')}, אז איך גם ${o('backup')} השתנה? בשלב הבא נציץ לתוך הזיכרון.`,ok?'ok':'');flag('s0r')}}},

{k:'watch',n:'רואים',h:'רואים: מה קורה בזיכרון',need:['s0w'],
html:guide('bit-left',`<p>מתחילים ממשתנים פשוטים, ואחר כך עוברים לעצמים. שימו לב מה בדיוק מועתק בכל הצבה.</p>`)+lab('','<div id="w-t"></div>'),
init(){const I={x:{v:5}},J={x:{v:5},y:{v:5}},Z={x:{v:5},y:{v:7}};
 trace($('#w-t'),{id:'s0w',code:`int x = 5;\nint y = x;\ny = 7;\n\nStudent a = ${stu('נועה',80)};\nStudent b = a;\nb.setGrade(95);\n\nSystem.out.println(x);\nSystem.out.println(a.getGrade());`,steps:[
 {l:0,g:()=>objs([],I),out:'',m:`במשתנה מטיפוס ${o('int')} שמור הערך עצמו, 5.`},
 {l:1,g:()=>objs([],J),out:'',m:`הערך 5 הועתק ל־${o('y')}. עכשיו יש שני ערכים נפרדים.`},
 {l:2,g:()=>objs([],Z),out:'',m:`${o('y')} השתנה ל־7, ו־${o('x')} נשאר 5.`},
 {l:4,g:()=>objs([NOA],{a:0}),out:'',m:`המילה ${o('new')} יצרה עצם. במשתנה ${o('a')} לא שמור העצם, אלא הפניה אליו: החץ.`},
 {l:5,g:()=>objs([NOA],{a:0,b:0}),out:'',m:'גם כאן מועתק מה ששמור במשתנה, אבל הפעם זו ההפניה. יש שני חצים, ועדיין רק עצם אחד.'},
 {l:6,g:()=>objs([{n:'נועה',g:95}],{a:0,b:0}),out:'',m:`הולכים בעקבות החץ של ${o('b')}, ומשנים את הציון של העצם.`},
 {l:8,g:()=>objs([{n:'נועה',g:95}],{a:0,b:0}),out:'5',m:`${o('x')} הוא עדיין 5.`},
 {l:9,g:()=>objs([{n:'נועה',g:95}],{a:0,b:0}),out:'5\n95',m:`${o('a')} מפנה לאותו עצם, ולכן מודפס 95. זה הפתרון של החידה: הגיבוי של נועה היה רק עוד חץ לאותו עצם.`}]})}},

{k:'predict',n:'מנבאים',h:'מנבאים: לאן יובילו החצים?',need:['s0p1','s0p2','s0p3'],
html:guide('bit-think',`<p>לפני שמריצים, חושבים. בכל שאלה, הציור מראה את הזיכרון רגע לפני התשובה.</p>`)+lab('','<div id="p-q"></div>'),
init(){quiz($('#p-q'),[
 {id:'s0p1',t:'מה יודפס?',code:`Student a = ${stu('נועה',80)};\nStudent b = ${stu('נועה',80)};\nb.setGrade(95);\nSystem.out.println(a.getGrade());`,g:objs([NOA,{n:'נועה',g:95}],{a:0,b:1}),op:['95','80','שגיאה'],a:1,w:`הפעם יש שני עצמים, כי ${o('new')} מופיע פעמיים. הם נראו זהים, אבל שינוי באחד לא משפיע על השני.`,h:[`עקבו אחרי החץ של ${o('a')}. לאיזה עצם הוא מוביל?`,'','הקוד תקין. עקבו אחרי החצים.']},
 {id:'s0p2',t:`${o('a')} מפנה לנועה ו־${o('b')} מפנה לדנה. מה יקרה אחרי ${o('a = b;')}?`,g:objs([NOA,DANA],{a:0,b:1}),op:['נועה תהפוך לדנה',`${o('a')} ו־${o('b')} יתחלפו`,'שניהם יפנו לדנה'],a:2,w:'רק החץ של '+o('a')+' זז. אף חץ כבר לא מוביל אל נועה, ולכן אי אפשר להגיע אליה יותר. בשרשראות זו טעות נפוצה מאוד.',h:['העצמים לא השתנו. ההצבה משנה רק את המשתנה שמצד שמאל.',`${o('b')} נמצא בצד ימין, ולכן הוא לא משתנה.`]},
 {id:'s0p3',t:`${o('a')} הוא ${o('null')}. מה יקרה כשנכתוב ${o('a.getGrade()')}?`,g:objs([],{a:null}),op:['תתקבל שגיאה','יוחזר 0','יוחזר '+o('null')],a:0,w:`אין חץ, ולכן אין עצם לפנות אליו. ב־Java תתקבל השגיאה ${o('NullPointerException')}.`,h:['','0 הוא ציון, ולכן צריך עצם ששומר אותו. האם יש כזה?',`${o('null')} שמור במשתנה עצמו. כדי להפעיל פעולה צריך עצם.`]}])}},

{k:'lab',n:'מתנסים',h:'מתנסים: אתם מזיזים את החצים',need:['s0l0','s0l1','s0l2'],
html:guide('noa-left',`<p>שלוש משימות. בכל אחת לוחצים על פקודות, ורואים מיד מה קורה בזיכרון. אפשר תמיד לבטל.</p>`)
+lab('',`<ul class="goal" id="l-goal"></ul><div id="l-g"></div><p class="cap" style="margin-top:14px">לחצו על פקודה כדי לבצע אותה</p><div class="row cmd" id="l-c"></div><div class="msg" id="l-m" aria-live="polite"></div><div class="row"><button id="l-u">ביטול הפקודה האחרונה</button><button id="l-r">התחלת המשימה מחדש</button><button class="main" id="l-n" hidden>למשימה הבאה</button></div>`),
init(){const G=[`הציון של נועה צריך להיות 100. אין פקודה שמשנה אותו דרך ${o('a')}`,'שלושת המשתנים צריכים להפנות לאותו עצם',`החליפו: ${o('a')} יפנה לדנה, ו־${o('b')} יפנה לנועה`];let k=[0,1,2].find(i=>!S.f['s0l'+i])??0,M,H,ok;
 const V=()=>M.v,nm=i=>i==null?o('null'):'העצם של '+M.o[i].n,win=()=>[M.o[0].g==100,V().a!=null&&V().a===V().b&&V().b===V().c,V().a===1&&V().b===0][k];
 const set=(x,y)=>[`${x} = ${y};`,()=>{const old=V()[x];V()[x]=V()[y];const lost=old!=null&&!Object.values(V()).includes(old);return[`${o(x)} מפנה עכשיו אל ${nm(V()[x])}.${lost?` אף משתנה כבר לא מפנה אל ${nm(old)}, ואי אפשר להגיע אליו.`:''}`,lost&&k==2?'no':'']}];
 const gr=x=>[`${x}.setGrade(100);`,()=>{if(V()[x]==null)return[`${o(x)} הוא ${o('null')}, ולכן אין עצם לשנות. ב־Java תתקבל השגיאה ${o('NullPointerException')}.`,'no',1];M.o[V()[x]].g=100;return[`הציון של ${M.o[V()[x]].n} הוא עכשיו 100. החצים לא זזו.`]}];
 const CMD=[set('c','a'),set('a','b'),set('b','a'),set('b','c'),gr('b'),gr('c'),['c = new Student("אור", 60);',()=>{M.o=M.o.slice(0,2);M.o.push({n:'אור',g:60});V().c=2;return['נוצר עצם חדש, ו־'+o('c')+' מפנה אליו.']}]];
 const draw=()=>{$('#l-goal').innerHTML=G.map((g,i)=>`<li class="${S.f['s0l'+i]||i==k&&ok?'ok':i==k?'now':''}">משימה ${i+1}: ${g}</li>`).join('');$('#l-g').innerHTML=objs(M.o,V(),{fade:1});$('#l-c').innerHTML=CMD.map((c,i)=>`<button data-c="${i}" ${ok?'disabled':''}>${esc(c[0])}</button>`).join('');$('#l-u').disabled=!H.length||ok;$('#l-n').hidden=!ok||k==2};
 const start=()=>{M={o:[{...NOA},{...DANA}],v:{a:0,b:1,c:null}};H=[];ok=false;draw();say($('#l-m'),['איך עוד אפשר להגיע לעצם של נועה?','כל הצבה מזיזה חץ אחד.',`אם מתחילים ב־${o('a = b;')}, מה קורה לנועה?`][k])};start();
 $('#l-c').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;const i=b.dataset.c,sn=JSON.stringify(M);let[m,cl='',no]=CMD[i][1]();if(!no)H.push(sn);ok=win();if(ok){flag('s0l'+k);cl='ok';m+=[` המשימה הושלמה: שיניתם את נועה בלי לגעת ב־${o('a')}.`,' המשימה הושלמה: עצם אחד, שלושה חצים.',' השלמתם את כל המשימות! שמרתם את החץ לנועה לפני שהזזתם אותו. בשרשראות תעשו את זה שוב ושוב.'][k]}draw();say($('#l-m'),m,cl);(ok&&k<2?$('#l-n'):$(`#l-c [data-c="${i}"]`)).focus({preventScroll:true})};
 $('#l-u').onclick=()=>{M=JSON.parse(H.pop());draw();say($('#l-m'),'הפקודה האחרונה בוטלה.')};$('#l-r').onclick=start;$('#l-n').onclick=()=>{k++;start()}}},

{k:'code',n:'קוד',h:'עוברים לקוד',need:['s0c1','s0c2'],
html:codeGuide(3,'ליצור עצם חדש, להשתמש בתכונה שהיא הפניה, ולשנות עצם בתוך פעולה.')
+lab('שאלה 1: סדרו את השורות','<p>בנו גיבוי אמיתי, כך שיודפס הציון הישן, 80. שורה אחת מיותרת.</p><div id="c-o"></div>')
+lab('שאלה 2: השלימו את החסר',`<p>לכל תלמיד יש חבר, וגם החבר הוא תלמיד. לכן התכונה ${o('friend')} היא הפניה לעצם אחר מאותה מחלקה.</p><div id="c-f"></div>`)
+lab('שאלה 3: כתבו פעולה שלמה',`<p>כתבו פעולה ${o('bonus')} שמקבלת תלמיד ומוסיפה 5 נקודות לציון שלו. האתר לא מריץ את הקוד, אז השוו לפתרון והריצו גם בסביבת הפיתוח.</p><textarea id="c-t" aria-label="הפעולה שלכם" spellcheck="false"></textarea><details><summary>השוואה לפתרון</summary>${pre('public static void bonus(Student s)\n{\n    s.setGrade(s.getGrade() + 5);\n}')}<p style="margin-top:14px">בדקו את עצמכם:</p><ul class="tick"><li>שיניתם את העצם שהתקבל, ולא יצרתם עצם חדש?</li><li>הפעולה לא מחזירה כלום, ובכל זאת מי שקרא לה יראה את השינוי. יודעים להסביר למה?</li></ul></details>`),
init(){order($('#c-o'),{id:'s0c1',pool:['a.setGrade(95);','Student backup = a;','System.out.println(backup.getGrade());',`Student a = ${stu('נועה',80)};`,'Student backup = new Student(a.getName(), a.getGrade());'],ok:[3,4,0,2],yes:`נכון! עכשיו יש שני עצמים, ולכן השינוי ב־${o('a')} לא נוגע בגיבוי.`,
 why:C=>C.includes(1)?`השורה ${o('Student backup = a;')} לא יוצרת עצם חדש. זו בדיוק הבעיה מהחידה.`:C.length<4?'חסרות שורות. צריך עצם, גיבוי, שינוי והדפסה.':C[0]!=3?`השורה הראשונה משתמשת במשתנה שעוד לא הוגדר.`:C.indexOf(0)<C.indexOf(4)?'הגיבוי נוצר אחרי שהציון כבר השתנה, ולכן ישמור 95.':`משתמשים ב־${o('backup')} רק אחרי שיוצרים אותו, וההדפסה באה בסוף.`});
 fill($('#c-f'),{id:'s0c2',code:`public class Student
{
    private String name;
    private [[0]] friend;

    public Student getFriend()
    {
        return [[1]];
    }

    public void setFriend(Student friend)
    {
        this.friend = [[2]];
    }
}`,opts:[['String','int','Student'],['this.name','this.friend','Student'],['friend','null','this.friend']],ans:['Student','this.friend','friend'],yes:'נכון! עצם שמפנה לעצם אחר מאותה מחלקה הוא בדיוק הרעיון שממנו תיבנה חוליה.',hint:['החבר הוא תלמיד שלם, ולא רק שם.','הפעולה מחזירה את החבר ששמור בתכונה.','צריך לשמור את התלמיד שהתקבל כפרמטר.']});
 const t=$('#c-t');t.value=S.text.s0||'';t.oninput=()=>{S.text.s0=t.value;save()}}},

{k:'bug',n:'באג',h:'צדים את הבאג',need:['s0b1','s0b2','s0b3'],
html:guide('noa-right',`<p>בכל קוד יש שורה אחת שגורמת לתקלה. לחצו עליה.</p>`)+'<div id="b-l"></div>',
init(){bugs($('#b-l'),[{id:'s0b1',t:'רצינו לשמור את הציון הישן, אבל מודפס 95',code:RID,bad:1,w:`השורה הזאת מעתיקה רק את החץ. לגיבוי אמיתי יוצרים עצם חדש עם ${o('new')}.`,h:'השורה הזאת עושה מה שהתכוונו. באיזו שורה היה צריך להיווצר עצם חדש?'},
 {id:'s0b2',t:`רצינו להחליף בין ${o('a')} ל־${o('b')}, אבל שניהם מפנים לדנה`,code:`Student a = ${stu('נועה',80)};\nStudent b = ${stu('דנה',70)};\na = b;\nb = a;`,bad:[2,3],w:`אחרי ${o('a = b;')} אף משתנה לא מפנה לנועה, וכבר אין מה להציב ב־${o('b')}. קודם שומרים: ${o('Student temp = a;')}, ובסוף ${o('b = temp;')}`,h:'יצירת העצמים תקינה. ציירו את החצים אחרי כל הצבה.'},
 {id:'s0b3',t:'קראנו לפעולה עם נועה, אבל הציון שלה לא השתנה',code:'public static void perfect(Student s)\n{\n    s = new Student(s.getName(), 100);\n}',bad:2,w:`השורה הזאת מזיזה את החץ של ${o('s')} לעצם חדש, והעצם של נועה נשאר כמו שהיה. התיקון: ${o('s.setGrade(100);')}`,h:`הכותרת תקינה: ${o('s')} מקבל הפניה לנועה.`}])}},

exitStep({st:0,Q:EXIT,yes:'אתם מוכנים לפגוש את החוליה הראשונה!',no:'כדאי לתרגל עוד קצת לפני שממשיכים. ציירו חצים על דף, זה עוזר גם לי.'})
]};
}
