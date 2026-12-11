(function(){
var d=document,R=matchMedia('(prefers-reduced-motion: reduce)').matches,$=function(s,c){return[].slice.call((c||d).querySelectorAll(s))};
var hd=$('.hd')[0],pg=$('.prog')[0],up=$('.up')[0];
function onS(){var y=scrollY,h=d.documentElement.scrollHeight-innerHeight;if(hd)hd.classList.toggle('sc',y>20);if(pg)pg.style.transform='scaleX('+(h>0?y/h:0)+')';if(up)up.classList.toggle('show',y>900);stm()}
/* menu */
var bg=$('.burger')[0];function menu(v){d.body.classList.toggle('menu',v);if(bg)bg.setAttribute('aria-expanded',v)}
if(bg)bg.onclick=function(){menu(true)};$('.dx').forEach(function(x){x.onclick=function(){menu(false)}});$('.drawer a').forEach(function(a){a.addEventListener('click',function(){menu(false)})});
addEventListener('keydown',function(e){if(e.key=='Escape')menu(false)});
if(up)up.onclick=function(){scrollTo({top:0,behavior:R?'auto':'smooth'})};
/* reveal */
var rv=$('[data-r],.term,.iso,.proc,.bc,.scn,.pj');
if('IntersectionObserver'in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);cnt(e.target)}})},{threshold:.15,rootMargin:'0px 0px -6% 0px'});rv.forEach(function(e){io.observe(e)});
var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){cnt(e.target);io2.unobserve(e.target)}})},{threshold:.4});$('[data-count]').forEach(function(e){io2.observe(e)})}else{rv.forEach(function(e){e.classList.add('in')});$('[data-count]').forEach(cnt)}
function cnt(root){$('[data-count]',root).concat(root.hasAttribute&&root.hasAttribute('data-count')?[root]:[]).forEach(function(e){if(e._d)return;e._d=1;var to=parseFloat(e.getAttribute('data-count')),dec=+(e.getAttribute('data-dec')||0),suf=e.getAttribute('data-suf')||'',pre=e.getAttribute('data-pre')||'';if(R){e.textContent=pre+to.toFixed(dec)+suf;return}var t0=performance.now(),du=1600;(function f(n){var p=Math.min(1,(n-t0)/du),v=to*(1-Math.pow(1-p,4));e.textContent=pre+v.toFixed(dec)+suf;if(p<1)requestAnimationFrame(f)})(t0)})}
/* statement words */
var sw=$('.stm .sw'),sm=$('.stm')[0];function stm(){if(!sm||!sw.length)return;var r=sm.getBoundingClientRect(),p=(innerHeight*.85-r.top)/(r.height+innerHeight*.35);p=Math.max(0,Math.min(1,p));var n=Math.round(p*sw.length);sw.forEach(function(w,i){w.classList.toggle('lit',i<n)})}
/* tilt */
if(!R&&matchMedia('(hover:hover)').matches){$('[data-tilt]').forEach(function(e){var m=+(e.getAttribute('data-tilt')||6);e.addEventListener('pointermove',function(ev){var r=e.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width,y=(ev.clientY-r.top)/r.height;e.style.setProperty('--px',x*100+'%');e.style.setProperty('--py',y*100+'%');e.style.transform='perspective(900px) rotateY('+((x-.5)*m).toFixed(2)+'deg) rotateX('+((.5-y)*m).toFixed(2)+'deg) translateY(-4px)'});e.addEventListener('pointerleave',function(){e.style.transform=''})})}
/* project 3d scenes */
var sc=$('.scn');function scn(){sc.forEach(function(s){var r=s.getBoundingClientRect(),p=Math.max(-1,Math.min(1,(r.top+r.height/2-innerHeight/2)/innerHeight));if(s._h)return;var i=$('.in3',s)[0],b=+(s.getAttribute('data-ry')||-14);i.style.setProperty('--ry',(b+p*-14).toFixed(1));i.style.setProperty('--rx',(6+p*8).toFixed(1))})}
sc.forEach(function(s){if(R)return;var i=$('.in3',s)[0],b=+(s.getAttribute('data-ry')||-14);s.addEventListener('pointermove',function(e){s._h=1;var r=s.getBoundingClientRect();i.style.setProperty('--ry',(b+((e.clientX-r.left)/r.width-.5)*-22).toFixed(1));i.style.setProperty('--rx',(6+((e.clientY-r.top)/r.height-.5)*-14).toFixed(1))});s.addEventListener('pointerleave',function(){s._h=0;scn()})});
/* ring */
$('.ring-w').forEach(function(w){var r=$('.ring',w)[0],a=0,v=.12,drag=0,lx=0,hov=0;function f(){if(!drag&&!hov&&!R)a+=v;r.style.setProperty('--ry',a+'deg');requestAnimationFrame(f)}f();
w.addEventListener('pointerdown',function(e){drag=1;lx=e.clientX});addEventListener('pointerup',function(){drag=0});w.addEventListener('pointermove',function(e){if(drag){a+=(e.clientX-lx)*.35;lx=e.clientX}});w.addEventListener('pointerenter',function(){hov=1});w.addEventListener('pointerleave',function(){hov=0;drag=0})});
/* quote forms */
$('[data-quote]').forEach(function(f){var wa=f.getAttribute('data-wa'),em=f.getAttribute('data-em');function msg(){var g=function(n){var e=f.elements[n];return e&&e.value.trim()?e.value.trim():''};var l=['Hi Hassan Ali, I would like a quote.'];if(g('name'))l.push('Name: '+g('name'));if(g('site'))l.push('Website: '+g('site'));if(g('plan'))l.push('Plan: '+g('plan'));if(g('budget'))l.push('Budget (USD): '+g('budget'));if(g('msg'))l.push('Goal: '+g('msg'));return l.join('\n')}
$('[data-via]',f).forEach(function(b){b.onclick=function(){var m=msg();if(b.getAttribute('data-via')=='wa')open('https://wa.me/'+wa+'?text='+encodeURIComponent(m),'_blank','noopener');else location.href='mailto:'+em+'?subject='+encodeURIComponent('SEO quote request')+'&body='+encodeURIComponent(m)}})});

