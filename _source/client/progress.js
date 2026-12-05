(function(){var D=window.D,$=E.$,esc=E.esc;
function render(){var s=E.s,n=E.doneCount(),avg=E.avgQuiz(),mins=0;for(var i=0;i<7;i++){var d=new Date();d.setDate(d.getDate()-i);mins+=s.sessions[d.toLocaleDateString('en-CA')]||0}
 var st=[[n+' / 90','Days completed'],[E.streak(),'Day streak'],[avg==null?'No data yet':avg+'%','Avg quiz score'],[mins,'Minutes (7 days)'],[Object.keys(s.vocab).filter(function(k){return s.vocab[k].saved}).length,'Saved words'],[s.results.length,'Tests taken']];
 $('#stats').innerHTML=st.map(function(x){return '<div class="card stat rv"><div class="v">'+x[0]+'</div><div class="k">'+x[1]+'</div></div>'}).join('');
 var sk=E.skillStats();$('#skills').innerHTML=Object.keys(E.W).map(function(k){var o=sk[k],p=o.t?Math.round(o.c/o.t*100):null;return '<div class="mb"><div class="between"><b style="text-transform:capitalize">'+k+' <span class="tn">(weight '+E.W[k]+'%)</span></b><span>'+(p==null?'<span class="mut sm">No data yet</span>':p+'%')+'</span></div><div class="pb"><i data-w="'+(p||0)+'"></i></div></div>'}).join('')+'<div class="tn">Writing و Speaking بتظهر من الامتحانات بس (تقييم ذاتي).</div>';
 var days=[],mx=1;for(var j=6;j>=0;j--){var dd=new Date();dd.setDate(dd.getDate()-j);var k=dd.toLocaleDateString('en-CA');days.push([dd.toLocaleDateString('en',{weekday:'short'}),s.sessions[k]||0]);mx=Math.max(mx,s.sessions[k]||0)}
 $('#week').innerHTML=days.map(function(x){return '<div class="row" style="flex-wrap:nowrap"><span class="sm" style="width:40px">'+x[0]+'</span><div class="pb" style="flex:1"><i data-w="'+Math.round(x[1]/mx*100)+'"></i></div><span class="sm" style="width:50px;text-align:end">'+x[1]+'m</span></div>'}).join('');
 var r=s.results.slice(-10).reverse();$('#res').innerHTML=r.length?r.map(function(x){return '<div class="between mb"><div><b>'+(x.kind==='exam'?'Exam':x.kind==='quiz'?'Daily quiz':'Practice')+'</b> <span class="tn">Day '+(x.day||'')+' · '+new Date(x.at).toLocaleDateString()+'</span></div><span class="badge '+(x.percent>=70?'ok':'or')+'">'+x.percent+'%</span></div>'}).join(''):'<div class="mut">No data yet</div>';
 E.anim()}
$('#exp').onclick=function(){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(E.s,null,2)],{type:'application/json'}));a.download='en90-progress.json';a.click()};
E.on(render);render();
})();
