(function(){var D=window.D,$=E.$,esc=E.esc,L={assessment:'Weekly test',revision:'Revision',exam:'Phase exam'};
function render(){$('#list').innerHTML=D.days.map(function(d){var rs=E.s.results.filter(function(r){return r.kind==='exam'&&r.day===d.day}),last=rs[rs.length-1];
 return '<a class="card hov rv" href="day-'+String(d.day).padStart(2,'0')+'.html"><div class="between"><span class="badge '+(d.kind==='exam'?'g':'')+'">'+L[d.kind]+'</span><span class="tn">Day '+d.day+'</span></div><div class="b mt">'+esc(d.t)+'</div><div class="tn ar" style="text-align:start">'+esc(d.a)+'</div><div class="mt sm">'+(last?'Last score: <b>'+last.percent+'%</b> ('+rs.length+' attempt'+(rs.length>1?'s':'')+')':'<span class="mut">Not taken yet</span>')+'</div></a>'}).join('');E.anim()}
E.on(render);render();
})();
