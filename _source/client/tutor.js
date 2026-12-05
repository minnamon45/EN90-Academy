(function(){var $=E.$,esc=E.esc,msgs=[],on=false;
function draw(){$('#chat').innerHTML=msgs.map(function(m){return '<div class="msg '+(m.role==='user'?'u':'a')+'" dir="auto">'+esc(m.content)+'</div>'}).join('')||'<div class="mut ar">اسأل عن قاعدة، صحّح جملة، أو اطلب Role play.</div>';$('#chat').scrollTop=1e9}
fetch('/api/tutor').then(function(r){return r.json()}).then(function(j){on=!!j.enabled;$('#tstat').textContent=on?'المدرس الذكي شغال.':'المدرس الذكي مش متفعّل. لازم الموقع يكون على Vercel وتضيف AI_API_KEY (شوف ملف الشرح).'}).catch(function(){$('#tstat').textContent='المدرس الذكي مش متاح هنا. بيشتغل بس لما الموقع يكون على Vercel ومعاه AI_API_KEY.'});
function send(){var v=$('#inp').value.trim();if(!v)return;if(!on){E.toast('المدرس الذكي مش متفعّل');return}msgs.push({role:'user',content:v});$('#inp').value='';draw();
 fetch('/api/tutor',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:msgs.slice(-12),level:'A1',day:E.nextDay()})}).then(function(r){return r.json()}).then(function(j){msgs.push({role:'assistant',content:j.reply||j.error||'Error'});draw()}).catch(function(){msgs.push({role:'assistant',content:'تعذر الاتصال.'});draw()})}
$('#send').onclick=send;$('#inp').onkeydown=function(e){if(e.key==='Enter')send()};draw();
})();
