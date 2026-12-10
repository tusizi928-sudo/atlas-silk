/* Preserve the approved homepage proportions on wide desktop screens. */
(()=>{
  const root=document.documentElement;
  const update=()=>root.style.setProperty('--home-scale',String(Math.max(1,window.innerWidth/1440)));
  update();
  window.addEventListener('resize',update,{passive:true});
})();
