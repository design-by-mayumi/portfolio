const slides = [...document.querySelectorAll('header img')];
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let current = 0;
setInterval(() => {
  if (motion.matches || document.hidden || document.body.classList.contains('past')) return;
  const next = (current + 1) % slides.length;
  if (!slides[next].naturalWidth) return;
  slides[current].classList.remove('active');
  slides[next].classList.add('active');
  current = next;
}, 5000);

const header = document.querySelector('header');
const surface = document.querySelector('.surface');
const toggle = document.querySelector('button');
const menu = document.querySelector('#menu');
function showMenu(open) {
  menu.hidden = !open;
  toggle.setAttribute('aria-expanded', String(open));
}
function updateScroll() {
  const past = surface.getBoundingClientRect().top <= 1;
  document.body.classList.toggle('past', past);
  header.inert = past;
  if (!past) showMenu(false);
}
addEventListener('scroll', updateScroll, {passive:true});
addEventListener('resize', updateScroll);
updateScroll();
document.addEventListener('click', e => showMenu(toggle.contains(e.target) && menu.hidden));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !menu.hidden) {
    showMenu(false);
    toggle.focus();
  }
});

// タッチ操作ではタップ後に拡大し、自動で元のサイズに戻す。
document.querySelectorAll('.grid .preview').forEach(preview => {
  const image = preview.querySelector('img');
  let feedback;
  preview.addEventListener('pointerup', event => {
    if (!event.isPrimary || !['touch', 'pen'].includes(event.pointerType) || motion.matches) return;
    feedback?.cancel();
    const zoom = getComputedStyle(preview).getPropertyValue('--zoom').trim();
    feedback = image.animate([
      { transform: 'scale(1)' },
      { transform: 'scale(' + zoom + ')', offset: 0.4 },
      { transform: 'scale(' + zoom + ')', offset: 0.55 },
      { transform: 'scale(1)' }
    ], { duration: 900, easing: 'ease-in-out' });
  });
});

// 各要素が画面に入ったとき、一度だけ再生する。
if ('IntersectionObserver' in window && !motion.matches) {
  // 作品カードは画面に入り始めた時点で表示する。
  const cards = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-visible');
      cards.unobserve(entry.target);
    }
  });
  document.querySelectorAll('.grid article').forEach(card => cards.observe(card));

  const accents = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting || entry.intersectionRatio < 0.5) continue;
      entry.target.classList.add('is-visible');
      accents.unobserve(entry.target);
    }
  }, { threshold: 0.5, rootMargin: '0px 0px -24px 0px' });
  document.querySelectorAll('.rays, .circles img, .thanks').forEach(item => accents.observe(item));
}
