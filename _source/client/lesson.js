(function(){var D=window.D,day=D.day,$=E.$,$$=E.$$;
function on(k){var d=E.s.days[day];return !!(d&&d.tasks&&d.tasks[k])}
function render(){var n=E.tasksDone(day);$('#dpt').textContent=n+'/7 tasks';$('#dpb').style.width=(n/7*100)+'%';
 E.TASKS.forEach(function(t){var b=$('[data-task="'+t[0]+'"]'),o=on(t[0]);if(b){b.textContent=o?'✅ Done':'☐ Mark done';b.classList.toggle('gold',o)}var a=$('.tabs a[href="#s-'+t[0]+'"]');if(a)a.classList.toggle('dn',o)});
 $('#dcomp').hidden=!E.dayDone(day);
 $$('[data-save]').forEach(function(b){var o=E.saved(b.dataset.save);b.textContent=o?'★ Saved':'☆ Save';b.classList.toggle('gold',o)})}
document.addEventListener('click',function(e){var b=e.target.closest('[data-task]');if(b){E.task(day,b.dataset.task,!on(b.dataset.task));render()}});
$$('[data-rec]').forEach(function(el){E.recorder(el,el.dataset.rec)});
E.quiz($('#quiz-daily'),D.daily,{onFinish:function(r){E.addResult({kind:'quiz',ref:'day-'+day,day:day,percent:r.percent,bySkill:r.bySkill,wrong:r.wrong});E.task(day,'quiz',true);render()}});
E.quiz($('#quiz-listening'),D.listening,{label:'Check answers',onFinish:function(r){E.addResult({kind:'practice',ref:'day-'+day+'-listening',day:day,percent:r.percent,bySkill:r.bySkill});E.task(day,'listening',true);render()}});
E.quiz($('#quiz-reading'),D.reading,{label:'Check answers',onFinish:function(r){E.addResult({kind:'practice',ref:'day-'+day+'-reading',day:day,percent:r.percent,bySkill:r.bySkill});E.task(day,'reading',true);render()}});
$('#lplay').onclick=function(){E.speakLines(D.script,.9)};$('#lslow').onclick=function(){E.speakLines(D.script,.6)};$('#lstop').onclick=E.stop;
E.on(render);render();
})();
