(function(){var $=E.$,s=E.s,esc=E.esc;
$('#nm').value=s.settings.name||'';$('#goal').value=s.settings.goal||30;$('#dk').checked=!!s.settings.dark;$('#rem').checked=!!s.settings.reminders;$('#tm').value=s.settings.studyTime||'19:00';
$('#nm').oninput=function(){s.settings.name=this.value;E.save()};$('#goal').oninput=function(){s.settings.goal=+this.value||30;E.save()};
$('#dk').onchange=function(){s.settings.dark=this.checked;E.theme();E.save()};$('#rem').onchange=function(){s.settings.reminders=this.checked;E.save()};$('#tm').onchange=function(){s.settings.studyTime=this.value;E.save()};
function acc(){var c=E.cloud,el=$('#acc');
 if(!c.on){el.innerHTML='<div class="note y ar">Firebase مش متفعّل. الموقع شغال والتقدم محفوظ على الجهاز ده بس. علشان تفعّل تسجيل الدخول والمزامنة املأ ملف <b>firebase-config.js</b> (الخطوات في ملف الشرح).</div>';return}
 if(c.user){el.innerHTML='<p>Signed in as <b>'+esc(c.user.email||c.user.displayName||c.user.uid)+'</b></p><div class="note g sm ar">التقدم بيتزامن مع حسابك.</div><div class="row mt"><button class="btn ghost" id="lo">Sign out</button></div>';$('#lo').onclick=function(){E.logout()};return}
 el.innerHTML='<div class="row"><button class="btn" id="gg">Continue with Google</button></div><div class="mt"><input class="t mb" id="em" type="email" placeholder="Email"><input class="t mb" id="pw" type="password" placeholder="Password (6+ chars)"><div class="row"><button class="btn ghost" id="li">Sign in</button><button class="btn ghost" id="su">Create account</button></div></div><div class="sm mt" id="am"></div>';
 var msg=function(t){$('#am').textContent=t};
 $('#gg').onclick=function(){E.loginGoogle().catch(function(e){msg(e.message)})};
 $('#li').onclick=function(){E.loginEmail($('#em').value,$('#pw').value).catch(function(e){msg(e.message)})};
 $('#su').onclick=function(){E.registerEmail($('#em').value,$('#pw').value).catch(function(e){msg(e.message)})}}
$('#push').onclick=function(){var m=$('#pmsg');if(!E.cloud.on||!E.cloud.user){m.textContent='سجّل دخول بـ Firebase الأول.';return}
 Notification.requestPermission().then(function(p){if(p!=='granted'){m.textContent='لازم تسمح بالإشعارات من المتصفح.';return}return E.registerPush().then(function(t){if(!t){m.textContent='ناقص VAPID في firebase-config.js أو المتصفح مش بيدعم FCM.';return}s.settings.push=true;s.settings.fcmToken=t;E.save();m.textContent='تم تفعيل Push. التذكير بيوصل لو دالة Vercel المجدولة متفعّلة.'})}).catch(function(e){m.textContent='فشل التفعيل: '+e.message})};
$('#exp').onclick=function(){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(s,null,2)],{type:'application/json'}));a.download='en90-progress.json';a.click()};
$('#imp').onchange=function(){var f=this.files[0];if(!f)return;f.text().then(function(t){var o=JSON.parse(t);if(!o||typeof o.days!=='object'){E.toast('ملف غير صالح');return}Object.assign(s,o);E.save();E.toast('Imported');setTimeout(function(){location.reload()},600)}).catch(function(){E.toast('ملف غير صالح')})};
$('#rst').onclick=function(){if(confirm('Delete all progress on this device? لا يمكن التراجع.')){localStorage.removeItem('en90.v2');location.reload()}};
E.on(acc);acc();
})();
