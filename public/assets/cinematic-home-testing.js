/* Progressive enhancement: adds visual effects without replacing website content. */
(function(){
  var stage=null,hero=null,pending=false;
  function init(){
    var target=document.querySelector("main .home-hero");
    if(!target||target.parentElement.classList.contains("fx-cinema-stage"))return;
    var wrapper=document.createElement("div");
    wrapper.className="fx-cinema-stage";
    target.parentNode.insertBefore(wrapper,target);
    wrapper.appendChild(target);
    stage=wrapper;hero=target;paint();
  }
  function paint(){
    if(!stage||!stage.isConnected){pending=false;return}
    var bounds=stage.getBoundingClientRect(),dist=Math.max(1,bounds.height-innerHeight);
    var pct=Math.max(0,Math.min(1,-bounds.top/dist));
    stage.style.setProperty("--fx-scene-progress",String(pct));
    stage.style.setProperty("--fx-scene-scale",String(1.04+pct*.085));
    stage.style.setProperty("--fx-wave-y",String((1-pct)*100)+"%");
    pending=false;
  }
  function schedule(){if(!pending){pending=true;requestAnimationFrame(paint)}}
  document.addEventListener("DOMContentLoaded",init);
  new MutationObserver(function(){init()}).observe(document.documentElement,{childList:true,subtree:true});
  addEventListener("scroll",schedule,{passive:true});addEventListener("resize",schedule,{passive:true});
  init();
})();