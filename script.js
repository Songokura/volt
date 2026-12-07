(function(){
'use strict';
var VER=(function(){var s=document.currentScript&&document.currentScript.src||'';var m=s.match(/[?&]v=([^&]+)/);return m?m[1]:'1'})();
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var PHONE='77059616416';

/* ---------- щит героя ---------- */
var panel=$('#panel'),U=24,X0=78,ROWS=[
  {k:'hero.row1',t:'ВВОД',m:['M3','R','1','1','1']},
  {k:'hero.row2',t:'ОСВЕЩЕНИЕ',m:['1','1','1','1','1','1','1','1']},
  {k:'hero.row3',t:'РОЗЕТОЧНЫЕ ГРУППЫ',m:['1','1','1','1','1','1','1','1','1','1','1']},
  {k:'hero.row4',t:'СИЛОВОЕ ОБОРУДОВАНИЕ',m:['3','3','1','1','1','1']}
];
function rowY(i){return 70+128*i}
function screw(cx,cy){return '<circle cx="'+cx+'" cy="'+cy+'" r="3.4" fill="#E9ECEA" stroke="#A9B2AC"/><path d="M'+(cx-2)+' '+(cy+1.2)+'l4-2.4" stroke="#8A948D" stroke-width="1"/>'}
function bus(y){var s='<rect x="78" y="'+y+'" width="264" height="11" rx="2" fill="#CDD4CF" stroke="#9AA39D"/>';for(var x=86;x<340;x+=12)s+='<circle cx="'+x+'" cy="'+(y+5.5)+'" r="1.9" fill="#6F7A73"/>';return s}
function mod(x,y,type){
  var main=type==='M3',n=type==='R'?2:(type==='1'?1:3),w=n*U,s='',p,cx;
  s+='<g class="m'+(main?' m--main':'')+(type==='R'?' m--relay':'')+'">';
  for(p=0;p<n;p++){cx=x+p*U+12;s+='<path class="stub" d="M'+cx+' '+(y+80)+'V'+(y+94)+'"/>'}
  if(main)s+='<rect class="ring" x="'+(x-3)+'" y="'+(y-4)+'" width="'+(w+6)+'" height="92" rx="5"/>';
  s+='<rect class="body" x="'+(x+1)+'" y="'+y+'" width="'+(w-2)+'" height="84" rx="2.5"/>';
  for(p=0;p<n;p++){cx=x+p*U+12;s+=screw(cx,y+9)+screw(cx,y+76)}
  if(type==='R'){
    s+='<rect x="'+(x+6)+'" y="'+(y+20)+'" width="'+(w-12)+'" height="20" rx="2" fill="#12261A"/><text class="disp" x="'+(x+w/2)+'" y="'+(y+33.5)+'" text-anchor="middle">230</text>';
    s+='<circle class="halo" cx="'+(x+w/2)+'" cy="'+(y+54)+'" r="7"/><rect class="ind" x="'+(x+w/2-5)+'" y="'+(y+52)+'" width="10" height="4" rx="1"/>';
  }else{
    for(p=0;p<n;p++){cx=x+p*U+12;
      s+='<rect x="'+(cx-9)+'" y="'+(y+17)+'" width="7" height="5" fill="#4CBF3A"/>';
      s+='<circle class="halo" cx="'+cx+'" cy="'+(y+31)+'" r="7"/><rect class="ind" x="'+(cx-5)+'" y="'+(y+29)+'" width="10" height="4" rx="1"/>';
      s+='<rect x="'+(cx-6)+'" y="'+(y+38)+'" width="12" height="29" rx="2" fill="#E9EDEA"/>';
    }
    s+=n===1?'<rect class="lv" x="'+(x+7)+'" y="'+(y+39)+'" width="10" height="14" rx="2"/>':'<rect class="lv" x="'+(x+6)+'" y="'+(y+39)+'" width="'+(w-12)+'" height="14" rx="2"/>';
  }
  return {s:s+'</g>',w:w};
}
function buildPanel(){
  if(!panel)return;
  var s='<svg viewBox="0 0 440 610" xmlns="http://www.w3.org/2000/svg">';
  s+='<rect x="6" y="6" width="428" height="598" rx="14" fill="#F4F6F4" stroke="#BFC8C1" stroke-width="1.5"/><rect x="20" y="18" width="400" height="574" rx="8" fill="#FDFEFD" stroke="#DDE2DE"/>';
  [[13,13],[427,13],[13,597],[427,597]].forEach(function(c){s+='<circle cx="'+c[0]+'" cy="'+c[1]+'" r="3" fill="#C2CAC4"/>'});
  var feedC=['#3A4640','#3A4640','#B89B3C','#D8C8AE','#3A4640'];
  feedC.forEach(function(c,k){s+='<path class="tr" pathLength="1" style="stroke:'+c+';stroke-width:4" d="M'+(120+k*13)+' 0V32"/>'});
  s+=bus(30)+bus(566);
  var i,j,x,y,yk,yb,wds=[];
  ROWS.forEach(function(r){var w=0;r.m.forEach(function(t){w+=(t==='R'?2:t==='1'?1:3)*U});wds.push(w)});
  for(i=0;i<4;i++){x=62-6*i;yk=rowY(i)+94;
    s+='<path class="tr tr--b" pathLength="1" style="transition-delay:'+(i*.12)+'s" d="M78 '+(33+2.2*i)+'H'+(x+8)+'Q'+x+' '+(33+2.2*i)+' '+x+' '+(42+2.2*i)+'V'+(yk-8)+'Q'+x+' '+yk+' '+(x+8)+' '+yk+'H'+(X0+wds[i]-12)+'"/>'}
  for(j=0;j<5;j++){x=372+6*j;yb=566+2.4*j;
    s+='<path class="tr tr--n" pathLength="1" style="transition-delay:'+(.2+j*.08)+'s" d="M'+x+' 0V'+(yb-8)+'Q'+x+' '+yb+' '+(x-8)+' '+yb+'H342"/>'}
  [[40,118],[40,300],[40,470]].forEach(function(t){s+='<rect class="tie" x="'+t[0]+'" y="'+t[1]+'" width="27" height="3" rx="1"/>'});
  [[368,160],[368,340],[368,500]].forEach(function(t){s+='<rect class="tie" x="'+t[0]+'" y="'+t[1]+'" width="32" height="3" rx="1"/>'});
  ROWS.forEach(function(r,i){
    y=rowY(i);x=X0;
    s+='<g class="row" data-row="'+i+'"><rect x="70" y="'+(y-24)+'" width="280" height="124" fill="transparent"/>';
    s+='<rect class="p-lab-bar" x="78" y="'+(y-18)+'" width="9" height="9" rx="1.5"/><text class="p-lab" x="93" y="'+(y-9.5)+'" data-i18n="'+r.k+'">'+r.t+'</text>';
    s+='<rect x="70" y="'+(y+30)+'" width="280" height="24" rx="2" fill="#E4E8E5" stroke="#CBD2CD"/>';
    r.m.forEach(function(t){var m=mod(x,y,t);s+=m.s;x+=m.w});
    s+='</g>';
  });
  panel.innerHTML=s+'</svg>';
  var feeds=$('#feeds');
  if(feeds){var f='';
    feedC.forEach(function(c,k){var x=120+k*13,x2=x-70-k*16;f+='<path pathLength="1" stroke="'+c+'" style="transition-delay:'+(k*.07)+'s" d="M'+x+' 420C'+x+' 300 '+x2+' 250 '+x2+' 0"/>'});
    for(j=0;j<5;j++){x=372+6*j;var x3=x+46+j*5;f+='<path pathLength="1" stroke="#2F6FD0" stroke-width="3" style="transition-delay:'+(.2+j*.07)+'s" d="M'+x+' 420C'+x+' 290 '+x3+' 260 '+x3+' 0"/>'}
    feeds.innerHTML=f}
  var main=$('.m--main',panel);
  panel.addEventListener('click',function(e){
    var m=e.target.closest&&e.target.closest('.m');if(!m)return;
    if(m===main||m.classList.contains('m--relay')){
      var on=!main.classList.contains('on');
      if(on){panel.classList.remove('dead');energize(40)}else{panel.classList.add('dead');$$('.m',panel).forEach(function(x){x.classList.remove('on')})}
    }else if(!panel.classList.contains('dead'))m.classList.toggle('on');
  });
  $$('.row',panel).forEach(function(r){
    r.addEventListener('mouseenter',function(){hot(+r.dataset.row,true)});
    r.addEventListener('mouseleave',function(){hot(+r.dataset.row,false)});
  });
}
function energize(step){
  $$('.row',panel).forEach(function(r,i){
    setTimeout(function(){
      r.classList.add('in');var g=$('#leaders g:nth-child('+(i+1)+')');if(g)g.classList.add('in');
      $$('.m',r).forEach(function(m,k){setTimeout(function(){m.classList.add('on')},reduce?0:k*step)});
    },reduce?0:i*(step*6+120));
  });
}
var leaders=$('#leaders'),stage=$('#stage');
function hot(i,on){var g=leaders&&leaders.children[i];if(g)g.classList.toggle('hot',on)}
function drawLeaders(){
  if(!leaders||!panel)return;
  var ht=$('#heroTrace');if(ht){var nb=panel.getBoundingClientRect();ht.style.setProperty('--tw',Math.round(nb.left+nb.width*.5+40)+'px')}
  var ph=$('.stage-photo .sh'),sr=stage.getBoundingClientRect(),pr=ph.getBoundingClientRect(),nr=panel.getBoundingClientRect();
  if(getComputedStyle(leaders).display==='none'||nr.left<pr.right){leaders.innerHTML='';return}
  var fr=[.256,.406,.562,.72],was=$$('g',leaders).map(function(g){return g.className.baseVal}),s='';
  for(var i=0;i<4;i++){
    var x1=pr.right-sr.left+9,y1=pr.top-sr.top+pr.height*fr[i],x2=nr.left-sr.left+nr.width*(4/440),y2=nr.top-sr.top+nr.height*((rowY(i)+42)/610),xm=(x1+x2)/2+(1.5-i)*7*(y2>y1?1:-1);
    s+='<g class="'+(was[i]||'')+'" style="transition-delay:'+(i*.1)+'s"><path pathLength="1" d="M'+x1.toFixed(1)+' '+y1.toFixed(1)+'H'+xm.toFixed(1)+'V'+y2.toFixed(1)+'H'+x2.toFixed(1)+'"/><circle cx="'+x1.toFixed(1)+'" cy="'+y1.toFixed(1)+'" r="3.5"/><circle cx="'+x2.toFixed(1)+'" cy="'+y2.toFixed(1)+'" r="2.5"/></g>';
  }
  leaders.innerHTML=s;
}

/* ---------- сцена «Организациям» ---------- */
var scene=$('#scene'),sceneTimers=[];
function buildScene(){
  var v=$('#sceneView');if(!v)return;
  var s='<svg viewBox="0 0 760 430" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="svHaze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9B872" stop-opacity="0"/><stop offset="1" stop-color="#F3CF95" stop-opacity=".75"/></linearGradient></defs>';
  s+='<circle cx="668" cy="292" r="44" fill="#FFE7B5"/><circle cx="668" cy="292" r="80" fill="#FFE7B5" opacity=".25"/>';
  s+='<g class="sv-layer sv-l1">';
  [[-30,84,120],[64,52,176],[124,70,92],[590,70,150],[664,54,104],[722,70,196],[-200,160,60],[800,200,80]].forEach(function(b){s+='<rect class="sv-far" x="'+b[0]+'" y="'+(332-b[2])+'" width="'+b[1]+'" height="'+b[2]+'"/>'});
  s+='</g><rect class="sv-haze" x="-300" y="170" width="1400" height="164"/>';
  s+='<g class="sv-layer sv-l2"><rect class="sv-roof" x="224" y="62" width="46" height="26" rx="2"/><path d="M430 88V46" stroke="#22302A" stroke-width="3"/><rect class="sv-body" x="170" y="96" width="400" height="236"/><path class="sv-side" d="M570 96l38 16v220h-38z"/><rect class="sv-roof" x="162" y="86" width="416" height="12"/><path class="sv-roof" d="M578 86l36 16v10l-36-14z"/>';
  for(var fl=0;fl<4;fl++){var wy=112+fl*54,f=fl===1?' f':'';
    s+='<rect class="sv-glow'+f+'" x="170" y="'+(wy-5)+'" width="400" height="44"/>';
    for(var c=0;c<9;c++){var wx=190+c*42;
      if(fl===3&&c===4){s+='<rect x="'+(wx-6)+'" y="'+(wy-10)+'" width="38" height="5" fill="#22302A"/><rect x="'+wx+'" y="'+(wy-2)+'" width="26" height="60" fill="#22302A"/><rect x="'+(wx+3)+'" y="'+(wy+2)+'" width="9" height="52" fill="#FFD88A"/><rect x="'+(wx+14)+'" y="'+(wy+2)+'" width="9" height="52" fill="#FFD88A"/>';continue}
      s+='<rect class="sv-win'+f+'" style="--w:'+c+'" x="'+wx+'" y="'+wy+'" width="26" height="34"/>'}
    s+='<path class="sv-side" opacity=".0" d="M0 0"/>';
  }
  for(fl=0;fl<4;fl++)s+='<path d="M582 '+(122+fl*54)+'l16 6v30l-16-4z" fill="#8FA196"/>';
  s+='</g><rect class="sv-ground" x="-300" y="332" width="1400" height="100"/><path class="sv-road" d="M-300 408H1100"/>';
  [[112,300,28],[84,314,19],[660,302,26],[700,316,18]].forEach(function(t){s+='<rect x="'+(t[0]-2.5)+'" y="'+t[1]+'" width="5" height="'+(334-t[1])+'" fill="#123C2E"/><circle class="sv-tree" cx="'+t[0]+'" cy="'+t[1]+'" r="'+t[2]+'"/>'});
  s+='<path d="M146 334V250h14" stroke="#123C2E" stroke-width="3" fill="none"/><circle cx="162" cy="252" r="5" fill="#FFE7B5"/><circle cx="162" cy="252" r="18" fill="#FFE7B5" opacity=".25"/>';
  s+='<path class="sv-feed" d="M608 316H700V360H1100"/>';
  s+='<g class="sv-van"><path d="M150 372l64 22h-64z" fill="#FFE7B5" opacity=".35"/><path d="M46 344h74M58 344v6M108 344v6" stroke="#B4C2B9" stroke-width="3"/><rect x="40" y="350" width="88" height="40" rx="5" fill="#F4F6F4"/><path d="M128 360h14l12 14v16h-26z" fill="#F4F6F4"/><path d="M131 363h9l8 10h-17z" fill="#2B7A5C"/><rect x="40" y="375" width="114" height="5" fill="#4CBF3A"/><circle cx="64" cy="392" r="9" fill="#0B2A20"/><circle cx="64" cy="392" r="3.5" fill="#B4C2B9"/><circle cx="132" cy="392" r="9" fill="#0B2A20"/><circle cx="132" cy="392" r="3.5" fill="#B4C2B9"/></g>';
  v.innerHTML=s+'</svg>';
}
function setState(n){
  if(!scene)return;scene.dataset.state=n;
  $$('.st',scene).forEach(function(b){var k=+b.dataset.st,on=k===n;b.setAttribute('aria-pressed',on);
    $('.lamp',b).classList.toggle('on',(k===1&&n!==2)||(k===2&&n===2)||(k===3&&n===3))});
}
function playScene(from){
  sceneTimers.forEach(clearTimeout);sceneTimers=[];
  if(from===1){setState(1);sceneTimers.push(setTimeout(function(){setState(2)},1500));sceneTimers.push(setTimeout(function(){setState(3)},4700))}
  else{setState(2);sceneTimers.push(setTimeout(function(){setState(3)},3000))}
}
function initScene(){
  if(!scene)return;buildScene();setState(1);
  $$('.st',scene).forEach(function(b){b.addEventListener('click',function(){sceneTimers.forEach(clearTimeout);setState(+b.dataset.st)})});
  $('#sceneBtn').addEventListener('click',function(){playScene(2)});
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){io.disconnect();if(!reduce)playScene(1)}},{threshold:.45});io.observe(scene)}
}

