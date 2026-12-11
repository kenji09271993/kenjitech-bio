/* Kenjitech Bio — 共通スクリプト（メニュー、文書表示、お問い合わせフォーム） */
(function(){
  var d=document, $=function(s,c){return (c||d).querySelector(s)}, $$=function(s,c){return Array.prototype.slice.call((c||d).querySelectorAll(s))};
  var cfgEl=d.getElementById('i18n'), T=cfgEl?JSON.parse(cfgEl.textContent):{};

  // モバイルメニュー
  var mb=$('.mb'), nav=$('#nav');
  if(mb&&nav){
    var setMenu=function(o){nav.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?T.menuClose:T.menuOpen);d.body.style.overflow=o?'hidden':''};
    mb.addEventListener('click',function(){setMenu(!nav.classList.contains('open'))});
    $$('a',nav).forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});
    d.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);mb.focus()}});
    matchMedia('(min-width:981px)').addEventListener('change',function(e){if(e.matches)setMenu(false)});
  }

  // 文書（#privacy / #tokushoho）を開いたら先頭へ移り、見出しにフォーカスを置く
  var route=function(){var h=location.hash.slice(1);if(h!=='privacy'&&h!=='tokushoho'&&h!=='security')return;var el=d.getElementById(h);if(!el)return;scrollTo({top:0,behavior:'instant'});var h1=$('h1',el);if(h1)h1.focus({preventScroll:true})};
  addEventListener('hashchange',route);route();

  // お問い合わせフォーム（入力内容を入れたメールを、メールアプリで開く）
  var form=d.getElementById('cf');
  if(!form)return;
  var EMAIL='contact@kenjitech.bio', fnote=d.getElementById('f-note'), msgEl=d.getElementById('f-msg');
  var typeVal=function(){return $('input[name=type]:checked',form).value};
  var setNote=function(){var t=typeVal();$$('.cx',form).forEach(function(el){el.hidden=t!=='commercialization'});fnote.textContent=T.notes[t]||'';msgEl.placeholder=T.ph[t]||''};
  $$('input[name=type]',form).forEach(function(r){r.addEventListener('change',setNote)});setNote();
  $$('a[data-type]').forEach(function(a){a.addEventListener('click',function(){var r=$('input[value="'+a.dataset.type+'"]',form);if(r){r.checked=true;setNote()}})});
  var okMail=function(m){return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m)};
  var mark=function(id,errId,msg){var f=d.getElementById(id),e=d.getElementById(errId);e.textContent=msg;if(msg)f.setAttribute('aria-invalid','true');else f.removeAttribute('aria-invalid');return !msg};
  form.addEventListener('submit',function(e){e.preventDefault();
    var v=function(id){return d.getElementById(id).value.trim()};
    var n=v('f-name'),m=v('f-mail'),c=d.getElementById('f-consent').checked,isC=typeVal()==='commercialization',pr=v('f-prod');
    var ok=[mark('f-name','e-name',n?'':T.err.name),mark('f-mail','e-mail',okMail(m)?'':T.err.mail),mark('f-prod','e-prod',(isC&&!pr)?T.err.prod:''),mark('f-consent','e-consent',c?'':T.err.consent)];
    if(ok.indexOf(false)>-1){var bad=$('[aria-invalid=true]',form);if(bad)bad.focus();return}
    var t=T.labels[typeVal()],b=T.body;
    var cx=isC?'\n'+b.prod+pr+'\n'+b.url+v('f-url'):'';
    var body=b.type+t+'\n'+b.name+n+'\n'+b.org+v('f-org')+'\n'+b.mail+m+cx+'\n\n'+v('f-msg');
    location.href='mailto:'+EMAIL+'?subject='+encodeURIComponent(T.subject.replace('%s',t))+'&body='+encodeURIComponent(body);
  });
})();
