(function(){var W=window.D.words,$=E.$,esc=E.esc,src='saved',deck=[],i=0,seen=0,know=0,DAY=86400000,INT=[0,1,3,7,14,30];
function pool(){return W.filter(function(w){var v=E.s.vocab[w.id]||{};if(src==='saved')return v.saved;if(src==='done')return w.d&&E.dayDone(w.d);return true})}
function due(w){var v=E.s.vocab[w.id];return !v||!v.due||v.due<=Date.now()}
function build(){deck=pool().filter(due).slice(0,30);i=0;seen=0;know=0;draw()}
function draw(){var el=$('#deck');var p=pool();
 if(!p.length){el.innerHTML='<div class="note c ar">'+(src==='saved'?'لسه مفيش كلمات محفوظة. دوس ☆ Save على أي كلمة في الدروس أو القاموس.':src==='done'?'كمّل يوم واحد على الأقل وهتلاقي كلماته هنا.':'')+'<div class="mt"><a class="btn gold" href="dictionary.html">Open dictionary</a></div></div>';return}
 if(i>=deck.length){el.innerHTML='<div class="card c"><h2>'+(deck.length?'Session finished 🎉':'Nothing due now ✅')+'</h2>'+(deck.length?'<p>You knew '+know+' of '+seen+'.</p>':'<p class="ar">مفيش كلمات مستحقة للمراجعة دلوقتي. ارجع بعدين.</p>')+'<button class="btn" id="again">Restart</button></div>';var b=$('#again');if(b)b.onclick=build;return}
 var w=deck[i];el.innerHTML='<div class="tn mb">Card '+(i+1)+' / '+deck.length+'</div><div class="fc" id="fc"><div class="in"><div class="f"><div class="big-w" style="font-size:1.8rem">'+esc(w.en)+'</div><div class="tn">/'+esc(w.p)+'/</div><button type="button" class="btn sm ghost mt" data-say="'+esc(w.en)+'">🔊</button><div class="tn mt">اضغط على الكارت لقلبه</div></div><div class="bk"><div class="ar b" style="font-size:1.5rem;text-align:center">'+esc(w.ar)+'</div><div class="sm mt" dir="ltr">'+esc(w.ex)+'</div></div></div></div><div class="row mt" style="justify-content:center"><button class="btn red" id="no">✗ Again</button><button class="btn gold" id="yes">✓ I know it</button></div>';
 $('#fc').onclick=function(e){if(e.target.closest('[data-say]')){E.speak(w.en);return}this.classList.toggle('flip')};
 function mark(ok){var v=E.s.vocab[w.id]=E.s.vocab[w.id]||{box:0,due:0};v.box=ok?Math.min(5,(v.box||0)+1):0;v.due=Date.now()+INT[v.box]*DAY;seen++;if(ok)know++;E.addMin(0);E.save();i++;draw()}
 $('#yes').onclick=function(){mark(true)};$('#no').onclick=function(){mark(false)}}
document.querySelectorAll('[data-src]').forEach(function(b){b.onclick=function(){src=b.dataset.src;document.querySelectorAll('[data-src]').forEach(function(x){x.classList.toggle('sel',x===b)});build()}});
build();
})();
