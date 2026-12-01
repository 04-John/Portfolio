/* ═══════════════════════════════════════
   MAIN JS — John Fashola Portfolio v3
═══════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {

  // Active nav link
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(a => {
    if (a.getAttribute('href') === page || (page === '' && a.getAttribute('href') === 'index.html')) {
      a.classList.add('active');
    }
  });

  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const mobileNav = document.querySelector('.nav-mobile');
  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      mobileNav.classList.toggle('open');
    });
    mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      toggle.classList.remove('open');
      mobileNav.classList.remove('open');
    }));
  }

  // Scroll reveal
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const delay = parseFloat(e.target.dataset.delay || 0);
        setTimeout(() => e.target.classList.add('visible'), delay * 1000);
        revealObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });

  document.querySelectorAll('.reveal').forEach((el, i) => {
    const siblings = [...el.parentElement.querySelectorAll('.reveal')];
    const idx = siblings.indexOf(el);
    if (!el.dataset.delay) el.dataset.delay = idx * 0.07;
    revealObs.observe(el);
  });

  // Accuracy bar
  const bar = document.getElementById('acc-bar');
  const num = document.getElementById('acc-number');
  const errNum = document.getElementById('error-counter');
  // Hero stat is above the fold, so it runs on load rather than on scroll
  if (errNum) setTimeout(() => animateVal(errNum, 90.1, '%', 1, 2000), 700);
  if (bar) {
    const obs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        setTimeout(() => {
          bar.style.width = '94.6%';
          if (num) animateVal(num, 94.6, '%', 1, 1800);
        }, 400);
        obs.unobserve(bar.parentElement);
      }
    }, { threshold: 0.5 });
    obs.observe(bar.parentElement);
  }

  // Counter animation on any [data-count] elements
  document.querySelectorAll('[data-count]').forEach(el => {
    const obs2 = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        const target = parseFloat(el.dataset.count);
        const dec    = parseInt(el.dataset.dec || 0);
        const suf    = el.dataset.suffix || '';
        animateVal(el, target, suf, dec, 1600);
        obs2.unobserve(el);
      }
    }, { threshold: 0.5 });
    obs2.observe(el);
  });
});

function animateVal(el, target, suffix, decimals, duration) {
  let start = null;
  const step = ts => {
    if (!start) start = ts;
    const p = Math.min((ts - start) / duration, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    el.textContent = (target * ease).toFixed(decimals) + suffix;
    if (p < 1) requestAnimationFrame(step);
    else el.textContent = target.toFixed(decimals) + suffix;
  };
  requestAnimationFrame(step);
}
