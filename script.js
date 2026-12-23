// منوی همبرگری
const burger = document.querySelector('.burger');
const menu = document.querySelector('.menu');
const setMenu = open => {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
};
burger.addEventListener('click', e => { e.stopPropagation(); setMenu(!menu.classList.contains('open')); });
document.addEventListener('click', e => (!menu.contains(e.target) || e.target.closest('a')) && setMenu(false));
document.addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));
addEventListener('resize', () => innerWidth > 800 && setMenu(false));

// نام برند با کشیده، دقیقاً به عرض صفحه
const word = document.querySelector('.brand span');
function fit() {
  word.style.fontSize = '100px';
  const byWidth = 100 * word.parentElement.clientWidth * 0.96 / word.offsetWidth;
  word.style.fontSize = Math.min(byWidth, innerHeight * 0.7) + 'px';
}
document.fonts.ready.then(fit);
addEventListener('resize', fit);

// پس‌زمینه‌ی منوی بالا هنگام اسکرول
const nav = document.querySelector('nav');
addEventListener('scroll', () => nav.classList.toggle('solid', scrollY > 60), { passive: true });

// اگر عکسی هنوز اضافه نشده، نام فایل نمایش داده می‌شود
document.querySelectorAll('.ph img').forEach(img => {
  const mark = () => {
    img.parentElement.classList.add('empty');
    img.parentElement.dataset.file = img.getAttribute('src');
  };
  img.addEventListener('error', mark);
  if (img.complete && !img.naturalWidth) mark();
});

// تغییر حالت تیره و روشن
const root = document.documentElement;
const themeBtn = document.querySelector('.theme');
const label = () => {
  const light = root.classList.contains('light');
  themeBtn.setAttribute('aria-pressed', light);
  themeBtn.setAttribute('aria-label', light ? 'تغییر به حالت تیره' : 'تغییر به حالت روشن');
};
label();
themeBtn.addEventListener('click', () => {
  const swap = () => {
    const light = root.classList.toggle('light');
    try { localStorage.theme = light ? 'light' : 'dark'; } catch (e) {}
    label();
  };
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion:reduce)').matches) return swap();
  const r = themeBtn.getBoundingClientRect();
  const x = r.left + r.width / 2, y = r.top + r.height / 2;
  const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  document.startViewTransition(swap).ready.then(() => root.animate(
    { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
    { duration: 700, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' }
  ));
});
