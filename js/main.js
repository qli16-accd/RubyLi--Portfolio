// Footer year
document.addEventById?.('y'); // harmless if editor has linting
const y = document.getElementById('y');
if (y) y.textContent = new Date().getFullYear();

// Cursor dot
(function(){
  const dot = document.getElementById('cursorRing');
  if (!dot) return;

  let raf = null;
  let targetX = 0, targetY = 0;
  let currX = 0, currY = 0;

  const prefersReduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lerp = (a,b,t)=> a + (b-a)*t;

  function tick(){
    const t = prefersReduce ? 1 : 0.24;
    currX = lerp(currX, targetX, t);
    currY = lerp(currY, targetY, t);
    dot.style.left = currX + 'px';
    dot.style.top  = currY + 'px';
    raf = requestAnimationFrame(tick);
  }

  window.addEventListener('mousemove', (e)=>{
    targetX = e.clientX;
    targetY = e.clientY;
    dot.classList.add('is-active');
    if (!raf) raf = requestAnimationFrame(tick);
  }, { passive: true });

  window.addEventListener('mouseleave', ()=>{
    dot.classList.remove('is-active','is-hover','is-pressed');
  });

  window.addEventListener('mousedown', ()=> dot.classList.add('is-pressed'));
  window.addEventListener('mouseup',   ()=> dot.classList.remove('is-pressed'));

  const hoverables = 'a, button, [role="button"], input, select, textarea, summary';
  document.addEventListener('mouseover', (e)=>{
    if (e.target && e.target.closest && e.target.closest(hoverables)) dot.classList.add('is-hover');
  });
  document.addEventListener('mouseout', (e)=>{
    if (e.target && e.target.closest && e.target.closest(hoverables)) dot.classList.remove('is-hover');
  });
})();

// Image fade-in on load
(function(){
  const imgs = Array.from(document.querySelectorAll('img'));
  imgs.forEach(img => {
    const mark = ()=> img.classList.add('is-loaded');
    if (img.complete && img.naturalWidth > 0) {
      mark();
    } else {
      img.addEventListener('load', mark, { once:true });
      img.addEventListener('error', mark, { once:true });
    }
  });
})();
