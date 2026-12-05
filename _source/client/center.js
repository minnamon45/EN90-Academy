(function(){var D=window.D,$=E.$,esc=E.esc,key=D.key==='listening'?'listening':D.key,tk=key;
function render(){var done=0;
 var h=D.days.map(function(d){var s=E.s.days[d.day],o=s&&s.tasks&&s.tasks[tk];if(o)done++;return '<a class="day rv'+(o?' done':'')+'" href="day-'+String(d.day).padStart(2,'0')+'.html#s-'+tk+'"><span>'+(o?'✅':'▶️')+'</span><div style="min-width:0"><div class="b" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">Day '+d.day+': '+esc(d.t)+'</div><div class="tn ar" style="text-align:start">'+esc(d.a)+'</div></div></a>'}).join('');
 $('#list').innerHTML=h;$('#sum').textContent=done+' of '+D.days.length+' days done in this skill';$('#sumb').style.width=(done/D.days.length*100)+'%';E.anim()}
E.on(render);render();
})();