/* ---------- языки ---------- */
var RU={
  'wa.general':'Здравствуйте! Нужны электромонтажные работы. Объект:',
  'wa.card':'Здравствуйте! Интересует услуга:',
  'wa.org':'Здравствуйте! Нужны электромонтаж и обслуживание административного здания. Объект:',
  'wa.form':'Здравствуйте! Заявка с сайта.','wa.f.name':'Имя','wa.f.phone':'Телефон','wa.f.obj':'Объект','wa.f.comm':'Комментарий'
},lang='ru',i18nEls=[];
function dict(){return lang==='kk'&&window.SITE_KK?window.SITE_KK:RU}
function t(k){var d=dict();return d[k]!=null?d[k]:RU[k]}
function plain(k){var d=document.createElement('div');d.innerHTML=t(k)||'';return d.textContent.replace(/ /g,' ')}
function collect(){
  i18nEls=$$('[data-i18n]');
  i18nEls.forEach(function(el){var k=el.getAttribute('data-i18n');if(RU[k]==null)RU[k]=el.innerHTML});
}
function updateWa(){
  $$('[data-wa]').forEach(function(a){
    var k=a.getAttribute('data-wa'),txt=k==='card'?plain('wa.card')+'\n'+plain(a.getAttribute('data-card-key')):plain('wa.'+k);
    a.href='https://wa.me/'+PHONE+'?text='+encodeURIComponent(txt);
  });
}
function apply(){
  var d=dict();
  i18nEls.forEach(function(el){var k=el.getAttribute('data-i18n');if(d[k]!=null)el.innerHTML=d[k]});
  $$('[data-i18n-alt]').forEach(function(el){el.alt=plain(el.getAttribute('data-i18n-alt'))});
  $$('[data-i18n-value]').forEach(function(el){el.value=plain(el.getAttribute('data-i18n-value'))});
  document.documentElement.lang=lang;
  $$('.lang button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.lang===lang)});
  updateWa();requestAnimationFrame(drawLeaders);
}
function setLang(l,save){
  if(save){try{localStorage.setItem('volt-lang',l)}catch(e){}}
  if(l==='kk'&&!window.SITE_KK){
    var s=document.createElement('script');s.src='assets/lang/kk.js?v='+VER;
    s.onload=function(){lang='kk';apply()};document.head.appendChild(s);return;
  }
  lang=l;apply();
}
function initLang(){
  collect();updateWa();
  var q=(location.search.match(/[?&]lang=(ru|kk)/)||[])[1],saved=null;
  try{saved=localStorage.getItem('volt-lang')}catch(e){}
  var l=q||saved||'ru';if(l==='kk')setLang('kk',false);
  $$('.lang button').forEach(function(b){b.addEventListener('click',function(){setLang(b.dataset.lang,true)})});
}

/* ---------- появления ---------- */
function initReveal(){
  var els=$$('.rv,.sh:not(.sh--hero),.tracks');
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
  var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.18,rootMargin:'0px 0px -6% 0px'});
  els.forEach(function(e){io.observe(e)});
  $$('.rail').forEach(function(r){$$('.sh',r).forEach(function(s,i){s.style.transitionDelay=(i%4)*.07+'s'})});
}