/* keyword lab */
$('[data-kw]').forEach(function(k){var niche='plumber',mk='lahore',timer=0,tok=0,cur=null,qi=0;
function typeTo(p,q){var el=$('.typed',p)[0];tok++;var my=tok;clearTimeout(timer);if(R){el.textContent=q;return}el.textContent='';var i=0;(function step(){if(my!=tok)return;el.textContent=q.slice(0,++i);timer=setTimeout(i<q.length?step:next,i<q.length?40:2800)})()}
function mark(q){$('.q',cur).forEach(function(x){x.classList.toggle('on',x==q)})}
function next(){var qs=$('.q',cur);qi=(qi+1)%qs.length;mark(qs[qi]);typeTo(cur,qs[qi].getAttribute('data-q'))}
function show(){$('.kwp',k).forEach(function(p){var o=p.getAttribute('data-niche')==niche&&p.getAttribute('data-market')==mk;p.classList.toggle('on',o);if(o)cur=p});qi=0;var q=$('.q',cur)[0];mark(q);typeTo(cur,q.getAttribute('data-q'))}
$('.kwt button',k).forEach(function(b){b.onclick=function(){if(b.hasAttribute('data-niche'))niche=b.getAttribute('data-niche');else mk=b.getAttribute('data-market');$('button',b.parentNode).forEach(function(x){x.classList.toggle('on',x==b)});show()}});
$('.q',k).forEach(function(q){q.onclick=function(){cur=q.closest('.kwp');qi=$('.q',cur).indexOf(q);mark(q);typeTo(cur,q.getAttribute('data-q'))}});
show()});
/* portfolio extras */
var pjs=$('.pj'),pn=$('.pnav')[0];
if(pjs.length){function pj(){var mid=innerHeight/2,act=-1;pjs.forEach(function(p,i){var r=p.getBoundingClientRect();if(r.top<mid&&r.bottom>mid)act=i;var bn=$('.bn',p)[0];if(bn&&!R)bn.style.setProperty('--bx',((r.top+r.height/2-mid)/innerHeight*-90).toFixed(0)+'px')});if(pn){pn.classList.toggle('show',act>=0);$('a',pn).forEach(function(a,i){a.classList.toggle('on',i==act)})}}
addEventListener('scroll',pj,{passive:true});pj();
pjs.forEach(function(p){p.addEventListener('pointermove',function(e){var r=p.getBoundingClientRect();p.style.setProperty('--mx',(e.clientX-r.left)+'px');p.style.setProperty('--my',(e.clientY-r.top)+'px')})})}
addEventListener('scroll',onS,{passive:true});addEventListener('scroll',scn,{passive:true});addEventListener('resize',onS);onS();scn();
/* lightbox */
$('[data-zoom] img').forEach(function(i){i.addEventListener('click',function(){var l=d.createElement('div');l.className='lb';l.innerHTML='<img alt="">';l.firstChild.src=i.src;l.firstChild.alt=i.alt;l.onclick=function(){l.remove()};d.body.appendChild(l)})});
addEventListener('keydown',function(e){if(e.key=='Escape'){var l=$('.lb')[0];if(l)l.remove()}});
})();
