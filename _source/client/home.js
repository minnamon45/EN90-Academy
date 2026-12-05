(function(){var D=window.D,$=E.$;
function render(){var n=E.doneCount(),nx=E.nextDay(),m=D.days[nx-1],pc=Math.round(n/90*100);
 $('#cta').href='day-'+String(nx).padStart(2,'0')+'.html';$('#cta').textContent=(n?'▶ Continue Day ':'▶ Start Day ')+nx;
 $('#ringt').textContent=pc+'%';var c=$('#ringc'),L=2*Math.PI*48;c.style.strokeDasharray=L;c.style.strokeDashoffset=L*(1-pc/100);
 $('#stDone').textContent=n;$('#stStreak').textContent=E.streak();var a=E.avgQuiz();$('#stAvg').textContent=a==null?'No data yet':a+'%';$('#stAvg').style.fontSize=a==null?'1.15rem':'';
 $('#stWords').textContent=Object.keys(E.s.vocab).filter(function(k){return E.s.vocab[k].saved}).length;
 var t=E.tasksDone(nx);$('#todayT').textContent="Day "+nx+": "+m.t;$('#todayN').textContent=m.kind==='lesson'?t+'/7':m.kind;$('#todayB').style.width=(m.kind==='lesson'?t/7*100:0)+'%';
 var f='day-'+String(nx).padStart(2,'0')+'.html';
 $('#todayL').innerHTML=m.kind==='lesson'?E.TASKS.map(function(k){var d=E.s.days[nx],o=d&&d.tasks&&d.tasks[k[0]];return '<a class="day'+(o?' done':'')+'" href="'+f+'#s-'+k[0]+'"><span>'+(o?'✅':'⬜')+'</span><div><div class="b">'+k[1]+'</div><div class="tn">'+k[2]+' · '+k[3]+' min</div></div></a>'}).join(''):'<a class="day cur" href="'+f+'"><span>📝</span><div><div class="b">Open today\'s '+m.kind+'</div></div></a>'}
E.on(render);render();
})();
