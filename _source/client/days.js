(function(){var D=window.D,$=E.$,q=$('#q');
var f=function(n){return 'day-'+String(n).padStart(2,'0')+'.html'};
function render(){var s=q.value.toLowerCase().trim(),cur=E.nextDay(),h='';
 D.phases.forEach(function(p){var ws=D.weeks.filter(function(w){return w.phase===p.id}),body='';
  ws.forEach(function(w){var ds=w.days.map(function(n){return D.days[n-1]}).filter(function(d){return !s||(d.t+' '+d.a+' '+d.day+' '+w.t).toLowerCase().indexOf(s)>=0});if(!ds.length)return;
   body+='<h3 class="mt">Week '+w.week+': '+E.esc(w.t)+' <span class="mut sm ar">'+E.esc(w.a)+'</span></h3><div class="g2">'+ds.map(function(d){var ok=E.dayDone(d.day);return '<a class="day rv'+(ok?' done':'')+(d.day===cur?' cur':'')+'" href="'+f(d.day)+'"><span>'+(ok?'✅':d.kind==='lesson'?'▶️':'📝')+'</span><div style="min-width:0"><div class="b" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">Day '+d.day+': '+E.esc(d.t)+'</div><div class="tn">'+(d.kind==='lesson'?E.tasksDone(d.day)+'/7 tasks':d.kind)+'</div></div></a>'}).join('')+'</div>'});
  if(body)h+='<section class="card mb"><h2>Phase '+p.id+': '+E.esc(p.name)+'</h2><div class="ar mut sm" style="text-align:start">'+E.esc(p.ar)+' · Days '+p.days+'</div>'+body+'</section>'});
 $('#list').innerHTML=h||'<div class="note c">No days match. جرّب كلمة تانية.</div>';E.anim()}
q.oninput=render;E.on(render);render();
})();
