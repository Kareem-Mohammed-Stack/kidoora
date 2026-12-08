/* Kidoora motion system — reveals, stagger, hero parallax, tilt, header + cart feedback. */
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var design = !!(window.Shopify && window.Shopify.designMode);
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var kit = document.getElementById('kid-doodle-kit');

  var STAGGER = [
    '.best-seller-item', '.faq-item', '.collection-list__item', '.product-grid > .grid__item',
    '.related-products .grid__item', '.multicolumn-list__item', '.winner-product__benefit-item',
    '.collection .grid__item'
  ].join(',');
  var TILT = '.blob-card, .play-shelf__card, .collection-list__item .card-wrapper';

  /* ---------- Doodles ---------- */
  function doodleSet(section, index) {
    var name = section.className || '';
    var html = section.innerHTML || '';
    if (name.indexOf('section-faq') !== -1 || html.indexOf('faq-header') !== -1) return ['question', 'star', 'heart'];
    if (html.indexOf('testimonials-section') !== -1) return ['star', 'heart', 'sparkle'];
    if (html.indexOf('winner-product') !== -1 || html.indexOf('product__media') !== -1) return ['balloon', 'star', 'sparkle'];
    if (html.indexOf('collection-hero') !== -1 || html.indexOf('best-seller') !== -1) return ['star', 'balloon', 'cloud'];
    var sets = [['star', 'cloud', 'heart'], ['balloon', 'moon', 'sparkle'], ['heart', 'star', 'cloud'], ['moon', 'balloon', 'heart']];
    return sets[index % sets.length];
  }

  function decorate(section, index) {
    if (section.dataset.kidDecor) return;
    if (section.offsetHeight < 80) return; // empty for now (e.g. async related products): retried later
    section.dataset.kidDecor = '1';
    section.classList.add('has-kid-doodles');
    addArt(section, index);
    if (!kit || section.querySelector('.peek-hero, .play-shelf, .collection-blobs, .footer-stage, .kid-doodles')) return;
    var piece = kit.content.cloneNode(true);
    var box = piece.querySelector('.kid-doodles');
    doodleSet(section, index).forEach(function (name, spot) {
      var svg = box.querySelector('[data-doodle="' + name + '"]');
      if (svg) svg.setAttribute('class', 'kid-doodle kid-doodle--' + (spot + 1));
    });
    box.querySelectorAll('svg').forEach(function (svg) { if (!svg.getAttribute('class')) svg.remove(); });
    section.appendChild(piece);
  }

  /* ---------- Illustrations: one character per section, matched to content ---------- */
  var artKit = document.getElementById('kid-art-kit');
  var ROTATION = ['dino', 'duck', 'rainbow', 'bear', 'plane', 'sun', 'kite', 'blocks', 'balloons', 'rocket'];
  var lastArt = '';
  var artCount = 0;

  function artFor(section) {
    var html = section.innerHTML || '';
    var name = section.className + ' ' + section.id;
    if (html.indexOf('play-shelf') !== -1) return 'balloons';
    if (/faq/i.test(name) || html.indexOf('faq-') !== -1 || html.indexOf('accordion') !== -1 && html.indexOf('product__info-wrapper') === -1) return 'owl';
    if (/testimonial|review/i.test(name + html.slice(0, 600))) return 'balloons';
    if (html.indexOf('winner-product') !== -1 || html.indexOf('featured-product') !== -1) return 'rocket';
    if (html.indexOf('product__info-wrapper') !== -1) return 'blocks';
    if (html.indexOf('best-seller') !== -1) return 'kite';
    if (html.indexOf('cart-item') !== -1 || /cart/i.test(section.id)) return 'bear';
    if (html.indexOf('product-grid') !== -1 || html.indexOf('collection-hero') !== -1) return 'kite';
    if (html.indexOf('search') !== -1 && /search/i.test(section.id)) return 'plane';
    if (html.indexOf('contact') !== -1 || html.indexOf('newsletter') !== -1) return 'plane';
    if (/timer|countdown|promo/i.test(name)) return 'gift';
    if (/related|recommend/i.test(name + html.slice(0, 400))) return 'duck';
    return '';
  }

  function addArt(section, index) {
    if (!artKit || section.querySelector('.kid-art')) return;
    // The first section sits under the header (no gap above it) and the hero already carries brand art.
    var first = document.querySelector('#MainContent > .shopify-section');
    if (section.querySelector('.lm-video-container, .slideshow, .peek-hero, .footer-stage')) return;
    var atBottom = section === first; // no gap above the first section: sit on its bottom edge instead
    var pick = artFor(section);
    if (!pick || pick === lastArt) {
      var i = (index + artCount) % ROTATION.length;
      pick = ROTATION[i] === lastArt ? ROTATION[(i + 1) % ROTATION.length] : ROTATION[i];
    }
    var svg = artKit.content.querySelector('[data-art="' + pick + '"]');
    if (!svg) return;
    var wrap = document.createElement('span');
    wrap.className = 'kid-art kid-art--' + pick + ' kid-art--' + (artCount % 2 ? 'left' : 'right') + (atBottom ? ' kid-art--bottom' : '');
    wrap.setAttribute('aria-hidden', 'true');
    wrap.appendChild(svg.cloneNode(true));
    section.appendChild(wrap);
    if (!findSpot(section, wrap, atBottom)) { wrap.remove(); return; }
    lastArt = pick;
    artCount++;
  }

  /* Keep characters off real content: try own side, other side, then the other edge. */
  var SOLID = 'h1,h2,h3,h4,h5,h6,p,a,button,input,select,label,.price,.badge,.card img,.card__media,.best-seller-card__media,.product__media,.play-shelf__frame,.blob-card__visual,.winner-product__media';
  function overlap(a, b, pad) {
    return b.right > a.left + pad && b.left < a.right - pad && b.bottom > a.top + pad && b.top < a.bottom - pad;
  }

  function hits(wrap, section) {
    var r = wrap.getBoundingClientRect();
    var pad = 4;
    var others = document.querySelectorAll('.kid-art');
    for (var o = 0; o < others.length; o++) {
      if (others[o] !== wrap && overlap(r, others[o].getBoundingClientRect(), -6)) return true;
    }
    var scopes = [section, section.previousElementSibling, section.nextElementSibling || document.querySelector('.shopify-section-group-footer-group'), document.querySelector('.section-header')];
    for (var s = 0; s < scopes.length; s++) {
      var scope = scopes[s];
      if (!scope || !scope.querySelectorAll) continue;
      var list = scope.querySelectorAll(SOLID);
      for (var i = 0; i < list.length; i++) {
        var el = list[i];
        if (wrap.contains(el) || el.closest('.kid-doodles, .kid-art, .drawer, .modal, [hidden]')) continue;
        if (el.checkVisibility && !el.checkVisibility({ visibilityProperty: true })) continue;
        var boxes = boxesOf(el);
        for (var j = 0; j < boxes.length; j++) {
          var b = boxes[j];
          if (b.width < 2 || b.height < 2) continue;
          if (b.right > r.left + pad && b.left < r.right - pad && b.bottom > r.top + pad && b.top < r.bottom - pad) return true;
        }
      }
    }
    return false;
  }

  // Text blocks: measure the glyphs, not the (often full-width) block box.
  var range = document.createRange();
  function boxesOf(el) {
    if (/^(H[1-6]|P|LABEL)$/.test(el.tagName) && el.textContent.trim()) {
      range.selectNodeContents(el);
      return range.getClientRects();
    }
    return [el.getBoundingClientRect()];
  }

  function findSpot(section, wrap, atBottom) {
    var side = wrap.classList.contains('kid-art--left') ? 'left' : 'right';
    var other = side === 'left' ? 'right' : 'left';
    var tries = [[side, atBottom], [other, atBottom], [side, !atBottom], [other, !atBottom]];
    for (var t = 0; t < tries.length; t++) {
      wrap.classList.remove('kid-art--left', 'kid-art--right');
      wrap.classList.add('kid-art--' + tries[t][0]);
      wrap.classList.toggle('kid-art--bottom', tries[t][1]);
      if (!hits(wrap, section)) { clearDoodles(wrap); return true; }
    }
    return false;
  }

  function clearDoodles(wrap) {
    var r = wrap.getBoundingClientRect();
    document.querySelectorAll('.kid-doodle').forEach(function (d) {
      if (overlap(r, d.getBoundingClientRect(), -6)) d.style.display = 'none';
    });
  }

  /* ---------- Stagger index (resets per row-ish, capped) ---------- */
  function indexItems(scope) {
    var groups = new Map();
    scope.querySelectorAll(STAGGER).forEach(function (el) {
      var list = groups.get(el.parentNode) || [];
      list.push(el);
      groups.set(el.parentNode, list);
    });
    groups.forEach(function (list) {
      list.forEach(function (el, i) {
        el.classList.add('kid-stagger');
        el.style.setProperty('--kid-i', Math.min(i, 7));
      });
    });
  }

  /* ---------- Reveal ---------- */
  var io = 'IntersectionObserver' in window && !reduce && !design
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          io.unobserve(el);
          el.classList.add('kid-in');
          el.classList.remove('kid-pending');
          // Drop the animation hooks once done so hover/transform rules are free again.
          setTimeout(function () { el.classList.remove('kid-in'); el.classList.add('kid-done'); }, 1800);
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
    : null;

  /* Items of a section that starts on screen: only those below the fold reveal, batch-staggered. */
  var itemIo = io
    ? new IntersectionObserver(function (entries) {
        var batch = 0;
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          itemIo.unobserve(el);
          el.style.setProperty('--kid-i', Math.min(batch++, 7));
          el.classList.add('kid-item-in');
          el.classList.remove('kid-item-pending');
          setTimeout(function () { el.classList.remove('kid-item-in'); }, 1500);
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -4% 0px' })
    : null;

  function setupItems(section) {
    section.querySelectorAll(STAGGER).forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      el.classList.add('kid-item-pending');
      itemIo.observe(el);
    });
  }

  function setupSection(section, index) {
    decorate(section, index);
    if (!io) return;
    if (section.getBoundingClientRect().top < window.innerHeight * 0.92) { // above the fold: no hide, no LCP delay
      setupItems(section);
      return;
    }
    if (section.querySelector('.product__info-wrapper, .sticky-atc')) return; // keep main product untouched
    indexItems(section);
    section.classList.add('kid-pending');
    io.observe(section);
  }

  var sections = document.querySelectorAll('#MainContent > .shopify-section, #MainContent .shopify-section');
  sections.forEach(setupSection);
  function clearAllDoodles() { document.querySelectorAll('.kid-art').forEach(clearDoodles); }
  clearAllDoodles();
  function retryDecor() {
    document.querySelectorAll('#MainContent .shopify-section:not([data-kid-decor])').forEach(function (sec, i) { decorate(sec, i + 3); });
    clearAllDoodles();
  }
  window.addEventListener('load', retryDecor);
  setTimeout(retryDecor, 3500);
  var footer = document.querySelector('.shopify-section-group-footer-group .footer');
  if (footer && io && footer.getBoundingClientRect().top > window.innerHeight) {
    footer.classList.add('kid-pending');
    io.observe(footer);
  }

  if (reduce) return;
  root.classList.add('kid-motion');

  /* ---------- Hero parallax ---------- */
  var hero = document.querySelector('#MainContent > .shopify-section:first-child .lm-video-container, #MainContent > .shopify-section:first-child .peek-hero');
  var heroVisible = !!hero;
  if (hero) {
    hero.classList.add('kid-hero');
    hero.querySelectorAll('.text-overlay > *').forEach(function (el, i) { el.style.setProperty('--kid-i', i); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { heroVisible = e[0].isIntersecting; }).observe(hero);
    }
  }

  /* ---------- Scroll: header state + parallax (one rAF) ---------- */
  var ticking = false;
  function onFrame() {
    ticking = false;
    var y = window.scrollY || window.pageYOffset;
    root.classList.toggle('kid-scrolled', y > 8);
    if (hero && heroVisible) {
      var max = hero.offsetHeight * 0.045;
      hero.style.setProperty('--kid-py', Math.min(y * 0.12, max).toFixed(1) + 'px');
    }
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onFrame); }
  }, { passive: true });
  onFrame();

  /* ---------- 3D tilt (fine pointers only) ---------- */
  function bindTilt(scope) {
    if (!finePointer) return;
    scope.querySelectorAll(TILT).forEach(function (el) {
      if (el.dataset.kidTilt) return;
      el.dataset.kidTilt = '1';
      el.classList.add('kid-tilt');
      var raf = 0;
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(function () {
          el.classList.add('is-tilting');
          el.style.setProperty('--kid-ry', (px * 10).toFixed(2) + 'deg');
          el.style.setProperty('--kid-rx', (py * -8).toFixed(2) + 'deg');
        });
      });
      el.addEventListener('pointerleave', function () {
        cancelAnimationFrame(raf);
        el.classList.remove('is-tilting');
        el.style.removeProperty('--kid-rx');
        el.style.removeProperty('--kid-ry');
      });
    });
  }
  bindTilt(document);

  /* ---------- Cart feedback ---------- */
  function bump(el, cls) {
    if (!el) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    el.addEventListener('animationend', function done() {
      el.classList.remove(cls);
      el.removeEventListener('animationend', done);
    });
  }

  var bubbleHost = document.getElementById('cart-icon-bubble');
  if (bubbleHost && 'MutationObserver' in window) {
    var lastCount = bubbleHost.textContent.replace(/\D/g, '');
    new MutationObserver(function () {
      var host = document.getElementById('cart-icon-bubble');
      var count = host ? host.textContent.replace(/\D/g, '') : '';
      if (count !== lastCount) { lastCount = count; bump(host, 'kid-bump'); }
    }).observe(document.querySelector('.header__icons') || bubbleHost, { childList: true, subtree: true, characterData: true });
  }

  document.addEventListener('submit', function (e) {
    var form = e.target;
    if (!form || !form.matches || !form.matches('form[action*="/cart/add"]')) return;
    bump(form.querySelector('[type="submit"]'), 'kid-added');
  }, true);

  /* ---------- Theme editor ---------- */
  document.addEventListener('shopify:section:load', function (e) {
    var section = e.target;
    decorate(section, 0);
    bindTilt(section);
  });
})();
