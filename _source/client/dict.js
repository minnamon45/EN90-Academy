(function(){var W=window.D.words,$=E.$,esc=E.esc,N=48,shown=N;
var cats=Array.from(new Set(W.map(function(w){return w.c}))).sort(),lv=Array.from(new Set(W.map(function(w){return w.l}))).sort();
$('#c').innerHTML='<option value="">All categories</option>'+cats.map(function(c){return '<option>'+esc(c)+'</option>'}).join('');
$('#l').innerHTML='<option value="">All levels</option>'+lv.map(function(c){return '<option>'+esc(c)+'</option>'}).join('');
function list(){var q=$('#q').value.toLowerCase().trim(),c=$('#c').value,l=$('#l').value;
 return W.filter(function(w){return (!c||w.c===c)&&(!l||w.l===l)&&(!q||(w.en+' '+w.ar).toLowerCase().indexOf(q)>=0)})}
function render(){var r=list();$('#cnt').textContent=r.length+' of '+W.length+' terms';
 $('#list').innerHTML=r.slice(0,shown).map(function(w){var sv=E.saved(w.id);return '<div class="card"><div class="voc"><div><div class="big-w">'+esc(w.en)+' <button type="button" class="btn sm ghost" data-say="'+esc(w.en)+'">🔊</button></div><div class="tn">/'+esc(w.p)+'/ · '+esc(w.c)+' · '+esc(w.l)+(w.d?' · Day '+w.d:'')+'</div></div><button type="button" class="btn sm'+(sv?' gold':' ghost')+'" data-save="'+esc(w.id)+'">'+(sv?'★ Saved':'☆ Save')+'</button></div><div class="ar b">'+esc(w.ar)+'</div>'+(w.def?'<div class="sm">'+esc(w.def)+'</div>':'')+'<div class="sm mut" dir="ltr">'+esc(w.ex)+'</div>'+(w.s?'<div class="tn">≈ '+esc(w.s)+'</div>':'')+'</div>'}).join('')||'<div class="note c">No terms match.</div>';
 $('#more').hidden=r.length<=shown}
['q','c','l'].forEach(function(i){$('#'+i).addEventListener('input',function(){shown=N;render()})});
$('#more').onclick=function(){shown+=N;render()};E.on(render);render();
})();
