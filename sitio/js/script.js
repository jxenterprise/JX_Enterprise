/* =====================================================================
   JX ENTERPRISE — script principal (vanilla JS, sin librerías)
   Lo usa: index.html (las páginas legales y la 404 no lo necesitan).
   Bloques:
     0. Marca <html class="js"> (activa las animaciones de entrada)
     1. Preloader (barra dorada + porcentaje, mínimo 2 s)
     2. Header: fondo sólido al bajar + ocultar WhatsApp sobre el footer
     3. Menú móvil (hamburguesa) con fondo oscuro y cierre con Escape
     4. Animaciones de entrada (reveal) con IntersectionObserver
     5. Videos: solo uno suena a la vez
     6. Año del footer
     7. Aviso de cookies (+ reabrirlo desde el footer)
     8. Enlaces "Cotizar" que preseleccionan el servicio en el formulario
     9. Formulario de contacto (Resend → respaldo WhatsApp)
    10. Menú: resaltar la sección visible
   ⚠ Si cambias el WhatsApp o el correo, cámbialos también en index.html,
     404.html, páginas legales, JSON-LD y llms.txt (ver CLAUDE.md).
   ===================================================================== */
(function () {
  'use strict';

  var WA = '573150519663';                 // WhatsApp en formato internacional, sin +
  var CORREO = 'jxenterpriseshop@gmail.com';
  var MIN_PRELOADER = 2000;                // duración mínima de la pantalla de carga (ms)

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 0. Clase "js" ----------
     Las animaciones .reveal solo se ocultan si existe html.js (ver CSS §24).
     Así, si el JS falla, todo el contenido se ve igual. */
  document.documentElement.classList.add('js');

  /* La función que muestra el hero se define en el bloque 4; el preloader
     la llama al terminar. Se declara aquí para que exista desde el inicio. */
  var revealFirst = function () {};

  /**
   * 1. Preloader
   * Qué hace: llena la barra según el tiempo transcurrido (tope 92% hasta
   *   que la página termine de cargar), luego llega a 100% y se desvanece.
   * Seguridad: a los 7 s se cierra sí o sí (y el CSS también lo oculta
   *   solo si el JS no corre).
   * Depende de: #preloader, #preFill, #prePct · .is-done y body.is-locked en CSS.
   */
  (function preloader() {
    var pre = document.getElementById('preloader');
    var fill = document.getElementById('preFill');
    var pct = document.getElementById('prePct');
    if (!pre) return;

    var start = Date.now();
    var pageReady = document.readyState === 'complete';
    var value = 0;
    var done = false;

    function paint(v) {
      value = v;
      if (fill) fill.style.width = v + '%';
      if (pct) pct.textContent = Math.round(v);
    }

    function finish() {
      if (done) return;
      done = true;
      clearInterval(timer);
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
      paint(Math.min(99, Math.max(value, target)));
      if (pageReady && elapsed >= MIN_PRELOADER) finish();
    }, 40);

    window.addEventListener('load', function () { pageReady = true; });
    setTimeout(function () { pageReady = true; finish(); }, 7000);
  })();

  /**
   * 2. Header y botón flotante
   * Qué hace: añade .is-stuck al header al bajar 24px, y oculta el botón
   *   flotante de WhatsApp cuando el footer entra en pantalla (para no
   *   tapar los enlaces legales).
   */
  (function header() {
    var h = document.getElementById('header');
    var wa = document.querySelector('.wa-float');
    var footer = document.querySelector('.footer');
    if (!h) return;

    var ticking = false;
    function update() {
      ticking = false;
      h.classList.toggle('is-stuck', window.scrollY > 24);
      if (wa && footer) {
        var r = footer.getBoundingClientRect();
        // En celular/tablet se esconde mientras se ve el hero (no tapa su botón)
        // y al llegar al footer (no tapa los enlaces legales).
        var enHero = window.innerWidth <= 900 && window.scrollY < window.innerHeight * 0.45;
        wa.classList.toggle('is-hidden', enHero || r.top < window.innerHeight - 40);
      }
    }
    function onScroll() {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
  })();

  /**
   * 3. Menú móvil (hamburguesa, ≤900px)
   * Qué hace: abre/cierra el panel lateral, muestra el fondo oscuro
   *   (#navScrim), bloquea el scroll del body, sincroniza aria-expanded,
   *   cierra con Escape, al tocar fuera o al elegir un enlace, y devuelve
   *   el foco a la hamburguesa al cerrar con teclado.
   * Depende de: #burger, #nav, #navScrim · .nav.is-open en CSS.
   */
  (function menu() {
    var burger = document.getElementById('burger');
    var nav = document.getElementById('nav');
    var scrim = document.getElementById('navScrim');
    if (!burger || !nav) return;

    var mq = window.matchMedia('(max-width: 900px)');

    // Con el menú cerrado en móvil, sus enlaces no deben recibir foco
    function syncInert(open) {
      if (mq.matches && !open) nav.setAttribute('inert', '');
      else nav.removeAttribute('inert');
    }

    function setOpen(open, devolverFoco) {
      nav.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      if (scrim) scrim.hidden = !open;
      if (mq.matches) document.body.classList.toggle('is-locked', open);
      syncInert(open);
      if (open) {
        var first = nav.querySelector('a');
        if (first) first.focus({ preventScroll: true });
      } else if (devolverFoco) {
        burger.focus();
      }
    }

    syncInert(false);

    burger.addEventListener('click', function () {
      setOpen(burger.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
    if (scrim) scrim.addEventListener('click', function () { setOpen(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) setOpen(false, true);
    });

    var onChange = function () {
      if (!mq.matches) {
        nav.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
        if (scrim) scrim.hidden = true;
        document.body.classList.remove('is-locked');
      }
      syncInert(nav.classList.contains('is-open'));
    };
    if (mq.addEventListener) mq.addEventListener('change', onChange);
    else if (mq.addListener) mq.addListener(onChange);
  })();

  /**
   * 4. Animaciones de entrada (.reveal → .is-in)
   * Qué hace: muestra cada bloque con un desvanecido corto cuando entra
   *   en pantalla. El hero espera a que termine el preloader.
   * Respeta prefers-reduced-motion (todo visible de una).
   */
  (function reveal() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      var n = 0;
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        if (el.closest('.hero') && !document.getElementById('preloader').classList.contains('is-done')) return;
        setTimeout(function () { el.classList.add('is-in'); }, Math.min(n++ * 70, 280));
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });

    items.forEach(function (el) { io.observe(el); });

    revealFirst = function () {
      document.querySelectorAll('.hero .reveal').forEach(function (el, i) {
        setTimeout(function () { el.classList.add('is-in'); io.unobserve(el); }, i * 90);
      });
    };
  })();

  /** 5. Videos: al dar play a uno, se pausan los demás. */
  (function videos() {
    var vids = document.querySelectorAll('.reel video');
    vids.forEach(function (v) {
      v.addEventListener('play', function () {
        vids.forEach(function (o) { if (o !== v) o.pause(); });
      });
    });
  })();

  /** 6. Año actual en el copyright del footer. */
  (function anio() {
    var y = document.getElementById('anio');
    if (y) y.textContent = new Date().getFullYear();
  })();

  /**
   * 7. Aviso de cookies
   * Qué hace: lo muestra si el visitante aún no decidió; guarda la
   *   decisión en localStorage ('aceptadas' | 'necesarias'). El botón
   *   "Configuración de cookies" del footer lo vuelve a abrir.
   *   Mientras el aviso está abierto, body.has-cookies oculta el botón
   *   flotante de WhatsApp para que no se monten.
   * ⚠ Hoy el sitio no usa cookies de terceros. Si algún día se instala
   *   GA4 o un mapa de Google, cargarlos SOLO tras 'aceptadas'.
   */
  (function cookies() {
    var box = document.getElementById('cookies');
    if (!box) return;
    var KEY = 'jx_cookies_v1';

    function leer() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
    function mostrar() { box.removeAttribute('hidden'); document.body.classList.add('has-cookies'); }
    function decidir(valor) {
      try { localStorage.setItem(KEY, valor); } catch (e) { /* modo privado: no se guarda */ }
      box.setAttribute('hidden', '');
      document.body.classList.remove('has-cookies');
    }

    if (!leer()) setTimeout(mostrar, MIN_PRELOADER + 900);

    var si = document.getElementById('ckSi');
    var no = document.getElementById('ckNo');
    var cfg = document.getElementById('ckConfig');
    if (si) si.addEventListener('click', function () { decidir('aceptadas'); });
    if (no) no.addEventListener('click', function () { decidir('necesarias'); });
    if (cfg) cfg.addEventListener('click', function () { mostrar(); if (si) si.focus(); });
  })();

  /**
   * 8. Enlaces "Cotizar" de cada servicio
   * Qué hace: al tocar un enlace con data-servicio, deja ese servicio
   *   elegido en el <select id="servicio"> del formulario.
   * ⚠ El texto de data-servicio debe ser IGUAL a una <option> del select.
   */
  (function preseleccion() {
    var sel = document.getElementById('servicio');
    if (!sel) return;
    document.addEventListener('click', function (e) {
      var a = e.target.closest('[data-servicio]');
      if (!a) return;
      var val = a.getAttribute('data-servicio');
      for (var i = 0; i < sel.options.length; i++) {
        if ((sel.options[i].value || sel.options[i].text) === val) { sel.selectedIndex = i; break; }
      }
      var tipo = document.getElementById('tipo');
      if (tipo) tipo.value = 'Cotización';
    });
  })();

  /**
   * 9. Formulario de contacto
   * Qué hace: valida, envía JSON a POST /api/contacto (functions/api/contacto.js).
   *   Si el servidor responde error (p. ej. 503 porque faltan las claves de
   *   Resend), abre WhatsApp con el mensaje ya escrito: nunca se pierde un contacto.
   * Antibots: campo trampa "empresa_web" (si viene lleno, se descarta).
   */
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
      if (!el) return;
      el.addEventListener('input', function () { error(c, ''); });
      el.addEventListener('change', function () { error(c, ''); });
    });

    function validar(d) {
      var primero = null;
      function marca(campo, texto) { error(campo, texto); if (!primero) primero = campo; }
      if (!d.nombre || d.nombre.trim().length < 3) marca('nombre', 'Escribe tu nombre completo.');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((d.correo || '').trim())) marca('correo', 'Escribe un correo válido.');
      if (!d.mensaje || d.mensaje.trim().length < 10) marca('mensaje', 'Cuéntanos un poco más (mínimo 10 caracteres).');
      if (!f.elements.autoriza.checked) marca('autoriza', 'Necesitamos tu autorización para responderte.');
      if (primero && f.elements[primero]) f.elements[primero].focus();
      return !primero;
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
        nombre: f.elements.nombre.value.trim(),
        correo: f.elements.correo.value.trim(),
        telefono: f.elements.telefono.value.trim(),
        tipo: f.elements.tipo.value,
        servicio: f.elements.servicio.value,
        mensaje: f.elements.mensaje.value.trim(),
        trampa: f.elements.empresa_web.value
      };

      if (d.trampa) return; // bot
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
        .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
        .then(function () {
          f.reset();
          if (msg) {
            msg.textContent = '¡Listo! Recibimos tu mensaje. Te respondemos muy pronto.';
            msg.className = 'form__msg ok';
          }
        })
        .catch(function () {
          // Respaldo: el correo no está configurado o falló → WhatsApp con el mensaje listo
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

  /**
   * 10. Menú: resalta el enlace de la sección que se está viendo
   * Depende de: .nav__list a[href^="#"] · .is-active en CSS.
   */
  (function activo() {
    if (!('IntersectionObserver' in window)) return;
    var links = {};
    document.querySelectorAll('.nav__list a[href^="#"]').forEach(function (a) {
      links[a.getAttribute('href').slice(1)] = a;
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var a = links[en.target.id];
        if (!a) return;
        if (en.isIntersecting) {
          Object.keys(links).forEach(function (k) { links[k].classList.remove('is-active'); });
          a.classList.add('is-active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(links).forEach(function (id) {
      var s = document.getElementById(id);
      if (s) io.observe(s);
    });
  })();

})();
