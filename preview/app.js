'use strict';
const $=(q,el=document)=>el.querySelector(q), $$=(q,el=document)=>Array.from(el.querySelectorAll(q));
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const mast=$('.mast'), menu=$('.menu'), nav=$('.nav-services'), drop=$('button',nav);
const trackScroll=()=>mast.classList.toggle('scrolled',scrollY>8);
trackScroll();
addEventListener('scroll',trackScroll,{passive:true});
function servicesMenu(on) {
  nav.classList.toggle('open',on);
  drop.setAttribute('aria-expanded',String(on));
  drop.setAttribute('aria-label',(on?'Hide':'Show')+' service menu');
}
function mobileMenu(on) {
  mast.classList.toggle('expanded',on);
  menu.setAttribute('aria-expanded',String(on));
  menu.setAttribute('aria-label',(on?'Close':'Open')+' navigation');
  if (!on) servicesMenu(false);
}
menu.addEventListener('click',()=>mobileMenu(!mast.classList.contains('expanded')));
let hoverDelay;
nav.addEventListener('pointerenter',e=>{
  if(e.pointerType==='mouse' && innerWidth>960) hoverDelay=setTimeout(()=>servicesMenu(true),160);
});
nav.addEventListener('pointerleave',()=>{
  clearTimeout(hoverDelay);
  if(innerWidth>960 && !nav.contains(document.activeElement)) servicesMenu(false);
});
drop.addEventListener('click',()=>{clearTimeout(hoverDelay);servicesMenu(!nav.classList.contains('open'))});
document.addEventListener('click',e=>{
  if(!mast.contains(e.target) || e.target.closest('a')) mobileMenu(false);
  else if(!nav.contains(e.target)) servicesMenu(false);
});
document.addEventListener('focusin',e=>{
  if(!nav.contains(e.target)) servicesMenu(false);
  if(!mast.contains(e.target)) mobileMenu(false);
});
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return;
  if(nav.classList.contains('open')){servicesMenu(false);drop.focus()}
  else if(mast.classList.contains('expanded')) {mobileMenu(false);menu.focus()}
});
matchMedia('(max-width:960px)').addEventListener('change',()=>mobileMenu(false));

