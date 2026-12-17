/* Nawara Nikkei · prototipo JustFlow */
(function () {
  'use strict';
  var WSP = '51994156059';

  // Carta 2026 de Nawara (PDF del Linktree). precio null = a confirmar.
  var MAKIS = ['Acevichado', 'Chifita', 'Pasión', 'Kalifornia', 'Parmesano', 'Furai', 'Inca', 'Seiji', 'Samurái', 'Spicy katsúo'];
  var CASA = ['Deku', 'Misti', 'Teko', 'Tartar', 'Yumai', 'Tokio', 'Katana', 'Kani kai', 'Shogun', 'Vegetariano', 'Emperador', 'Paltamole', 'Parrillero', 'Pizza', 'Tiger', 'Jalapeño', 'Nori'];
  var CARTA = [
    { id: 'entradas', nombre: 'Entradas', platos: [
      ['Gyozas fritas', 'Rellenas de cerdo, langostino y verduras, con salsa ponzu. 6 unidades.', 26, 'gyozas'],
      ['Ebi furai', 'Langostinos empanizados con panko, con tártara nikkei. 5 unidades.', 24, 'ebifurai'],
      ['Gyozas al vapor', 'Rellenas de cerdo, langostino y verduras, con salsa ponzu. 6 unidades.', 26],
      ['Krispy bonito', 'Croqueta de arroz de sushi con tartar de pescado picante. 3 unidades.', 24, 'krispy'],
      ['Chicken fingers', 'Dedos de pollo empanizado con tártara nikkei. 5 unidades.', 22],
      ['Kazoku tartar', 'Salmón, palta y mango en salsa de ostión, con patacones.', 35],
      ['Ensalada wakame', 'Algas wakame con aliño agridulce y ajonjolí.', 20, 'wakame'],
      ['Chini salmon taco', 'Taco de nori frito con arroz, palta y tartar de salmón. 2 unidades.', 28],
      ['Kimchi bonito taco', 'Taco de nori frito con tartar de bonito en salsa kimchee. 2 unidades.', 28],
      ['Kani dinamita taco', 'Taco de nori frito con kanikama, tobiko y salsa spicy. 2 unidades.', 28]
    ]},
    { id: 'calientes', nombre: 'Platos calientes', platos: [
      ['Yakimeshi', 'Arroz al wok con verduras orientales, huevo y pecanas.', 15],
      ['Yakimeshi de pollo', 'Arroz al wok con verduras, huevo, pecanas y pollo.', 17],
      ['Yakimeshi de langostinos', 'Arroz al wok con verduras, huevo, pecanas y langostinos.', 19],
      ['Chickenkatsu', 'Pollo empanizado con gohan, ensalada y salsa tonkatsu.', 29, 'katsu'],
      ['Chicken o katsudon', 'Pollo o cerdo empanizado con tortilla de huevo sobre gohan.', 35],
      ['Tonkatsu', 'Cerdo empanizado con gohan, ensalada y salsa tonkatsu.', 29]
    ]},
    { id: 'pokes', nombre: 'Poke bowls', platos: [
      ['Poke acevichado', 'Pescado, langostino empanizado, palta, camote frito y salsa acevichada.', 29, 'poke'],
      ['Poke spicy salmon', 'Salmón, langostino empanizado, palta, mango y mayo spicy.', 32],
      ['Poke chini', 'Salmón en salsa de ostión, palta, mango y chifles.', 32],
      ['Arma tu poke', 'Arma tu bowl como más te guste, más una bebida.', 35]
    ]},
    { id: 'makis', nombre: 'Makis', tamanos: true, platos: MAKIS.map(function (m) {
      return [m + ' maki', '', 19, m === 'Acevichado' ? 'maki1' : m === 'Parmesano' ? 'maki2' : null];
    })},
    { id: 'casa', nombre: 'Makis de la casa', platos: CASA.map(function (m, i) {
      return [m + ' maki', 'Receta de la casa.', null, i === 0 ? 'maki3' : null];
    })},
    { id: 'paquetes', nombre: 'Paquetes', platos: [
      ['Paquete de makis 1', '20 cortes, 2 sabores a elección.', 50],
      ['Paquete de makis 2', '30 cortes, 3 sabores a elección.', 72],
      ['Paquete de makis 3', '40 cortes, 4 sabores a elección.', 92],
      ['Paquete de makis 5', '50 cortes, 5 sabores a elección.', 110],
      ['Paquete de makis 4', '60 cortes, 6 sabores a elección.', 132],
      ['Nawara set 1', '12 cortes de makis, 4 de sashimi y 5 nigiris del itamae.', 60]
    ]},
    { id: 'especiales', nombre: 'Especiales', platos: [
      ['Sushi sandwich kuroro', 'Queso crema, palta, plátano frito y salmón, empanizado.', 32],
      ['Sushi sandwich clásico', 'Queso crema, palta y salmón, empanizado y frito.', 28],
      ['Sushi sandwich dinamita', 'Queso crema, palta y pasta dinamita, con salsa fuji.', 32],
      ['Ensalada dinamita', 'Wakame, kanikama, salmón, palta y tobiko con masa crocante.', 38],
      ['Nawara roll', 'Plátano bellaco frito relleno de salmón, queso crema y palta.', 32]
    ]},
    { id: 'frescos', nombre: 'Tiraditos, sashimi y nigiris', platos: [
      ['Tiradito Uzugoro', 'Pescado fresco con ponzu nikkei e hilos de camote.', 20],
      ['Tiradito Tako', 'Pulpo flameado con chimichurri nikkei y ponzu.', 22],
      ['Tiradito Kazoku', 'Salmón flameado en salsa de ostión, palta y ponzu.', 22],
      ['Sashimi', '4 cortes. Salmón, atún, bonito, pulpo, langostino o conchas.', 24],
      ['Sashimi moriawase', '6 cortes de pescado y 4 de mariscos del itamae.', 35],
      ['Nigiris', '2 cortes.', 14, 'nigiri'],
      ['Nigiri set', '8 cortes.', 40],
      ['Nigiris nikkei', 'Flameados con nuestra sazón. 2 unidades.', 16],
      ['Nigiri set nikkei', '4 pares flameados, 4 sabores a elegir.', 60]
    ]},
    { id: 'bebidas', nombre: 'Bebidas', platos: [
      ['Agua 500 ml', '', 6], ['Gaseosa 500 ml', '', 7], ['Aloe 500 ml', '', 10],
      ['Té helado (vaso)', '', 6], ['Té jazmín o verde (tetera)', '', 12],
      ['Refresco de la casa (vaso)', '', 8], ['Cusqueña', '', 10], ['Pilsen', '', 10],
      ['Asahi', 'Cerveza japonesa.', 16], ['Sake (shot)', '', 7], ['Sake (jarra)', '', 24]
    ]}
  ];

  var ARTE = { entradas: 'gyoza', calientes: 'ebi', pokes: 'poke', makis: 'maki', casa: 'maki', paquetes: 'maki', especiales: 'ebi', frescos: 'nigiri', bebidas: 'farol' };
  document.documentElement.classList.add('js');
  var quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var sol = function (n) { return 'S/ ' + n.toFixed(2); };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  function wa(txt) { return 'https://wa.me/' + WSP + '?text=' + encodeURIComponent(txt); }

  // Tema de temporada: Navidad del 1 al 26 dic, Año Nuevo del 27 dic al 6 ene; ?tema=normal|navidad|anionuevo para forzar
  var q = new URLSearchParams(location.search).get('tema');
  var hoy = new Date(), m = hoy.getMonth(), d = hoy.getDate();
  var tema = (q === 'navidad' || q === 'anionuevo' || q === 'normal') ? q :
    (m === 11 && d <= 26) ? 'navidad' : ((m === 11 && d >= 27) || (m === 0 && d <= 6)) ? 'anionuevo' : 'normal';
  document.documentElement.setAttribute('data-tema', tema);
  Array.prototype.forEach.call(document.querySelectorAll('.tsw button'), function (b) {
    var on = b.getAttribute('data-t') === tema;
    b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
    b.addEventListener('click', function () { location.href = location.pathname + '?tema=' + b.getAttribute('data-t') + location.hash; });
  });
  if (tema === 'navidad') { var dn = document.querySelector('.daruma'); if (dn) dn.src = 'img/daruma-navidad.webp'; }

  // Enlaces de WhatsApp
  $$('[data-wsp]').forEach(function (a) {
    a.href = wa(a.getAttribute('data-wsp'));
    a.target = '_blank'; a.rel = 'noopener';
  });

  // Carta
  var tabs = $('[data-tabs]'), cont = $('[data-platos]');
  function pintar(id) {
    var cat = CARTA.filter(function (c) { return c.id === id; })[0];
    var arte = $('[data-carta-arte]'), nuevo = 'img/p-' + (ARTE[id] || 'maki') + '.webp';
    if (arte && arte.getAttribute('src') !== nuevo) {
      arte.classList.add('cambia');
      setTimeout(function () { arte.src = nuevo; arte.classList.remove('cambia'); }, 200);
    }
    $$('button', tabs).forEach(function (b) { b.setAttribute('aria-selected', b.dataset.id === id ? 'true' : 'false'); });
    cont.innerHTML = cat.platos.map(function (p, i) {
      var precio = p[2];
      var botones;
      if (cat.tamanos) {
        botones = '<div class="tam"><button type="button" class="btn btn-mini" data-add="' + id + ':' + i + ':6">6 cortes, S/ 19</button>' +
          '<button type="button" class="btn btn-mini" data-add="' + id + ':' + i + ':10">10 cortes, S/ 32</button></div>';
      } else {
        botones = '<button type="button" class="btn btn-mini" data-add="' + id + ':' + i + '" aria-label="Agregar ' + esc(p[0]) + '">Agregar</button>';
      }
      return '<article class="plato' + (cat.tamanos ? ' tamanos' : '') + '">' +
        '<div class="plato-txt"><p class="plato-nombre">' + esc(p[0]) + '</p>' + (p[1] ? '<p>' + esc(p[1]) + '</p>' : '') + '</div>' +
        '<div class="plato-pie">' + (cat.tamanos ? '' : '<span class="precio">' + (precio == null ? 'Precio a confirmar' : sol(precio)) + '</span>') + botones + '</div>' +
        '</article>';
    }).join('');
  }
  tabs.innerHTML = CARTA.map(function (c) {
    return '<button type="button" role="tab" data-id="' + c.id + '">' + esc(c.nombre) + '</button>';
  }).join('');
  tabs.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) pintar(b.dataset.id); });
  pintar('entradas');

  // Carrito
  var pedido = [];
  try { pedido = JSON.parse(sessionStorage.getItem('nawara-pedido') || '[]'); } catch (e) { pedido = []; }
  function guardar() { try { sessionStorage.setItem('nawara-pedido', JSON.stringify(pedido)); } catch (e) {} }
  function total() { return pedido.reduce(function (s, x) { return s + (x.precio || 0) * x.cant; }, 0); }
  function aConfirmar() { return pedido.some(function (x) { return x.precio == null; }); }
  function refrescar() {
    var n = pedido.reduce(function (s, x) { return s + x.cant; }, 0);
    $$('[data-cuenta]').forEach(function (c) { c.textContent = n; });
    $('[data-total]').textContent = sol(total()) + (aConfirmar() ? ' + a confirmar' : '');
    var lista = $('[data-lista]');
    lista.innerHTML = pedido.length ? pedido.map(function (x, i) {
      return '<div class="linea"><div><strong>' + esc(x.nombre) + '</strong><span>' + (x.precio == null ? 'Precio a confirmar' : sol(x.precio)) + '</span></div>' +
        '<div class="cant"><button type="button" data-menos="' + i + '" aria-label="Quitar uno">−</button><span>' + x.cant + '</span><button type="button" data-mas="' + i + '" aria-label="Agregar uno">+</button></div></div>';
    }).join('') : '<p class="vacio">Aún no agregas nada. Elige en la carta.</p>';
    guardar();
  }
  cont.addEventListener('click', function (e) {
    var b = e.target.closest('[data-add]'); if (!b) return;
    var k = b.dataset.add.split(':'), cat = CARTA.filter(function (c) { return c.id === k[0]; })[0], p = cat.platos[+k[1]];
    var nombre = p[0], precio = p[2];
    if (k[2]) { nombre += ' (' + k[2] + ' cortes)'; precio = k[2] === '6' ? 19 : 32; }
    var ya = pedido.filter(function (x) { return x.nombre === nombre; })[0];
    if (ya) ya.cant++; else pedido.push({ nombre: nombre, precio: precio, cant: 1 });
    refrescar();
    var txt = b.textContent; b.textContent = 'Agregado'; b.classList.add('ok');
    setTimeout(function () { b.textContent = txt; b.classList.remove('ok'); }, 900);
  });
  $('[data-lista]').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var i = +(b.dataset.mas || b.dataset.menos);
    if (b.dataset.mas != null) pedido[i].cant++; else if (--pedido[i].cant <= 0) pedido.splice(i, 1);
    refrescar();
  });
  var car = $('[data-carrito]'), velo = $('[data-velo]');
  function abrir() { car.hidden = false; velo.hidden = false; requestAnimationFrame(function () { car.classList.add('abierto'); }); $('[data-cerrar-carrito]').focus(); }
  function cerrar() { car.classList.remove('abierto'); velo.hidden = true; setTimeout(function () { car.hidden = true; }, 220); }
  $$('[data-abrir-carrito]').forEach(function (b) { b.addEventListener('click', abrir); });
  $('[data-cerrar-carrito]').addEventListener('click', cerrar);
  velo.addEventListener('click', cerrar);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !car.hidden) cerrar(); });
  var envio = $('[data-envio]');
  envio.addEventListener('change', function () {
    var del = envio.modo.value === 'Delivery';
    $('[data-dir]').hidden = !del; envio.direccion.required = del;
  });
  envio.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!pedido.length) { $('[data-lista]').querySelector('.vacio').textContent = 'Agrega al menos un plato para enviar tu pedido.'; return; }
    var t = 'Hola Nawara, quiero hacer este pedido:\n\n' + pedido.map(function (x) {
      return '• ' + x.cant + ' x ' + x.nombre + (x.precio == null ? ' (precio a confirmar)' : ' — ' + sol(x.precio * x.cant));
    }).join('\n') + '\n\nTotal: ' + sol(total()) + (aConfirmar() ? ' + lo que falte confirmar' : '') +
      '\nModo: ' + envio.modo.value + (envio.modo.value === 'Delivery' ? '\nDirección: ' + envio.direccion.value : '') +
      '\nNombre: ' + envio.nombre.value;
    window.open(wa(t), '_blank', 'noopener');
  });
  refrescar();

  // Reservas
  var res = $('[data-reserva]');
  var f = new Date(); f.setDate(f.getDate() + 1);
  res.fecha.min = new Date().toISOString().slice(0, 10);
  res.fecha.value = f.toISOString().slice(0, 10);
  $$('[data-motivo]').forEach(function (a) { a.addEventListener('click', function () { res.motivo.value = a.dataset.motivo; }); });
  res.addEventListener('submit', function (e) {
    e.preventDefault();
    var t = 'Hola Nawara, quiero reservar una mesa:\n\nNombre: ' + res.nombre.value + '\nPersonas: ' + res.personas.value +
      '\nFecha: ' + res.fecha.value.split('-').reverse().join('/') + '\nHora: ' + res.hora.value + '\nMotivo: ' + res.motivo.value;
    window.open(wa(t), '_blank', 'noopener');
  });
  // Faja kaiten de la barra libre
  var faja = $('[data-faja]');
  if (faja) {
    var piezas = ['maki', 'nigiri', 'ebi', 'gyoza', 'maki', 'nigiri', 'poke', 'maki'];
    var html = piezas.map(function (p) { return '<div class="plato-k"><img src="img/p-' + p + '.webp" alt=""></div>'; }).join('');
    faja.innerHTML = html + html;
  }

  // Pétalos de sakura que caen en la portada
  var pet = $('[data-petalos]');
  if (pet && !quieto) {
    var COLORES = ['var(--ocre)', 'var(--coral)', 'var(--marfil)', 'var(--rojo)'];
    for (var i = 0; i < (tema === 'normal' ? 14 : 22); i++) {
      var im;
      if (tema === 'anionuevo' && i % 2) {
        im = document.createElement('i'); im.className = 'confeti';
        im.style.background = COLORES[i % 4];
      } else {
        im = document.createElement('img'); im.alt = ''; im.className = 'petalo';
        im.src = (tema === 'navidad' && i % 3) ? 'img/t-copo.webp' : 'img/p-sakura.webp';
      }
      im.style.left = (Math.random() * 110) + '%';
      im.style.width = (im.className === 'confeti' ? 6 + Math.random() * 6 : 14 + Math.random() * 20) + 'px';
      im.style.animationDuration = (9 + Math.random() * 9) + 's';
      im.style.animationDelay = (-Math.random() * 18) + 's';
      im.style.opacity = (.6 + Math.random() * .4).toFixed(2);
      pet.appendChild(im);
    }
  }

  // Parallax de la escena con el mouse o al hacer scroll
  var hero = $('[data-hero]'), capas = $$('[data-prof]');
  var mx = 0, my = 0, tx = 0, ty = 0, sy = 0, corriendo = false;
  function mover() {
    tx += (mx - tx) * .08; ty += (my - ty) * .08;
    capas.forEach(function (c) {
      var k = +c.dataset.prof;
      c.style.translate = (tx * k).toFixed(1) + 'px ' + (ty * k + sy * k * .02).toFixed(1) + 'px';
    });
    if (Math.abs(mx - tx) > .001 || Math.abs(my - ty) > .001) requestAnimationFrame(mover); else corriendo = false;
  }
  function pedir() { if (!corriendo) { corriendo = true; requestAnimationFrame(mover); } }
  if (hero && !quieto) {
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      mx = ((e.clientX - r.left) / r.width - .5) * -1; my = ((e.clientY - r.top) / r.height - .5) * -1; pedir();
    });
    hero.addEventListener('pointerleave', function () { mx = 0; my = 0; pedir(); });
    window.addEventListener('scroll', function () { if (scrollY < 900) { sy = scrollY; pedir(); } }, { passive: true });
  }

  // El daruma se enoja si lo tocas
  var dar = $('.daruma');
  if (dar && !quieto) {
    dar.parentElement.style.pointerEvents = 'auto';
    dar.addEventListener('click', function () {
      dar.classList.remove('enojo'); void dar.offsetWidth; dar.classList.add('enojo');
      setTimeout(function () { dar.classList.remove('enojo'); }, 650);
    });
  }

  // Aparición al hacer scroll
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('visto'); io.unobserve(x.target); } });
    }, { threshold: .15 });
    $$('.revela').forEach(function (el) { io.observe(el); });
  } else {
    $$('.revela').forEach(function (el) { el.classList.add('visto'); });
  }
})();
