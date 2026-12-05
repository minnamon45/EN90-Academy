(function(){
var KEY='en90.v2';
var TASKS=[['grammar','Grammar','القاعدة',10],['vocab','Vocabulary','المفردات',10],['listening','Listening','الاستماع',8],['speaking','Speaking','المحادثة',10],['reading','Reading','القراءة',8],['writing','Writing','الكتابة',8],['quiz','Daily Quiz','اختبار اليوم',6]];
var W={grammar:20,vocabulary:15,listening:15,reading:15,writing:15,speaking:20};
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var today=function(){return new Date().toLocaleDateString('en-CA')};
var s={};try{s=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
s.days=s.days||{};s.sessions=s.sessions||{};s.results=s.results||[];s.vocab=s.vocab||{};s.u=s.u||0;
s.settings=Object.assign({name:'',dark:false,goal:30,reminders:false,studyTime:'19:00',timezone:(Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC'),push:false,fcmToken:null},s.settings||{});
var subs=[];var E={s:s,TASKS:TASKS,W:W,$:$,$$:$$,esc:esc,today:today};
E.on=function(f){subs.push(f)};var fire=function(){subs.forEach(function(f){try{f()}catch(e){console.error(e)}})};
var timer=null;
E.save=function(quiet){s.u=Date.now();try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}if(!quiet){clearTimeout(timer);timer=setTimeout(push,1500)}};
E.theme=function(){document.documentElement.classList.toggle('dark',!!s.settings.dark)};E.theme();
E.toast=function(m){var t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';document.body.appendChild(t)}t.textContent=m;t.classList.add('show');clearTimeout(t._t);t._t=setTimeout(function(){t.classList.remove('show')},2600)};
E.addMin=function(m){var d=today();s.sessions[d]=(s.sessions[d]||0)+m};
E.dayDone=function(n){return !!(s.days[n]&&s.days[n].completedAt)};
E.tasksDone=function(n){var d=s.days[n];return d?TASKS.filter(function(t){return d.tasks&&d.tasks[t[0]]}).length:0};
E.task=function(day,key,on){var d=s.days[day]=s.days[day]||{tasks:{}};d.tasks=d.tasks||{};var t=TASKS.filter(function(x){return x[0]===key})[0];
 if(on&&!d.tasks[key]){d.tasks[key]=1;if(t)E.addMin(t[3])}else if(!on){delete d.tasks[key]}
 var all=TASKS.every(function(x){return d.tasks[x[0]]});var was=!!d.completedAt;
 if(all&&!was){d.completedAt=new Date().toISOString();E.toast('Day '+day+' completed 🎉')}else if(!all&&was){delete d.completedAt}
 E.save();return all};
E.finishDay=function(day){var d=s.days[day]=s.days[day]||{tasks:{}};d.tasks={};TASKS.forEach(function(x){d.tasks[x[0]]=1});d.completedAt=d.completedAt||new Date().toISOString();E.addMin(30);E.save()};
E.addResult=function(r){r.id=r.id||(r.kind+'-'+Date.now());r.at=new Date().toISOString();s.results.push(r);if(s.results.length>300)s.results.shift();E.save()};
E.nextDay=function(){for(var n=1;n<=90;n++)if(!E.dayDone(n))return n;return 90};
E.doneCount=function(){var c=0;for(var n=1;n<=90;n++)if(E.dayDone(n))c++;return c};
E.streak=function(){var c=0,d=new Date();if(!(s.sessions[today()]>0))d.setDate(d.getDate()-1);for(;;){var k=d.toLocaleDateString('en-CA');if(s.sessions[k]>0){c++;d.setDate(d.getDate()-1)}else break}return c};
E.skillStats=function(){var o={};Object.keys(W).forEach(function(k){o[k]={c:0,t:0}});s.results.forEach(function(r){var b=r.bySkill||{};Object.keys(b).forEach(function(k){if(o[k]){o[k].c+=b[k].c;o[k].t+=b[k].t}})});return o};
E.avgQuiz=function(){var q=s.results.filter(function(r){return r.kind==='quiz'||r.kind==='exam'});return q.length?Math.round(q.reduce(function(a,r){return a+r.percent},0)/q.length):null};
E.saved=function(id){return !!(s.vocab[id]&&s.vocab[id].saved)};
E.toggleWord=function(id){var v=s.vocab[id]=s.vocab[id]||{box:0,due:0};v.saved=v.saved?0:1;E.save();return !!v.saved};
// ---- speech
var tts='speechSynthesis' in window;
E.speak=function(t,rate){if(!tts){E.toast('المتصفح ده مش بيدعم النطق');return}speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=rate||.85;var v=speechSynthesis.getVoices().filter(function(x){return x.lang.indexOf('en')===0})[0];if(v)u.voice=v;speechSynthesis.speak(u)};
E.speakLines=function(lines,rate,done){if(!tts){E.toast('المتصفح ده مش بيدعم النطق');return}speechSynthesis.cancel();lines.forEach(function(t,i){var u=new SpeechSynthesisUtterance(t.replace(/^[A-Za-z ]+:\s*/,''));u.lang='en-US';u.rate=rate||.85;if(i===lines.length-1&&done)u.onend=done;speechSynthesis.speak(u)})};
E.stop=function(){if(tts)speechSynthesis.cancel()};
var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
var norm=function(x){return x.toLowerCase().replace(/[^a-z0-9' ]/g,' ').split(/\s+/).filter(Boolean)};
E.compare=function(target,heard){var t=norm(target),h=norm(heard);var words=t.map(function(w){return {w:w,ok:h.indexOf(w)>=0}});return {words:words,percent:t.length?Math.round(words.filter(function(x){return x.ok}).length/t.length*100):0}};
E.recorder=function(el,target){var rec=false,mr=null,stt=null,url='',heard='',err='';
 function draw(){var c=heard?E.compare(target,heard):null;
  el.innerHTML='<div class="note"><div class="between"><div class="b" dir="auto">'+esc(target)+'</div><button type="button" class="btn sm ghost" data-say="'+esc(target)+'">🔊 Model</button></div><div class="row mt">'+(!rec?'<button type="button" class="btn sm" data-rec>🎤 Record</button>':'<button type="button" class="btn sm red" data-stop>■ Stop</button>')+(url?'<audio controls src="'+url+'"></audio>':'')+'</div>'+(err?'<div class="mt sm" style="color:var(--or)">'+esc(err)+'</div>':'')+(!SR?'<div class="tn mt">المتصفح ده مفيهوش Speech-to-Text. التسجيل شغال وتقدر تسمع نفسك وتقارن بالنموذج.</div>':'')+(c?'<div class="sm mt">We heard: <i>'+esc(heard)+'</i><div class="mt">'+c.words.map(function(w){return '<span class="'+(w.ok?'w-ok':'w-bad')+'">'+esc(w.w)+'</span>'}).join(' ')+'</div><div class="tn mt">Word match: '+c.percent+'%. ده تطابق كلمات فقط، مش تقييم للنطق. اسمع نفسك وقارن بالنموذج.</div></div>':'')+'</div>'}
 el.addEventListener('click',function(e){
  if(e.target.closest('[data-rec]')){err='';heard='';url='';
   navigator.mediaDevices.getUserMedia({audio:true}).then(function(stream){var ch=[];mr=new MediaRecorder(stream);mr.ondataavailable=function(ev){ch.push(ev.data)};mr.onstop=function(){url=URL.createObjectURL(new Blob(ch,{type:mr.mimeType}));stream.getTracks().forEach(function(t){t.stop()});draw()};mr.start();rec=true;
    if(SR){var r=new SR();r.lang='en-US';r.interimResults=false;r.onresult=function(ev){heard=ev.results[0][0].transcript;draw()};r.onerror=function(){};try{r.start()}catch(x){}stt=r}draw()}).catch(function(){err='مقدرناش نفتح الميكروفون. اسمح للموقع باستخدام الميكروفون من إعدادات المتصفح.';draw()});
  }else if(e.target.closest('[data-stop]')){if(mr&&mr.state==='recording')mr.stop();if(stt)try{stt.stop()}catch(x){}rec=false;draw()}});
 draw()};
// ---- quiz
var clean=function(x){return x.toLowerCase().replace(/[.,!?;]/g,'').replace(/\s+/g,' ').trim()};
function grade(q,a){if(q.type==='mcq')return a===q.answer;if(q.type==='fill')return typeof a==='string'&&q.answers.some(function(x){return clean(x)===clean(a)});if(q.type==='order')return Array.isArray(a)&&clean(a.join(' '))===clean(q.answer);if(q.type==='match'){var m=a||{};return q.pairs.every(function(p,i){return m[i]===p[1]})}return false}
var isA=function(a){return a!==undefined&&a!==''&&!(Array.isArray(a)&&!a.length)&&!(a&&typeof a==='object'&&!Array.isArray(a)&&!Object.keys(a).length)};
E.quiz=function(el,qs,o){o=o||{};var ans={},done=false;
 var rights=qs.map(function(q){return q.type==='match'?q.pairs.map(function(p){return p[1]}).sort(function(a,b){return a.localeCompare(b,'ar')}):[]});
 var cnt=function(){return qs.filter(function(_,i){return isA(ans[i])}).length};
 function draw(){var sc=done?qs.filter(function(q,i){return grade(q,ans[i])}).length:0;
  el.innerHTML='<div class="stack">'+qs.map(function(q,i){var ok=done&&grade(q,ans[i]),b='';
   if(q.type==='mcq')b=q.options.map(function(op,j){return '<label class="opt'+(ans[i]===j?' sel':'')+(done&&j===q.answer?' right':'')+'"><input type="radio" name="q'+i+'" data-q="'+i+'" data-v="'+j+'"'+(ans[i]===j?' checked':'')+(done?' disabled':'')+'><span dir="auto">'+esc(op)+'</span></label>'}).join('');
   if(q.type==='fill')b='<input class="t" data-q="'+i+'" data-fill="1" value="'+esc(ans[i]||'')+'"'+(done?' disabled':'')+' placeholder="Type your answer">';
   if(q.type==='order'){var ch=ans[i]||[],rem=q.words.slice();ch.forEach(function(w){var k=rem.indexOf(w);if(k>=0)rem.splice(k,1)});b='<div class="dz">'+(ch.map(function(w,k){return '<button type="button" class="chip sel" data-q="'+i+'" data-rm="'+k+'"'+(done?' disabled':'')+'>'+esc(w)+'</button>'}).join('')||'<span class="mut sm">Tap the words below</span>')+'</div><div>'+rem.map(function(w){return '<button type="button" class="chip" data-q="'+i+'" data-add="'+esc(w)+'"'+(done?' disabled':'')+'>'+esc(w)+'</button>'}).join(' ')+'</div>'}
   if(q.type==='match')b=q.pairs.map(function(p,k){return '<div class="row mb"><span class="b" style="flex:1">'+esc(p[0])+'</span><select class="t" style="flex:1" dir="auto" data-q="'+i+'" data-m="'+k+'"'+(done?' disabled':'')+'><option value="">—</option>'+rights[i].map(function(r){return '<option value="'+esc(r)+'"'+(((ans[i]||{})[k])===r?' selected':'')+'>'+esc(r)+'</option>'}).join('')+'</select></div>'}).join('');
   var cor=q.type==='mcq'?q.options[q.answer]:q.type==='fill'?q.answers[0]:q.type==='order'?q.answer:q.pairs.map(function(p){return p[0]+' = '+p[1]}).join(' | ');
   return '<div class="card q '+(done?(ok?'ok':'bad'):'')+'"><div class="between"><div class="b" dir="auto">'+(i+1)+'. '+(q.type==='order'?'Put the words in order:':q.type==='match'?'Match the words:':esc(q.q))+'</div>'+(q.script?'<button type="button" class="btn sm ghost" data-playq="'+i+'">🔊 Play audio</button>':'')+(done?'<span>'+(ok?'✅':'❌')+'</span>':'')+'</div>'+(q.passage?'<div class="note sm mb" dir="ltr">📖 '+esc(q.passage)+'</div>':'')+b+(done?'<div class="note '+(ok?'g':'o')+' mt" dir="auto">'+(ok?'':'<div class="b">Correct answer: '+esc(cor)+'</div>')+esc(q.why||'')+'</div>':'')+'</div>'}).join('')+
   (!done?'<div class="row"><button type="button" class="btn gold" data-submit'+(cnt()?'':' disabled')+'>'+(o.label||'Submit answers')+'</button><span class="mut sm qc">'+cnt()+'/'+qs.length+' answered</span></div>':'<div class="row"><div class="b">Score: '+sc+'/'+qs.length+' ('+Math.round(sc/qs.length*100)+'%)</div>'+(o.retry===false?'':'<button type="button" class="btn ghost" data-retry>Try again</button>')+'</div>')+'</div>'}
 function upd(){var c=$('.qc',el);if(c)c.textContent=cnt()+'/'+qs.length+' answered';var b=$('[data-submit]',el);if(b)b.disabled=!cnt()}
 el.addEventListener('click',function(e){var pq=e.target.closest('[data-playq]');if(pq){E.speakLines(qs[+pq.dataset.playq].script,.85);return}
  if(e.target.closest('[data-retry]')){ans={};done=false;draw();return}if(done)return;var t=e.target.closest('button,input');if(!t)return;
  if(t.dataset.rm!==undefined){var i=+t.dataset.q;ans[i]=(ans[i]||[]).filter(function(_,x){return x!==+t.dataset.rm});draw()}
  else if(t.dataset.add!==undefined){var j=+t.dataset.q;ans[j]=(ans[j]||[]).concat([t.dataset.add]);draw()}
  else if(t.type==='radio'){ans[+t.dataset.q]=+t.dataset.v;draw()}
  else if(t.hasAttribute('data-submit')){var by={},c=0,wrong=[];qs.forEach(function(q,i){var ok=grade(q,ans[i]);if(ok)c++;else wrong.push(q.type==='order'?q.answer:q.q||'');var k=q.skill||'grammar';by[k]=by[k]||{c:0,t:0};by[k].t++;if(ok)by[k].c++});
   done=true;draw();if(o.onFinish)o.onFinish({correct:c,total:qs.length,percent:Math.round(c/qs.length*100),bySkill:by,wrong:wrong})}});
 el.addEventListener('input',function(e){var t=e.target;if(t.dataset.fill){ans[+t.dataset.q]=t.value;upd()}});
 el.addEventListener('change',function(e){var t=e.target;if(t.dataset.m!==undefined){var i=+t.dataset.q;ans[i]=Object.assign({},ans[i]||{});ans[i][t.dataset.m]=t.value;upd()}});
 draw()};
// ---- generic delegated actions
document.addEventListener('click',function(e){
 var sy=e.target.closest('[data-say]');if(sy&&!sy.closest('.fc')){E.speak(sy.dataset.say);return}
 var tg=e.target.closest('[data-toggle]');if(tg){var el=$(tg.dataset.toggle);if(el){el.hidden=!el.hidden;tg.textContent=el.hidden?tg.dataset.off:tg.dataset.on}return}
 var mn=e.target.closest('.menu');if(mn){$('.drawer').classList.toggle('open');return}
 var th=e.target.closest('.theme');if(th){s.settings.dark=!s.settings.dark;E.theme();E.save();return}
 var sv=e.target.closest('[data-save]');if(sv){var on=E.toggleWord(sv.dataset.save);sv.textContent=on?'★ Saved':'☆ Save';sv.classList.toggle('gold',on);E.toast(on?'Added to Review':'Removed from Review');return}
});
document.addEventListener('input',function(e){var t=e.target;if(t.dataset&&t.dataset.kw){var kw=JSON.parse(t.dataset.kw),x=t.value,w=x.trim()?x.trim().split(/\s+/).length:0,f=kw.filter(function(k){return x.toLowerCase().indexOf(k.toLowerCase())>=0}).length;t.nextElementSibling.textContent=w+' words · Target words/structures used: '+f+'/'+kw.length+' ('+kw.join(', ')+')'}});
// ---- animations
E.anim=function(){var io='IntersectionObserver' in window?new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.08}):null;
 $$('.rv:not(.in)').forEach(function(el){io?io.observe(el):el.classList.add('in')});
 setTimeout(function(){$$('[data-w]').forEach(function(el){el.style.width=el.dataset.w+'%'});$$('[data-ring]').forEach(function(c){var r=+c.getAttribute('r'),L=2*Math.PI*r;c.style.strokeDasharray=L;c.style.strokeDashoffset=L*(1-(+c.dataset.ring)/100)});$$('[data-count]').forEach(function(el){var to=+el.dataset.count,t0=performance.now();(function f(t){var p=Math.min(1,(t-t0)/900);el.textContent=Math.round(to*p)+(el.dataset.suffix||'');if(p<1)requestAnimationFrame(f)})(t0)})},60)};
// ---- cloud (Firebase via CDN, optional)
var cfg=window.EN90_FIREBASE||{};var cloudOn=!!(cfg.apiKey&&cfg.projectId&&cfg.appId&&cfg.authDomain);
E.cloud={on:cloudOn,user:null};var fb=null;
function fbInit(){if(!cloudOn)return Promise.resolve(null);if(fb)return fb;var C='https://www.gstatic.com/firebasejs/10.12.2/';
 fb=Promise.all([import(C+'firebase-app.js'),import(C+'firebase-auth.js'),import(C+'firebase-firestore.js')]).then(function(m){var app=m[0].initializeApp(cfg);return {app:app,A:m[1],F:m[2],auth:m[1].getAuth(app),db:m[2].getFirestore(app)}});return fb}
function put(f,col,id,data){return f.F.setDoc(f.F.doc(f.db,col,id),Object.assign({},data,{updatedAt:Date.now()}))}
function push(){if(!cloudOn||!E.cloud.user)return;fbInit().then(function(f){var u=E.cloud.user.uid;
 put(f,'user_progress',u,{uid:u,days:s.days,sessions:s.sessions,results:s.results.slice(-100),vocab:s.vocab,u:s.u});
 put(f,'user_settings',u,{uid:u,settings:s.settings})}).catch(function(e){console.warn('sync',e)})}
function pull(f,user){var u=user.uid;return Promise.all([f.F.getDoc(f.F.doc(f.db,'user_progress',u)),f.F.getDoc(f.F.doc(f.db,'user_settings',u))]).then(function(r){
 var p=r[0].exists()?r[0].data():null,st=r[1].exists()?r[1].data():null;
 if(p&&(p.u||0)>s.u){s.days=p.days||{};s.sessions=p.sessions||{};s.results=p.results||[];s.vocab=p.vocab||{};if(st&&st.settings)Object.assign(s.settings,st.settings);s.u=p.u;E.save(true);E.theme();fire()}else push()})}
E.start=function(){if(!cloudOn)return;fbInit().then(function(f){f.A.onAuthStateChanged(f.auth,function(u){E.cloud.user=u;if(u)pull(f,u).catch(function(e){console.warn(e)});fire()})})};
E.loginGoogle=function(){return fbInit().then(function(f){return f.A.signInWithPopup(f.auth,new f.A.GoogleAuthProvider())})};
E.loginEmail=function(a,b){return fbInit().then(function(f){return f.A.signInWithEmailAndPassword(f.auth,a,b)})};
E.registerEmail=function(a,b){return fbInit().then(function(f){return f.A.createUserWithEmailAndPassword(f.auth,a,b)})};
E.logout=function(){return fbInit().then(function(f){return f.A.signOut(f.auth)})};
E.registerPush=function(){var vk=window.EN90_VAPID;if(!cloudOn||!vk)return Promise.resolve(null);return fbInit().then(function(f){var C='https://www.gstatic.com/firebasejs/10.12.2/';return import(C+'firebase-messaging.js').then(function(M){return M.isSupported().then(function(ok){if(!ok)return null;
 var q=new URLSearchParams({apiKey:cfg.apiKey,projectId:cfg.projectId,messagingSenderId:cfg.messagingSenderId||'',appId:cfg.appId});
 return navigator.serviceWorker.register('./firebase-messaging-sw.js?'+q.toString()).then(function(reg){return M.getToken(M.getMessaging(f.app),{vapidKey:vk,serviceWorkerRegistration:reg})})})})})};
// ---- boot
document.addEventListener('DOMContentLoaded',function(){E.anim();E.start();if('serviceWorker' in navigator&&location.protocol.indexOf('http')===0)navigator.serviceWorker.register('sw.js').catch(function(){});
 var nm=$$('[data-name]');nm.forEach(function(x){x.textContent=s.settings.name||''})});
window.E=E;
})();
