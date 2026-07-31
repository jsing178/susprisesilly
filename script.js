// ============================================================
// Ambient petals — purely decorative, respects reduced motion
// ============================================================
(function petals(){
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  var container = document.getElementById('petals');
  if (!container) return;

  var count = window.innerWidth < 480 ? 10 : 18;

  for (var i = 0; i < count; i++){
    var p = document.createElement('span');
    p.className = 'petal';
    var left = Math.random() * 100;
    var duration = 10 + Math.random() * 10;
    var delay = Math.random() * 14;
    var driftX = (Math.random() * 80 - 40) + 'px';
    var scale = 0.6 + Math.random() * 0.9;

    p.style.left = left + 'vw';
    p.style.animationDuration = duration + 's';
    p.style.animationDelay = delay + 's';
    p.style.setProperty('--drift-x', driftX);
    p.style.transform = 'scale(' + scale + ')';

    container.appendChild(p);
  }
})();

// ============================================================
// Scroll reveal for sections
// ============================================================
(function reveal(){
  var targets = document.querySelectorAll(
    '.letter-card, .gallery, .qr-card, .section-title, .section-eyebrow, .section-note'
  );

  targets.forEach(function(el){ el.classList.add('reveal'); });

  if (!('IntersectionObserver' in window)){
    targets.forEach(function(el){ el.classList.add('is-visible'); });
    return;
  }

  var observer = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if (entry.isIntersecting){
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(function(el){ observer.observe(el); });
})();
