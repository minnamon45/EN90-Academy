(function(){var P=window.D.phrases,$=E.$,esc=E.esc;
var cats=Array.from(new Set(P.map(function(p){return p.cat})));$('#c').innerHTML='<option value="">All sections</option>'+cats.map(function(c){return '<option>'+esc(c)+'</option>'}).join('');
function render(){var q=$('#q').value.toLowerCase().trim(),c=$('#c').value;
 var r=P.filter(function(p){return (!c||p.cat===c)&&(!q||(p.en+' '+p.ar).toLowerCase().indexOf(q)>=0)});
 $('#list').innerHTML=r.map(function(p){return '<div class="card hov"><div class="between"><span class="badge g">'+esc(p.cat)+'</span><span class="badge">'+esc(p.formality)+'</span></div><div class="big-w mt" dir="ltr">'+esc(p.en)+' <button type="button" class="btn sm ghost" data-say="'+esc(p.en)+'">🔊</button></div><div class="ar b">'+esc(p.ar)+'</div><div class="tn" dir="ltr">/'+esc(p.pron)+'/</div><div class="sm ar mt"><b>امتى؟</b> '+esc(p.when)+'</div><div class="sm mut" dir="ltr">Example: '+esc(p.example)+'</div></div>'}).join('')||'<div class="note c">No phrases match.</div>'}
$('#q').oninput=render;$('#c').oninput=render;render();
})();
