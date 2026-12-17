/* Offre spéciale Noël — Débroussailleuse thermique 2 temps */
(function () {
  'use strict';

  var WA_NUMBER = '24177922097';
  var WA_BASE = 'https://wa.me/' + WA_NUMBER + '?text=';
  var DEFAULT_MSG = "Bonjour, je suis intéressé(e) par l'offre spéciale Noël de la débroussailleuse thermique 2 temps à 170 000 CFA. Est-elle toujours disponible ?";
  var waLink = function (msg) { return WA_BASE + encodeURIComponent(msg); };

  /* Tous les boutons WhatsApp ouvrent la discussion avec le bon numéro */
  document.querySelectorAll('a[data-wa]').forEach(function (a) {
    a.href = waLink(DEFAULT_MSG);
  });

  /* ----- En-tête au défilement ----- */
  var nav = document.getElementById('nav');
  var onScroll = function () {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 24);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ----- Menu mobile ----- */
  var navToggle = document.getElementById('navToggle');
  var mobileMenu = document.getElementById('mobileMenu');
  if (navToggle && mobileMenu) {
    var setMenu = function (open) {
      mobileMenu.classList.toggle('open', open);
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    };
    navToggle.addEventListener('click', function () {
      setMenu(!mobileMenu.classList.contains('open'));
    });
    mobileMenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) setMenu(false);
    });
  }

  /* ----- Compte à rebours de Noël ----- */
  var cd = document.getElementById('countdown');
  if (cd) {
    var now = new Date();
    var deadline = new Date(now.getFullYear(), 11, 25, 23, 59, 59).getTime();
    if (now.getTime() > deadline) {
      /* Après Noël : on n'affiche un nouveau compte à rebours que si Noël est proche */
      var next = new Date(now.getFullYear() + 1, 11, 25, 23, 59, 59).getTime();
      deadline = (next - now.getTime() < 45 * 24 * 3600 * 1000) ? next : 0;
    }
    var dEl = document.getElementById('cd-d');
    var hEl = document.getElementById('cd-h');
    var mEl = document.getElementById('cd-m');
    var sEl = document.getElementById('cd-s');
    var pad = function (n) { return String(n).padStart(2, '0'); };
    var timer = null;
    var tick = function () {
      var diff = deadline - Date.now();
      if (!deadline || diff <= 0) {
        cd.innerHTML = '<span class="cd-done">Offre prolongée — jusqu\'à épuisement du stock</span>';
        if (timer) clearInterval(timer);
        return;
      }
      var sec = Math.floor(diff / 1000);
      dEl.textContent = pad(Math.floor(sec / 86400));
      hEl.textContent = pad(Math.floor((sec % 86400) / 3600));
      mEl.textContent = pad(Math.floor((sec % 3600) / 60));
      sEl.textContent = pad(sec % 60);
    };
    tick();
    if (deadline && deadline > Date.now()) timer = setInterval(tick, 1000);
  }

  /* ----- Apparition des blocs au défilement ----- */
  var reveals = document.querySelectorAll('.reveal');
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || reduceMotion) {
    reveals.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ----- Galerie / lightbox ----- */
  var galleryButtons = Array.prototype.slice.call(document.querySelectorAll('.g-item'));
  var lightbox = document.getElementById('lightbox');
  var lbImg = document.getElementById('lbImg');
  if (galleryButtons.length && lightbox && lbImg) {
    var current = 0;
    var showImage = function (i) {
      current = (i + galleryButtons.length) % galleryButtons.length;
      var btn = galleryButtons[current];
      lbImg.src = btn.getAttribute('data-full');
      var img = btn.querySelector('img');
      lbImg.alt = img ? img.alt : '';
    };
    var openLb = function (i) {
      showImage(i);
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
      document.getElementById('lbClose').focus();
    };
    var closeLb = function () {
      lightbox.hidden = true;
      document.body.style.overflow = '';
      if (galleryButtons[current]) galleryButtons[current].focus();
    };
    galleryButtons.forEach(function (btn, i) {
      btn.addEventListener('click', function () { openLb(i); });
    });
    document.getElementById('lbClose').addEventListener('click', closeLb);
    document.getElementById('lbPrev').addEventListener('click', function () { showImage(current - 1); });
    document.getElementById('lbNext').addEventListener('click', function () { showImage(current + 1); });
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLb();
    });
    document.addEventListener('keydown', function (e) {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') closeLb();
      else if (e.key === 'ArrowLeft') showImage(current - 1);
      else if (e.key === 'ArrowRight') showImage(current + 1);
    });
  }

  /* ----- Formulaire de commande → WhatsApp ----- */
  var form = document.getElementById('orderForm');
  if (form) {
    var errorBox = document.getElementById('formError');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (document.getElementById('f-name').value || '').trim();
      if (!name) {
        if (errorBox) {
          errorBox.textContent = 'Indiquez votre nom pour que nous puissions vous répondre.';
          errorBox.classList.add('show');
        }
        document.getElementById('f-name').focus();
        return;
      }
      if (errorBox) errorBox.classList.remove('show');
      var city = document.getElementById('f-city').value;
      var qty = document.getElementById('f-qty').value;
      var need = document.getElementById('f-need').value;
      var extra = (document.getElementById('f-msg').value || '').trim();
      var qtyLabel = qty === 'Plus de 3' ? 'plus de 3 machines' : qty + (qty === '1' ? ' machine' : ' machines');
      var body;
      if (need === 'Commander') {
        body = 'Bonjour, je suis ' + name + '. Je souhaite commander ' + qtyLabel +
          ' — débroussailleuse thermique 2 temps NTB520B (offre spéciale Noël à partir de 170 000 CFA).';
      } else {
        body = 'Bonjour, je suis ' + name + '. ' + need + ' pour la débroussailleuse thermique 2 temps NTB520B (offre spéciale Noël à partir de 170 000 CFA).';
      }
      body += ' Livraison : ' + city + '.';
      if (extra) body += ' ' + extra;
      var link = waLink(body);
      var win = window.open(link, '_blank', 'noopener');
      if (!win) window.location.href = link;
    });
  }

  /* ----- Année dans le pied de page ----- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ----- Flocons de neige (canvas) ----- */
  var canvas = document.getElementById('snow');
  if (canvas && canvas.getContext && !reduceMotion) {
    var ctx = canvas.getContext('2d');
    var w = 0, h = 0, flakes = [], dpr = Math.min(window.devicePixelRatio || 1, 2);
    var resize = function () {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.max(24, Math.min(64, Math.round(w / 18)));
      flakes = [];
      for (var i = 0; i < count; i++) {
        flakes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 2.1 + 0.7,
          vy: Math.random() * 0.5 + 0.22,
          vx: (Math.random() - 0.5) * 0.25,
          o: Math.random() * 0.45 + 0.2,
          p: Math.random() * Math.PI * 2
        });
      }
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });
    var draw = function () {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.p += 0.012;
        f.y += f.vy;
        f.x += f.vx + Math.sin(f.p) * 0.22;
        if (f.y > h + 6) { f.y = -6; f.x = Math.random() * w; }
        if (f.x < -6) f.x = w + 6;
        if (f.x > w + 6) f.x = -6;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,' + f.o.toFixed(2) + ')';
        ctx.fill();
      }
      window.requestAnimationFrame(draw);
    };
    window.requestAnimationFrame(draw);
  }
})();