if('IntersectionObserver' in window && !reduced.matches){
  const reveal=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
    if(isIntersecting){target.classList.remove('pending');reveal.unobserve(target)}
  }),{rootMargin:'0px 0px 30px 0px'});
  $$('[data-reveal]').forEach(el=>{
    if(el.getBoundingClientRect().top>innerHeight){el.classList.add('pending');reveal.observe(el)}
  });
}
const tabs=$$('[role="tab"]');
function displayTab(tab){
  tabs.forEach(t=>{
    t.tabIndex=t===tab?0:-1;
    t.setAttribute('aria-selected',t===tab);
    document.getElementById(t.getAttribute('aria-controls')).hidden=t!==tab;
  });
}
tabs.forEach((t,i)=>{
  t.onclick=()=>displayTab(t);
  t.onkeydown=e=>{
    const index={ArrowDown:i+1,ArrowRight:i+1,ArrowUp:i-1,ArrowLeft:i-1,Home:0,End:tabs.length-1}[e.key];
    if(index===undefined)return;
    e.preventDefault();
    const tab=tabs[(index+tabs.length)%tabs.length];
    displayTab(tab);
    tab.focus();
  }
});
$$('dialog').forEach(d=>{
  $('[data-close]',d).onclick=()=>d.close();
  d.addEventListener('click',e=>{if(e.target===d)d.close()});
});
const guide=$('#guide');
if(guide){
  const scenes=$$('.slide'),segments=$$('[data-jump]'),toggle=$('.toggle'),back=$('[data-back]'),next=$('[data-next]');
  let current=0,paused=false,timer,started,remaining=8000;
  function schedule(){
    started=performance.now();
    timer=setTimeout(()=>show(current+1),remaining);
  }
  function pause(stop){
    paused=stop;
    guide.classList.toggle('paused',paused);
    toggle.setAttribute('aria-label',paused?'Play overview':'Pause overview');
    if(stop){clearTimeout(timer);remaining=Math.max(10,remaining-performance.now()+started)}
    else schedule();
  }
  function show(i){
    clearTimeout(timer);
    current=i;
    scenes.forEach((el,j)=>{
      el.hidden=j!==i;
      segments[j].className=j<i?'past':j===i?'current':'';
      segments[j].setAttribute('aria-current',j===i?'step':'false');
    });
    const last=current===scenes.length-1;
    back.disabled=current===0;
    next.textContent=last?'Done':'Next';
    toggle.hidden=last;
    if(last)segments[i].className='past';
    remaining=8000;
    if(!paused && !last)schedule();
  }
  toggle.onclick=()=>pause(!paused);
  back.onclick=()=>show(current-1);
  next.onclick=()=>current===scenes.length-1?guide.close():show(current+1);
  segments.forEach((el,j)=>el.onclick=()=>show(j));
  $$('[data-guide]').forEach(b=>b.onclick=()=>{
    guide.showModal();
    paused=reduced.matches;
    guide.classList.toggle('paused',paused);
    toggle.setAttribute('aria-label',paused?'Play overview':'Pause overview');
    show(0);
  });
  guide.addEventListener('close',()=>{clearTimeout(timer);segments.forEach(el=>el.className='')});
}
const filters=$$('[data-category]');
function filter(group){
  filters.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.category===group)));
  $$('[data-group]').forEach(card=>card.hidden=group!=='All services' && card.dataset.group!==group);
}
filters.forEach(btn=>btn.onclick=()=>filter(btn.dataset.category));
if(filters.length){
  const openFromLink=()=>{
    const card=document.getElementById(location.hash.slice(1));
    if(!card?.dataset.group)return;
    if(card.hidden)filter('All services');
    $('button',card).focus({preventScroll:true});
    card.scrollIntoView({block:'center',behavior:'instant'});
    const modal=$('dialog',card);
    if(!modal.open)modal.showModal();
    history.replaceState(null,'',location.pathname);
  };
  addEventListener('hashchange',openFromLink);
  openFromLink();
  $$('[data-open]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.open).showModal());
}
function statusText(form,msg,ok=false) {
  const status=$('[role="status"]',form);
  status.classList.toggle('success',ok);
  status.textContent=msg;
}
function checkText(form){
  for(const input of $$('textarea[required],input[type="text"][required]',form)){
    input.setCustomValidity(input.value.trim()?'':'Please enter a value.');
    input.oninput=()=>input.setCustomValidity('');
  }
  return form.reportValidity();
}
const inquiry=$('#inquiry');
if(inquiry){
  const chosen=new URLSearchParams(location.search).get('service');
  const item=$$('[data-key]').find(el=>el.dataset.key===chosen);
  if(item)item.checked=true;
  const phone=inquiry.elements.phone;
  phone.oninput=()=>phone.setCustomValidity('');
  const checks=$$('[name="services"]',inquiry);
  checks.forEach(c=>c.onchange=()=>checks[0].setCustomValidity(''));
  inquiry.addEventListener('submit',async event=>{
    event.preventDefault();
    if($('[type="submit"]',inquiry).disabled)return;
    statusText(inquiry,'');
    const data=new FormData(inquiry),services=data.getAll('services');
    const number=phone.value.trim();
    if(number && (!/^[+\d(). -]+$/.test(number)||number.replace(/\D/g,'').length<6))
      phone.setCustomValidity('Please enter a valid phone number.');
    checks[0].setCustomValidity(services.length?'':'Choose at least one service.');
    if(!checkText(inquiry))return;
    statusText(inquiry,'Preview check passed. No inquiry was sent.',true);
    $('[role="status"]',inquiry).scrollIntoView({block:'nearest'});
  });
  inquiry.addEventListener('input',()=>statusText(inquiry,''));
}
