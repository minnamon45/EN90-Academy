(function(){var D=window.D,day=D.day,$=E.$,$$=E.$$,res={};
D.secs.forEach(function(x){var el=$('#quiz-'+x.skill);E.quiz(el,x.qs,{retry:false,label:'Submit '+x.skill,onFinish:function(r){if(!res[x.skill]){res[x.skill]=r;refresh()}}})});
$$('[data-rec]').forEach(function(el){E.recorder(el,el.dataset.rec)});
var cnt=function(k){return $$('.rub-'+k+':checked').length};
function can(){var auto=D.secs.every(function(x){return res[x.skill]});var w=!D.needW||((($('#extxt').value.trim().split(/\s+/).filter(Boolean).length)>=10)&&cnt('writing')>0);var s=!D.needS||cnt('speaking')>0;return auto&&w&&s}
function refresh(){var b=$('#exbtn');b.disabled=!can();$('#exhint').hidden=!b.disabled}
document.addEventListener('input',refresh);document.addEventListener('change',refresh);
$('#exbtn').onclick=function(){var by={},per={},ws=0,wt=0;
 D.secs.forEach(function(x){var r=res[x.skill];by[x.skill]={c:r.correct,t:r.total};per[x.skill]=r.percent});
 if(D.needW){by.writing={c:cnt('writing'),t:5};per.writing=cnt('writing')*20}
 if(D.needS){by.speaking={c:cnt('speaking'),t:5};per.speaking=cnt('speaking')*20}
 Object.keys(per).forEach(function(k){ws+=D.weights[k]*per[k];wt+=D.weights[k]});
 var pc=Math.round(ws/wt);E.addResult({kind:'exam',ref:'day-'+day,day:day,percent:pc,bySkill:by,weighted:pc});E.finishDay(day);
 $('#exfin').innerHTML='<div class="card c"><div class="v" style="font-size:2.4rem;font-weight:800">'+pc+'%</div><div class="sm mut">'+Object.keys(per).map(function(k){return k+': '+per[k]+'%'}).join(' · ')+'</div><p class="ar mt">'+(pc>=85?'ممتاز. مستواك ثابت.':pc>=70?'كويس. راجع الأخطاء وكمّل.':'محتاج مراجعة قبل ما تكمل. ارجع للدروس بتاعت الأقسام الضعيفة.')+'</p><a class="btn gold" href="progress.html">My Progress</a></div>';
 $('#dcomp').hidden=false;E.toast('Result saved: '+pc+'%')};
refresh();
})();
