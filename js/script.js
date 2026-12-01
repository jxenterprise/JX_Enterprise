/* =========================================================
   JX ENTERPRISE — script principal
   ========================================================= */
(function () {
  'use strict';

  var WA = '573150519663';
  var CORREO = 'jxenterpriseshop@gmail.com';
  var MIN_PRELOADER = 2000; // duración mínima de la animación de carga (ms)

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Preloader: barra dorada + porcentaje ---------- */
  (function preloader() {
    var pre = document.getElementById('preloader');
    var fill = document.getElementById('preFill');
    var pct = document.getElementById('prePct');
    if (!pre) return;

    var start = Date.now();
    var pageReady = false;
    var value = 0;

    function paint(v) {
      value = v;
      if (fill) fill.style.width = v + '%';
      if (pct) pct.textContent = Math.round(v);
    }

    function finish() {
      paint(100);
      setTimeout(function () {
        pre.classList.add('is-done');
        document.body.classList.remove('is-locked');
        setTimeout(function () { pre.setAttribute('hidden', ''); }, 650);
        revealFirst();
      }, 260);
    }

    document.body.classList.add('is-locked');

    var timer = setInterval(function () {
      var elapsed = Date.now() - start;
      var byTime = (elapsed / MIN_PRELOADER) * 100;
      var target = pageReady ? byTime : Math.min(byTime, 92);
      var next = Math.min(99, Math.max(value, target));
      paint(next);

      if (pageReady && elapsed >= MIN_PRELOADER) {
        clearInterval(timer);
        finish();
      }
    }, 40);

    window.addEventListener('load', function () { pageReady = true; });
    // Red de seguridad: nunca dejar la página bloqueada
    setTimeout(function () {
      pageReady = true;
      if (!pre.classList.contains('is-done')) { clearInterval(timer); finish(); }
    }, 7000);
  })();

  /* ---------- 2. Header con sombra al bajar ---------- */
  (function header() {
    var h = document.getElementById('header');
    var wa = document.querySelector('.wa-float');
    var footer = document.querySelector('.footer');
    if (!h) return;

    function onScroll() {
      h.classList.toggle('is-stuck', window.scrollY > 24);
      if (wa && footer) {
        var r = footer.getBoundingClientRect();
        wa.classList.toggle('is-hidden', r.top < window.innerHeight - 40);
      }
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
  })();

  /* ---------- 3. Menú móvil ---------- */
  (function menu() {
    var burger = document.getElementById('burger');
    var nav = document.getElementById('nav');
    if (!burger || !nav) return;

    function setOpen(open) {
      nav.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      if (window.innerWidth <= 900) document.body.classList.toggle('is-locked', open);
    }

    burger.addEventListener('click', function () {
      setOpen(burger.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setOpen(false);
    });

    document.addEventListener('click', function (e) {
      if (!nav.classList.contains('is-open')) return;
      if (!nav.contains(e.target) && !burger.contains(e.target)) setOpen(false);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) setOpen(false);
    });
  })();

  /* ---------- 4. Animaciones de entrada ---------- */
  var revealFirst = function () {};
  (function reveal() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, i) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        setTimeout(function () { el.classList.add('is-in'); }, Math.min(i * 70, 350));
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    items.forEach(function (el) { io.observe(el); });

    revealFirst = function () {
      var hero = document.querySelectorAll('.hero .reveal');
      hero.forEach(function (el, i) {
        setTimeout(function () { el.classList.add('is-in'); }, i * 90);
      });
    };
  })();

  /* ---------- 5. Un solo video sonando a la vez ---------- */
  (function videos() {
    var vids = document.querySelectorAll('.reel video');
    vids.forEach(function (v) {
      v.addEventListener('play', function () {
        vids.forEach(function (o) { if (o !== v) o.pause(); });
      });
    });
  })();

  /* ---------- 6. Año del footer ---------- */
  (function anio() {
    var y = document.getElementById('anio');
    if (y) y.textContent = new Date().getFullYear();
  })();

  /* ---------- 7. Banner de cookies ---------- */
  (function cookies() {
    var box = document.getElementById('cookies');
    if (!box) return;
    var KEY = 'jx_cookies_v1';

    var guardado = null;
    try { guardado = localStorage.getItem(KEY); } catch (e) { guardado = 'na'; }
    if (guardado) return;

    setTimeout(function () { box.removeAttribute('hidden'); }, 1200);

    function decidir(valor) {
      try { localStorage.setItem(KEY, valor); } catch (e) { /* modo privado */ }
      box.setAttribute('hidden', '');
    }
    var si = document.getElementById('ckSi');
    var no = document.getElementById('ckNo');
    if (si) si.addEventListener('click', function () { decidir('aceptadas'); });
    if (no) no.addEventListener('click', function () { decidir('necesarias'); });
  })();

  /* ---------- 8. Formulario de contacto ---------- */
  (function form() {
    var f = document.getElementById('formContacto');
    if (!f) return;

    var msg = document.getElementById('formMsg');
    var btn = document.getElementById('btnEnviar');

    function error(campo, texto) {
      var p = f.querySelector('[data-err="' + campo + '"]');
      var input = f.elements[campo];
      if (p) p.textContent = texto || '';
      if (input && input.setAttribute) {
        if (texto) input.setAttribute('aria-invalid', 'true');
        else input.removeAttribute('aria-invalid');
      }
    }

    ['nombre', 'correo', 'mensaje', 'autoriza'].forEach(function (c) {
      var el = f.elements[c];
      if (el) el.addEventListener('input', function () { error(c, ''); });
      if (el) el.addEventListener('change', function () { error(c, ''); });
    });

    function validar(d) {
      var ok = true;
      if (!d.nombre || d.nombre.trim().length < 3) { error('nombre', 'Escribe tu nombre completo.'); ok = false; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.correo || '')) { error('correo', 'Escribe un correo válido.'); ok = false; }
      if (!d.mensaje || d.mensaje.trim().length < 10) { error('mensaje', 'Cuéntanos un poco más (mínimo 10 caracteres).'); ok = false; }
      if (!f.elements.autoriza.checked) { error('autoriza', 'Necesitamos tu autorización para responderte.'); ok = false; }
      return ok;
    }

    function textoWhatsApp(d) {
      return 'Hola JX Enterprise, soy ' + d.nombre + '.\n' +
        'Tipo: ' + d.tipo + '\n' +
        (d.servicio ? 'Servicio: ' + d.servicio + '\n' : '') +
        'Correo: ' + d.correo + '\n' +
        (d.telefono ? 'WhatsApp: ' + d.telefono + '\n' : '') +
        '\n' + d.mensaje;
    }

    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (msg) { msg.textContent = ''; msg.className = 'form__msg'; }

      var d = {
        nombre: f.elements.nombre.value,
        correo: f.elements.correo.value,
        telefono: f.elements.telefono.value,
        tipo: f.elements.tipo.value,
        servicio: f.elements.servicio.value,
        mensaje: f.elements.mensaje.value,
        trampa: f.elements.empresa_web.value
      };

      if (d.trampa) return;              // bot
      if (!validar(d)) {
        if (msg) { msg.textContent = 'Revisa los campos marcados.'; msg.className = 'form__msg bad'; }
        return;
      }

      btn.disabled = true;
      var textoOriginal = btn.textContent;
      btn.textContent = 'Enviando…';

      fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(d)
      })
        .then(function (r) { if (!r.ok) throw new Error('http'); return r.json(); })
        .then(function () {
          f.reset();
          if (msg) {
            msg.textContent = '¡Listo! Recibimos tu mensaje. Te respondemos muy pronto.';
            msg.className = 'form__msg ok';
          }
        })
        .catch(function () {
          // Respaldo: si el correo no está configurado, abrimos WhatsApp con los datos
          window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(textoWhatsApp(d)), '_blank', 'noopener');
          if (msg) {
            msg.innerHTML = 'Te abrimos WhatsApp con tu mensaje listo para enviar. ' +
              'También puedes escribirnos a <a href="mailto:' + CORREO + '">' + CORREO + '</a>.';
            msg.className = 'form__msg ok';
          }
        })
        .then(function () {
          btn.disabled = false;
          btn.textContent = textoOriginal;
        });
    });
  })();

})();