/* ---------- ленты ---------- */
function initRails(){
  $$('[data-rail]').forEach(function(box){
    var rail=$('.rail',box),btns=$$('.rbtn',box),prog=$('.rail-prog span',box);
    function upd(){
      var max=rail.scrollWidth-rail.clientWidth,x=rail.scrollLeft;
      btns[0].disabled=x<4;btns[1].disabled=x>max-4;
      $('.rail-btns',box).hidden=max<4;
      if(prog)prog.style.setProperty('--p',max>0?(.12+.88*x/max).toFixed(3):1);
    }
    btns.forEach(function(b){b.addEventListener('click',function(){
      var c=$('.rcard',rail),step=c.getBoundingClientRect().width+parseFloat(getComputedStyle(rail).columnGap||18);
      rail.scrollBy({left:step*(+b.dataset.dir),behavior:reduce?'auto':'smooth'});
    })});
    rail.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',upd);upd();
  });
}

/* ---------- шапка, меню, прокрутка ---------- */
var lenis=null;
function scrollToEl(el){
  var off=-(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hdr'))||68)-8;
  if(el.id==='top')off=0;
  if(lenis)lenis.scrollTo(el,{offset:off,duration:1.1});
  else window.scrollTo({top:el.getBoundingClientRect().top+window.pageYOffset+off,behavior:reduce?'auto':'smooth'});
}
function initNav(){
  var hdr=$('#hdr'),burger=$('#burger'),mm=$('#mmenu');
  function menu(open){document.body.classList.toggle('menu-open',open);mm.hidden=!open;burger.setAttribute('aria-expanded',open);if(lenis){open?lenis.stop():lenis.start()}document.body.style.overflow=open?'hidden':''}
  burger.addEventListener('click',function(){menu(mm.hidden)});
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;
    var el=document.getElementById(a.getAttribute('href').slice(1));if(!el)return;
    e.preventDefault();if(!mm.hidden)menu(false);scrollToEl(el);history.replaceState(null,'','#'+el.id);
  });
  window.addEventListener('keydown',function(e){if(e.key==='Escape'&&!mm.hidden)menu(false)});
  window.addEventListener('resize',function(){if(window.innerWidth>1460&&!mm.hidden)menu(false)});
  var links=$$('#nav a'),secs=links.map(function(a){return document.getElementById(a.getAttribute('href').slice(1))});
  var steps=$('#steps'),stepEls=$$('.step',steps),tick=false;
  function onScroll(){
    tick=false;var y=window.pageYOffset,vh=window.innerHeight,cur=-1;
    hdr.classList.toggle('is-stuck',y>10);
    secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<vh*.42)cur=i});
    var last=secs[secs.length-1];if(last&&last.getBoundingClientRect().bottom<vh*.3)cur=-1;
    links.forEach(function(a,i){a.classList.toggle('is-on',i===cur)});
    if(steps){var r=steps.getBoundingClientRect(),p=Math.max(0,Math.min(1,(vh*.62-r.top)/(r.height-40)));
      steps.style.setProperty('--p',p.toFixed(3));
      stepEls.forEach(function(s,i){s.classList.toggle('on',p>=i/(stepEls.length-1)-.02)})}
  }
  window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});
  onScroll();
}
function initSmooth(){
  var touch=window.matchMedia('(hover: none)').matches;
  if(window.Lenis&&!reduce&&!touch){
    try{lenis=new Lenis({lerp:.11,wheelMultiplier:1});}catch(e){lenis=null}
  }
  var g=window.gsap,ST=window.ScrollTrigger;
  if(lenis){
    if(g&&ST){lenis.on('scroll',ST.update);g.ticker.add(function(tm){lenis.raf(tm*1000)});g.ticker.lagSmoothing(0)}
    else{(function raf(tm){lenis.raf(tm);requestAnimationFrame(raf)})(0)}
  }
  if(g&&ST&&!reduce){
    g.registerPlugin(ST);
    g.to('.perf',{yPercent:12,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
    g.to('.glow',{yPercent:-14,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
    g.fromTo('.trace-bg',{xPercent:-4},{xPercent:4,ease:'none',scrollTrigger:{trigger:'#shchity',start:'top bottom',end:'bottom top',scrub:true}});
    g.fromTo('.din-rail',{xPercent:-1.5},{xPercent:1.5,ease:'none',scrollTrigger:{trigger:'#din',start:'top bottom',end:'bottom top',scrub:true}});
    g.fromTo('.sv-l1',{x:-26},{x:26,ease:'none',scrollTrigger:{trigger:'#scene',start:'top bottom',end:'bottom top',scrub:true}});
    g.fromTo('.tracks',{scaleY:.8,transformOrigin:'50% 0'},{scaleY:1.12,ease:'none',scrollTrigger:{trigger:'#rezultat',start:'top bottom',end:'top top',scrub:true}});
    g.fromTo('.form-art',{x:-30},{x:20,ease:'none',scrollTrigger:{trigger:'#zayavka',start:'top bottom',end:'bottom top',scrub:true}});
  }
}

/* ---------- конверсии Google Ads ---------- */
var AW='AW-18619872310/',CONV={tel:AW+'5iwECNfqgscdELbo0q5F',contact:AW+'LO63CJr0_cYdELbo0q5F',form:AW+'jB0iCK70gscdELbo0q5F'};
function conv(k){if(typeof window.gtag==='function')window.gtag('event','conversion',{'send_to':CONV[k],'value':1.0,'currency':'USD'})}
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href^="tel:"],a[href*="wa.me/"],a[href*="instagram.com"],a[href^="mailto:"]');
  if(!a)return;
  conv(a.getAttribute('href').indexOf('tel:')===0?'tel':'contact');
});

/* ---------- форма ---------- */
function initForm(){
  var f=$('#form');if(!f)return;
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var name=f.elements.name,phone=f.elements.phone,ok=true;
    [name,phone].forEach(function(i){i.closest('.fld').classList.remove('err')});
    if(!name.value.trim()){name.closest('.fld').classList.add('err');ok=false}
    if(phone.value.replace(/\D/g,'').length<10){phone.closest('.fld').classList.add('err');ok=false}
    if(!ok){(f.querySelector('.err input')||name).focus();return}
    var obj=f.querySelector('input[name=object]:checked'),c=f.elements.comment.value.trim();
    var txt=plain('wa.form')+'\n'+plain('wa.f.name')+': '+name.value.trim()+'\n'+plain('wa.f.phone')+': '+phone.value.trim()+'\n'+plain('wa.f.obj')+': '+(obj?obj.value:'')+(c?'\n'+plain('wa.f.comm')+': '+c:'');
    conv('form');
    window.open('https://wa.me/'+PHONE+'?text='+encodeURIComponent(txt),'_blank','noopener');
    $('#formOk').hidden=false;
  });
}

/* ---------- старт ---------- */
function start(){
  buildPanel();initScene();initLang();initSmooth();initNav();initReveal();initRails();initForm();
  drawLeaders();
  var hero=$('#hero');
  requestAnimationFrame(function(){requestAnimationFrame(function(){
    hero.classList.add('is-ready');
    var hs=$('.sh--hero');if(hs)hs.classList.add('in');
    setTimeout(function(){if(panel){panel.classList.add('in');energize(45)}},reduce?0:350);
  })});
  var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(drawLeaders,120)});
  window.addEventListener('load',drawLeaders);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(drawLeaders);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
