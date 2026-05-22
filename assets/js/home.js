document.addEventListener('DOMContentLoaded', () => {
  const track = document.getElementById('carouselTrack');
  const dotsContainer = document.getElementById('carouselDots');
  const slides = Array.from(track.children);
  const total = slides.length;
  let current = 0;
  let autoTimer;

  function getVisible() {
    const w = window.innerWidth;
    if (w < 768) return 1;
    if (w < 1200) return 2;
    return 3;
  }

  function updateActiveSlides(){
    slides.forEach((slide,index)=>{
      slide.classList.toggle('active', index === current + 1 || (getVisible()===1 && index===current));
    });
  }

  function buildDots() {
    dotsContainer.innerHTML = '';
    const vis = getVisible();
    const pages = Math.ceil(total / vis);
    for (let i = 0; i < pages; i++) {
      const d = document.createElement('button');
      d.className = 'dot' + (i === 0 ? ' active' : '');
      d.addEventListener('click', () => goTo(i * vis));
      dotsContainer.appendChild(d);
    }
  }

  function goTo(index) {
    const vis = getVisible();
    const maxIndex = total - vis;
    current = Math.max(0, Math.min(index, maxIndex));
    const slideW = slides[0].offsetWidth + 22;
    track.style.transform = `translateX(-${current * slideW}px)`;
    const activePage = Math.floor(current / vis);
    dotsContainer.querySelectorAll('.dot').forEach((d, i) => {
      d.classList.toggle('active', i === activePage);
    });
    updateActiveSlides();
  }

  function next() {
    const vis = getVisible();
    if (current + vis >= total) goTo(0);
    else goTo(current + 1);
  }

  function startAuto(){
    clearInterval(autoTimer);
    autoTimer = setInterval(next, 3500);
  }

  buildDots();
  goTo(0);
  startAuto();

  window.addEventListener('resize', () => { buildDots(); goTo(0); });

  let startX = 0;
  track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; clearInterval(autoTimer); });
  track.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) diff > 0 ? next() : goTo(current - 1);
    startAuto();
  });

  track.addEventListener('mouseenter', ()=> clearInterval(autoTimer));
  track.addEventListener('mouseleave', startAuto);
});