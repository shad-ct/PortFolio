// ===== Google Analytics (optional) =====
// Paste your GA4 Measurement ID (looks like 'G-XXXXXXXXXX') between the quotes.
// Leave it empty and nothing is loaded. Works on every page automatically.
const GA_ID = '';

if (GA_ID) {
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', GA_ID);
}

// Shad C T — tiny bits of interactivity. No frameworks, no build step.

// 1) Stagger the fade-in of each block
document.querySelectorAll('.fade').forEach((el, i) => {
  el.style.animationDelay = `${i * 70}ms`;
});

// 2) Live clock in India time
const clock = document.getElementById('clock');
const fmt = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata',
});
function tick() { if (clock) clock.textContent = fmt.format(new Date()); }
tick();
setInterval(tick, 10000);

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// 3) Desktop only: cursor dot + floating project preview
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (finePointer && !reduced) {
  const dot = document.getElementById('cursor');
  const preview = document.getElementById('preview');
  const previewImg = preview.querySelector('img');

  let mx = -100, my = -100;   // mouse
  let dx = mx, dy = my;       // dot (eased)
  let px = mx, py = my;       // preview (eased)

  window.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
    dot.classList.add('on');
  });
  document.addEventListener('mouseleave', () => dot.classList.remove('on'));

  // grow the dot over anything clickable
  document.querySelectorAll('a').forEach((a) => {
    a.addEventListener('mouseenter', () => dot.classList.add('big'));
    a.addEventListener('mouseleave', () => dot.classList.remove('big'));
  });

  // show a screenshot when hovering a project row
  document.querySelectorAll('[data-img]').forEach((row) => {
    new Image().src = row.dataset.img; // preload
    row.addEventListener('mouseenter', () => {
      previewImg.src = row.dataset.img;
      preview.classList.add('show');
    });
    row.addEventListener('mouseleave', () => preview.classList.remove('show'));
  });

  function loop() {
    dx += (mx - dx) * 0.2;  dy += (my - dy) * 0.2;
    px += (mx - px) * 0.12; py += (my - py) * 0.12;
    dot.style.transform = `translate(${dx}px, ${dy}px)`;

    // preview sits right of the cursor, flips left near the screen edge
    const w = 240, h = 150, pad = 24;
    let x = px + pad, y = py - h / 2;
    if (x + w > window.innerWidth - 12) x = px - w - pad;
    y = Math.max(12, Math.min(y, window.innerHeight - h - 12));
    preview.style.transform = '';
    preview.style.left = `${x}px`;
    preview.style.top = `${y}px`;

    requestAnimationFrame(loop);
  }
  loop();
}
