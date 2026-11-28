/* =========================================================
   DAYZERO — extras.js
   Mascote (gatinho tuxedo na xícara), ícones pixel art,
   brilho que segue o mouse, faíscas e rastro de pixels.
   Não mexe na lógica do seu app: só adiciona detalhes.
   ========================================================= */
(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  /* ---------- 1. ÍCONES PIXEL ART (cada letra = uma cor) ---------- */
  const SPRITES = {
    heart: {
      pal: { X: '#f43f5e', h: '#fda4af' },
      map: [
        '.XX..XX.',
        'XhXXXXXX',
        'XXXXXXXX',
        'XXXXXXXX',
        '.XXXXXX.',
        '..XXXX..',
        '...XX...'
      ]
    },
    coin: {
      pal: { X: '#b45309', y: '#fbbf24', o: '#f59e0b', h: '#fef3c7' },
      map: [
        '..XXXX..',
        '.XhyyyX.',
        'XhyyyoyX',
        'XyyyyoyX',
        'XyyyyoyX',
        'XyyyyyyX',
        '.XyyyyX.',
        '..XXXX..'
      ]
    },
    gem: {
      pal: { X: '#312e81', l: '#a5b4fc', b: '#6366f1', d: '#4338ca' },
      map: [
        '..XXXX..',
        '.XllbbX.',
        'XlbbbbdX',
        'XbbbbddX',
        '.XbbddX.',
        '..XbdX..',
        '...XX...'
      ]
    },
    star: {
      pal: { X: '#92400e', y: '#fbbf24', h: '#fef3c7' },
      map: [
        '...XX...',
        '..XhyX..',
        'XXXyyyXX',
        'XyyyyyyX',
        '.XyyyyX.',
        '.XyyyyX.',
        'XyyXXyyX',
        'XXX..XXX'
      ]
    },
    sword: {
      pal: { X: '#475569', s: '#e2e8f0', g: '#fbbf24', b: '#7c3aed' },
      map: [
        '......XX',
        '.....XsX',
        '....XsX.',
        '...XsX..',
        'g.XsX...',
        '.ggX....',
        '.bg.....',
        'b.......'
      ]
    },
    flame: {
      pal: { X: '#b91c1c', o: '#f97316', y: '#fde047' },
      map: [
        '...X....',
        '..XoX...',
        '..XooX..',
        '.XooyoX.',
        '.XoyyoX.',
        'XooyyooX',
        'XooyyooX',
        '.XXXXXX.'
      ]
    },
    trophy: {
      pal: { X: '#92400e', y: '#fbbf24', h: '#fef3c7' },
      map: [
        'XXXXXXXX',
        'XyhyyyyX',
        '.XyyyyX.',
        '..XyyX..',
        '...XX...',
        '...yy...',
        '..yyyy..',
        '.XXXXXX.'
      ]
    },
    book: {
      pal: { X: '#1e3a8a', b: '#3b82f6', l: '#93c5fd', w: '#f5f3ff' },
      map: [
        'XXXXXXX.',
        'XbbbbbXX',
        'XblllbXw',
        'XbbbbbXw',
        'XblllbXw',
        'XbbbbbXw',
        'XXXXXXXw'
      ]
    }
  };

  function sprite(name) {
    const s = SPRITES[name];
    if (!s) return '';
    const h = s.map.length, w = s.map[0].length;
    let out = '';
    s.map.forEach((row, y) => {
      let x = 0;
      while (x < w) {
        const c = row[x];
        if (c === '.') { x++; continue; }
        let n = 1;
        while (x + n < w && row[x + n] === c) n++;
        out += `<rect x="${x}" y="${y}" width="${n}" height="1" fill="${s.pal[c]}"/>`;
        x += n;
      }
    });
    return `<svg class="px" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" aria-hidden="true">${out}</svg>`;
  }

  /* ---------- 2. O GATINHO TUXEDO (desenhado pixel a pixel) ---------- */
  function catSVG(viewBox) {
    const R = (x, y, w, h, f, cls) =>
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${cls ? ` class="${cls}"` : ''}/>`;
    const K = '#15131f', k = '#2b2745';              // pelo preto
    const W = '#f5f3ff', W2 = '#d6d0f0';             // pelo branco
    const G = '#4ade80', Gd = '#16a34a';             // olhos verdes
    const PK = '#f472b6', PN = '#f9a8d4';            // rosa
    const CUP = '#a78bfa', CUPL = '#c4b5fd', CUPD = '#7c5cd6';

    const eye = (x) =>
      `<g class="eye">` +
        R(x, 10, 4, 4, G, 'iris') + R(x, 10, 4, 1, Gd) +
        `<g class="pupil">` + R(x + 1, 10, 2, 3, '#052e16') + R(x + 1, 10, 1, 1, '#ffffff') + `</g>` +
        `<g class="lid">` + R(x, 10, 4, 4, K) + R(x, 12, 4, 1, G) + `</g>` +
        `<g class="arch">` + R(x, 10, 4, 4, K) + R(x, 12, 1, 1, G) + R(x + 1, 11, 2, 1, G) + R(x + 3, 12, 1, 1, G) + `</g>` +
      `</g>`;

    let s = '';
    // rabo (atrás de tudo)
    s += `<g class="m-tail">` + R(30, 21, 2, 2, K) + R(31, 19, 2, 2, K) + R(32, 17, 2, 2, K) +
         R(33, 15, 2, 2, K) + R(33, 13, 2, 2, W) + `</g>`;
    // corpo + babador branco
    s += R(11, 17, 18, 6, K);
    s += R(17, 18, 6, 1, W) + R(16, 19, 8, 3, W);

    // cabeça
    s += `<g class="m-head">`;
    s += `<g class="earL">` + R(11, 3, 1, 1, K) + R(11, 4, 2, 1, K) + R(11, 5, 3, 1, K) + R(11, 6, 4, 1, K) + R(11, 7, 5, 1, K) +
         R(12, 5, 1, 2, PK) + R(13, 6, 1, 1, PK) + `</g>`;
    s += `<g class="earR">` + R(28, 3, 1, 1, K) + R(27, 4, 2, 1, K) + R(26, 5, 3, 1, K) + R(25, 6, 4, 1, K) + R(24, 7, 5, 1, K) +
         R(27, 5, 1, 2, PK) + R(26, 6, 1, 1, PK) + `</g>`;
    s += R(11, 8, 18, 8, K) + R(12, 16, 16, 1, K) + R(13, 17, 14, 1, K);
    s += R(14, 9, 3, 1, k) + R(23, 9, 3, 1, k);
    // focinho branco + listra no meio da testa
    s += R(19, 9, 2, 3, W) + R(17, 12, 6, 1, W) + R(16, 13, 8, 3, W) + R(17, 16, 6, 1, W) + R(18, 17, 4, 1, W);
    s += R(19, 13, 2, 1, PN);                                  // nariz
    s += R(19, 14, 2, 1, K) + R(18, 15, 1, 1, K) + R(21, 15, 1, 1, K); // boquinha
    s += R(12, 14, 2, 1, PK, 'blush') + R(26, 14, 2, 1, PK, 'blush');
    s += eye(12) + eye(24);
    s += R(8, 12, 3, 1, CUPL, 'whisk') + R(8, 14, 3, 1, CUPL, 'whisk') +
         R(29, 12, 3, 1, CUPL, 'whisk') + R(29, 14, 3, 1, CUPL, 'whisk');
    s += `</g>`;

    // xícara
    s += R(8, 22, 24, 1, CUPL);
    const rows = [[8, 31], [9, 30], [9, 30], [10, 29], [10, 29], [11, 28], [11, 28], [12, 27]];
    rows.forEach(([a, b], i) => {
      const y = 23 + i;
      s += R(a, y, b - a + 1, 1, CUP) + R(b - 2, y, 3, 1, CUPD);
      if (i > 0) s += R(a + 1, y, 1, 1, CUPL);
    });
    // coraçãozinho na xícara
    s += R(15, 24, 1, 1, PK) + R(17, 24, 1, 1, PK) + R(14, 25, 5, 1, PK) + R(15, 26, 3, 1, PK) + R(16, 27, 1, 1, PK);
    // alça
    s += R(31, 24, 5, 1, CUP) + R(35, 25, 1, 3, CUP) + R(29, 28, 7, 1, CUPD);
    // pires
    s += R(6, 31, 28, 1, '#f0abfc') + R(7, 32, 26, 1, '#c26bd6') + R(9, 33, 22, 1, '#7e3a9e');
    // patinhas na borda
    s += R(12, 21, 3, 2, W) + R(25, 21, 3, 2, W) + R(13, 22, 1, 1, W2) + R(26, 22, 1, 1, W2);
    // saquinho de chá
    s += `<g class="m-tag">` + R(24, 22, 1, 2, '#fde68a') + R(23, 24, 3, 3, '#fde68a') + R(24, 25, 1, 1, '#b45309') + `</g>`;

    return `<svg class="cat" viewBox="${viewBox || '0 0 40 36'}" shape-rendering="crispEdges" aria-hidden="true">${s}</svg>`;
  }

  /* ---------- 3. MASCOTE: montagem e comportamento ---------- */
  const MSG = {
    welcome:   ['Oi! Eu cuido do seu DAYZERO.', 'Miau! Você voltou!'],
    central:   ['Qual é a missão de hoje?', 'Um passo por dia, um nível por mês.', 'Bora jogar a vida!'],
    perfil:    ['Olha só o seu progresso!', 'Cada habilidade conta.'],
    campanhas: ['Grandes jornadas começam com uma missão.', 'Qual será a próxima campanha?'],
    loja:      ['Mereceu! Escolhe uma recompensa.', 'Descansar também é progresso.'],
    historico: ['Tudo o que você já conquistou está aqui.', 'Olha quanta coisa você fez!'],
    hover:     ['mrrrp~', 'prrr...', 'miau?'],
    click:     ['Purrrr~', 'Miau!', 'Mais carinho, por favor, humano...', 'Eu acredito em você!'],
    cheer:     ['Missão concluída! Mandou bem!', 'XP na conta! Continua assim!', 'Aeeee! Mais uma!'],
    redeem:    ['Aproveita sem culpa!', 'Recompensa merecida!'],
    advance:   ['A campanha avançou!', 'Quase lá!'],
    sleep:     ['zzz...'],
    wake:      ['Oi! Voltou!', 'Miau! Estava só cochilando.']
  };

  let mascot, mascotCat, bubble, bubbleTimer, idleTimer, sleeping = false, happyTimer;

  function say(text, ms) {
    if (!bubble) return;
    bubble.textContent = 'Oreo:'+ text;
    bubble.classList.add('show');
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => bubble.classList.remove('show'), ms || 3200);
  }

  function spawnHearts(n) {
    if (!mascot) return;
    const r = mascot.getBoundingClientRect();
    for (let i = 0; i < n; i++) {
      const h = document.createElement('div');
      h.className = 'm-heart';
      h.innerHTML = sprite('heart');
      h.style.left = (r.left + r.width * (0.3 + Math.random() * 0.4)) + 'px';
      h.style.top = (r.top + r.height * 0.1) + 'px';
      h.style.setProperty('--dx', (Math.random() * 40 - 20) + 'px');
      h.style.animationDelay = (i * 0.12) + 's';
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 1600);
    }
  }

  function setHappy(on, ms) {
    clearTimeout(happyTimer);
    mascotCat.classList.toggle('happy', on);
    if (on && ms) happyTimer = setTimeout(() => mascotCat.classList.remove('happy'), ms);
  }

  function cheer(text) {
    wake(true);
    setHappy(true, 1600);
    spawnHearts(4);
    mascot.classList.remove('bounce'); void mascot.offsetWidth; mascot.classList.add('bounce');
    say(text || pick(MSG.cheer), 3000);
  }

  function sleep() {
    sleeping = true;
    mascot.classList.add('sleeping');
    mascotCat.classList.add('closed');
    say(pick(MSG.sleep), 2500);
  }
  function wake(silent) {
    if (!sleeping) return;
    sleeping = false;
    mascot.classList.remove('sleeping');
    mascotCat.classList.remove('closed');
    if (!silent) say(pick(MSG.wake), 2500);
  }
  function resetIdle() {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(sleep, 45000);
  }

  function buildMascot() {
    mascot = document.createElement('div');
    mascot.className = 'mascot';
    mascot.title = 'Faz carinho!';
    mascot.innerHTML =
      '<div class="mascot-bubble" id="m-bubble"></div>' +
      '<div class="mascot-zzz">z<span>Z</span></div>' +
      catSVG();
    document.body.appendChild(mascot);
    bubble = $('#m-bubble');
    mascotCat = $('svg.cat', mascot);

    mascot.addEventListener('mouseenter', () => { if (!sleeping) { setHappy(true); say(pick(MSG.hover), 2000); } });
    mascot.addEventListener('mouseleave', () => setHappy(false));
    mascot.addEventListener('click', () => {
      wake(true);
      setHappy(true, 1200);
      spawnHearts(3);
      mascot.classList.remove('bounce'); void mascot.offsetWidth; mascot.classList.add('bounce');
      say(pick(MSG.click), 2600);
    });

    // piscadinha
    if (!reduceMotion) {
      (function blinkLoop() {
        setTimeout(() => {
          if (!sleeping) {
            mascotCat.classList.add('closed');
            setTimeout(() => { if (!sleeping) mascotCat.classList.remove('closed'); }, 130);
          }
          blinkLoop();
        }, 2500 + Math.random() * 3500);
      })();
    }

    setTimeout(() => say(pick(MSG.welcome), 3500), 900);
    resetIdle();
  }

  /* Os olhos de todos os gatinhos seguem o mouse */
  function lookAt(mx, my) {
    $$('svg.cat .eye').forEach((eye) => {
      const iris = $('.iris', eye);
      const pupil = $('.pupil', eye);
      if (!iris || !pupil) return;
      const r = iris.getBoundingClientRect();
      const dx = mx - (r.left + r.width / 2);
      const dy = my - (r.top + r.height / 2);
      const px = dx > 40 ? 1 : dx < -40 ? -1 : 0;
      const py = dy > 25 ? 1 : 0;
      pupil.setAttribute('transform', `translate(${px} ${py})`);
    });
  }

  /* ---------- 4. DETALHES PIXEL NAS PÁGINAS ---------- */
  function decorate() {
    // ícones nos botões de navegação
    const navIcons = { central: 'star', perfil: 'heart', campanhas: 'sword', loja: 'coin', historico: 'book' };
    $$('.nav-btn').forEach((b) => {
      const ic = navIcons[b.dataset.target];
      if (ic && !b.querySelector('.px')) b.insertAdjacentHTML('afterbegin', sprite(ic));
    });

    // ícones nos títulos de seção
    const h2Icons = [
      [/miss/i, 'star'], [/campanha/i, 'sword'], [/habilidade|matriz/i, 'gem'],
      [/conquista|vitrine/i, 'trophy'], [/consist/i, 'flame'], [/recompensa|loja/i, 'coin']
    ];
    $$('h2').forEach((h) => {
      if (h.querySelector('.px')) return;
      const hit = h2Icons.find(([re]) => re.test(h.textContent));
      if (hit) h.insertAdjacentHTML('afterbegin', sprite(hit[1]));
    });

    // ícones nas estatísticas do perfil
    $$('.stat-item').forEach((it) => {
      const span = it.firstElementChild;
      if (!span || span.querySelector('.px')) return;
      const t = span.textContent;
      const ic = /sequ/i.test(t) ? 'flame' : /miss/i.test(t) ? 'star' : null;
      if (ic) span.insertAdjacentHTML('afterbegin', sprite(ic));
    });

    // moedinha pixel nos créditos
    const coinSpan = $('.credits-pill span');
    if (coinSpan) coinSpan.innerHTML = sprite('coin');

    // o avatar do perfil vira o rostinho do gatinho
    const avatar = $('.avatar-placeholder');
    if (avatar) { avatar.textContent = ''; avatar.classList.add('avatar-cat'); avatar.innerHTML = catSVG('9 2 22 17'); }

    // barrinha de status no canto
    const bar = document.createElement('div');
    bar.className = 'statusbar';
    bar.innerHTML = '<b>SYS.ONLINE</b> // DAYZERO v0.1 // PRESS START<i>_</i>';
    document.body.appendChild(bar);
  }

  /* faíscas de fundo */
  function sparkles() {
    if (reduceMotion) return;
    const wrap = document.createElement('div');
    wrap.className = 'sparks';
    const colors = ['#67e8f9', '#f0abfc', '#fde68a', '#c4b5fd'];
    for (let i = 0; i < 22; i++) {
      const s = document.createElement('span');
      const size = Math.random() < 0.7 ? 2 : 4;
      s.style.cssText =
        `left:${Math.random() * 100}%;top:${Math.random() * 100}%;width:${size}px;height:${size}px;` +
        `background:${pick(colors)};animation-duration:${4 + Math.random() * 6}s;animation-delay:${-Math.random() * 8}s;`;
      wrap.appendChild(s);
    }
    document.body.appendChild(wrap);
  }

  /* rastro de pixels do mouse */
  let lastTrail = 0;
  function trail(e) {
    if (reduceMotion) return;
    const now = performance.now();
    if (now - lastTrail < 55) return;
    lastTrail = now;
    const t = document.createElement('div');
    t.className = 'trail';
    t.style.left = (e.clientX + (Math.random() * 8 - 4)) + 'px';
    t.style.top = (e.clientY + (Math.random() * 8 - 4)) + 'px';
    t.style.background = pick(['#67e8f9', '#f0abfc', '#c4b5fd']);
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 600);
  }

  /* ---------- 5. EVENTOS GLOBAIS ---------- */
  document.addEventListener('mousemove', (e) => {
    lookAt(e.clientX, e.clientY);
    trail(e);
    if (mascot) { wake(false); resetIdle(); }
    // brilho que segue o mouse nos cards
    const card = e.target.closest && e.target.closest('.card');
    if (card) {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }
  });

  document.addEventListener('keydown', () => { if (mascot) { wake(false); resetIdle(); } });

  document.addEventListener('click', (e) => {
    if (!mascot) return;
    const nav = e.target.closest('.nav-btn');
    if (nav) { const m = MSG[nav.dataset.target]; if (m) say(pick(m), 3500); return; }
    if (e.target.closest('.redeem-btn') && !e.target.closest('.redeem-btn.locked')) { setHappy(true, 1400); spawnHearts(3); say(pick(MSG.redeem), 3000); return; }
    if (e.target.closest('.advance-btn')) { setHappy(true, 1200); say(pick(MSG.advance), 2600); }
  });

  // concluir uma missão (checkbox marcado) faz o gatinho comemorar
  document.addEventListener('change', (e) => {
    if (mascot && e.target.matches && e.target.matches('.quest-label input[type="checkbox"]') && e.target.checked) cheer();
  });

  /* ---------- 6. INICIAR ---------- */
  function init() {
    try {
      decorate();
      sparkles();
      buildMascot();
      // API para você chamar do seu próprio código, se quiser:
      // window.DAYZERO_MASCOT.cheer('Subiu de nível!');
      window.DAYZERO_MASCOT = { say, cheer };
    } catch (err) {
      console.error('DAYZERO extras:', err);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();/* =========================================================
   DAYZERO — extras.js
   Mascote (gatinho tuxedo na xícara), ícones pixel art,
   brilho que segue o mouse, faíscas e rastro de pixels.
   Não mexe na lógica do seu app: só adiciona detalhes.
   ========================================================= */
(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  /* ---------- 1. ÍCONES PIXEL ART (cada letra = uma cor) ---------- */
  const SPRITES = {
    heart: {
      pal: { X: '#f43f5e', h: '#fda4af' },
      map: [
        '.XX..XX.',
        'XhXXXXXX',
        'XXXXXXXX',
        'XXXXXXXX',
        '.XXXXXX.',
        '..XXXX..',
        '...XX...'
      ]
    },
    coin: {
      pal: { X: '#b45309', y: '#fbbf24', o: '#f59e0b', h: '#fef3c7' },
      map: [
        '..XXXX..',
        '.XhyyyX.',
        'XhyyyoyX',
        'XyyyyoyX',
        'XyyyyoyX',
        'XyyyyyyX',
        '.XyyyyX.',
        '..XXXX..'
      ]
    },
    gem: {
      pal: { X: '#312e81', l: '#a5b4fc', b: '#6366f1', d: '#4338ca' },
      map: [
        '..XXXX..',
        '.XllbbX.',
        'XlbbbbdX',
        'XbbbbddX',
        '.XbbddX.',
        '..XbdX..',
        '...XX...'
      ]
    },
    star: {
      pal: { X: '#92400e', y: '#fbbf24', h: '#fef3c7' },
      map: [
        '...XX...',
        '..XhyX..',
        'XXXyyyXX',
        'XyyyyyyX',
        '.XyyyyX.',
        '.XyyyyX.',
        'XyyXXyyX',
        'XXX..XXX'
      ]
    },
    sword: {
      pal: { X: '#475569', s: '#e2e8f0', g: '#fbbf24', b: '#7c3aed' },
      map: [
        '......XX',
        '.....XsX',
        '....XsX.',
        '...XsX..',
        'g.XsX...',
        '.ggX....',
        '.bg.....',
        'b.......'
      ]
    },
    flame: {
      pal: { X: '#b91c1c', o: '#f97316', y: '#fde047' },
      map: [
        '...X....',
        '..XoX...',
        '..XooX..',
        '.XooyoX.',
        '.XoyyoX.',
        'XooyyooX',
        'XooyyooX',
        '.XXXXXX.'
      ]
    },
    trophy: {
      pal: { X: '#92400e', y: '#fbbf24', h: '#fef3c7' },
      map: [
        'XXXXXXXX',
        'XyhyyyyX',
        '.XyyyyX.',
        '..XyyX..',
        '...XX...',
        '...yy...',
        '..yyyy..',
        '.XXXXXX.'
      ]
    },
    book: {
      pal: { X: '#1e3a8a', b: '#3b82f6', l: '#93c5fd', w: '#f5f3ff' },
      map: [
        'XXXXXXX.',
        'XbbbbbXX',
        'XblllbXw',
        'XbbbbbXw',
        'XblllbXw',
        'XbbbbbXw',
        'XXXXXXXw'
      ]
    }
  };

  function sprite(name) {
    const s = SPRITES[name];
    if (!s) return '';
    const h = s.map.length, w = s.map[0].length;
    let out = '';
    s.map.forEach((row, y) => {
      let x = 0;
      while (x < w) {
        const c = row[x];
        if (c === '.') { x++; continue; }
        let n = 1;
        while (x + n < w && row[x + n] === c) n++;
        out += `<rect x="${x}" y="${y}" width="${n}" height="1" fill="${s.pal[c]}"/>`;
        x += n;
      }
    });
    return `<svg class="px" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" aria-hidden="true">${out}</svg>`;
  }

  /* ---------- 2. O GATINHO TUXEDO (desenhado pixel a pixel) ---------- */
  function catSVG(viewBox) {
    const R = (x, y, w, h, f, cls) =>
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${cls ? ` class="${cls}"` : ''}/>`;
    const K = '#15131f', k = '#2b2745';              // pelo preto
    const W = '#f5f3ff', W2 = '#d6d0f0';             // pelo branco
    const G = '#4ade80', Gd = '#16a34a';             // olhos verdes
    const PK = '#f472b6', PN = '#f9a8d4';            // rosa
    const CUP = '#a78bfa', CUPL = '#c4b5fd', CUPD = '#7c5cd6';

    const eye = (x) =>
      `<g class="eye">` +
        R(x, 10, 4, 4, G, 'iris') + R(x, 10, 4, 1, Gd) +
        `<g class="pupil">` + R(x + 1, 10, 2, 3, '#052e16') + R(x + 1, 10, 1, 1, '#ffffff') + `</g>` +
        `<g class="lid">` + R(x, 10, 4, 4, K) + R(x, 12, 4, 1, G) + `</g>` +
        `<g class="arch">` + R(x, 10, 4, 4, K) + R(x, 12, 1, 1, G) + R(x + 1, 11, 2, 1, G) + R(x + 3, 12, 1, 1, G) + `</g>` +
      `</g>`;

    let s = '';
    // rabo (atrás de tudo)
    s += `<g class="m-tail">` + R(30, 21, 2, 2, K) + R(31, 19, 2, 2, K) + R(32, 17, 2, 2, K) +
         R(33, 15, 2, 2, K) + R(33, 13, 2, 2, W) + `</g>`;
    // corpo + babador branco
    s += R(11, 17, 18, 6, K);
    s += R(17, 18, 6, 1, W) + R(16, 19, 8, 3, W);

    // cabeça
    s += `<g class="m-head">`;
    s += `<g class="earL">` + R(11, 3, 1, 1, K) + R(11, 4, 2, 1, K) + R(11, 5, 3, 1, K) + R(11, 6, 4, 1, K) + R(11, 7, 5, 1, K) +
         R(12, 5, 1, 2, PK) + R(13, 6, 1, 1, PK) + `</g>`;
    s += `<g class="earR">` + R(28, 3, 1, 1, K) + R(27, 4, 2, 1, K) + R(26, 5, 3, 1, K) + R(25, 6, 4, 1, K) + R(24, 7, 5, 1, K) +
         R(27, 5, 1, 2, PK) + R(26, 6, 1, 1, PK) + `</g>`;
    s += R(11, 8, 18, 8, K) + R(12, 16, 16, 1, K) + R(13, 17, 14, 1, K);
    s += R(14, 9, 3, 1, k) + R(23, 9, 3, 1, k);
    // focinho branco + listra no meio da testa
    s += R(19, 9, 2, 3, W) + R(17, 12, 6, 1, W) + R(16, 13, 8, 3, W) + R(17, 16, 6, 1, W) + R(18, 17, 4, 1, W);
    s += R(19, 13, 2, 1, PN);                                  // nariz
    s += R(19, 14, 2, 1, K) + R(18, 15, 1, 1, K) + R(21, 15, 1, 1, K); // boquinha
    s += R(12, 14, 2, 1, PK, 'blush') + R(26, 14, 2, 1, PK, 'blush');
    s += eye(12) + eye(24);
    s += R(8, 12, 3, 1, CUPL, 'whisk') + R(8, 14, 3, 1, CUPL, 'whisk') +
         R(29, 12, 3, 1, CUPL, 'whisk') + R(29, 14, 3, 1, CUPL, 'whisk');
    s += `</g>`;

    // xícara
    s += R(8, 22, 24, 1, CUPL);
    const rows = [[8, 31], [9, 30], [9, 30], [10, 29], [10, 29], [11, 28], [11, 28], [12, 27]];
    rows.forEach(([a, b], i) => {
      const y = 23 + i;
      s += R(a, y, b - a + 1, 1, CUP) + R(b - 2, y, 3, 1, CUPD);
      if (i > 0) s += R(a + 1, y, 1, 1, CUPL);
    });
    // coraçãozinho na xícara
    s += R(15, 24, 1, 1, PK) + R(17, 24, 1, 1, PK) + R(14, 25, 5, 1, PK) + R(15, 26, 3, 1, PK) + R(16, 27, 1, 1, PK);
    // alça
    s += R(31, 24, 5, 1, CUP) + R(35, 25, 1, 3, CUP) + R(29, 28, 7, 1, CUPD);
    // pires
    s += R(6, 31, 28, 1, '#f0abfc') + R(7, 32, 26, 1, '#c26bd6') + R(9, 33, 22, 1, '#7e3a9e');
    // patinhas na borda
    s += R(12, 21, 3, 2, W) + R(25, 21, 3, 2, W) + R(13, 22, 1, 1, W2) + R(26, 22, 1, 1, W2);
    // saquinho de chá
    s += `<g class="m-tag">` + R(24, 22, 1, 2, '#fde68a') + R(23, 24, 3, 3, '#fde68a') + R(24, 25, 1, 1, '#b45309') + `</g>`;

    return `<svg class="cat" viewBox="${viewBox || '0 0 40 36'}" shape-rendering="crispEdges" aria-hidden="true">${s}</svg>`;
  }

  /* ---------- 3. MASCOTE: montagem e comportamento ---------- */
  const MSG = {
    welcome:   ['Oi! Eu cuido do seu DAYZERO.', 'Bem-vinda de volta!'],
    central:   ['Qual é a missão de hoje?', 'Um passo por dia, um nível por mês.', 'Bora jogar a vida!'],
    perfil:    ['Olha só o seu progresso!', 'Cada habilidade conta.'],
    campanhas: ['Grandes jornadas começam com uma missão.', 'Qual será a próxima campanha?'],
    loja:      ['Mereceu! Escolhe uma recompensa.', 'Descansar também é progresso.'],
    historico: ['Tudo o que você já conquistou está aqui.', 'Olha quanta coisa você fez!'],
    hover:     ['mrrrp~', 'prrr...', 'miau?'],
    click:     ['Purrrr~', 'Miau!', 'Mais carinho, por favor...', 'Eu acredito em você!'],
    cheer:     ['Missão concluída! Mandou bem!', 'XP na conta! Continua assim!', 'Aeeee! Mais uma!'],
    redeem:    ['Aproveita sem culpa!', 'Recompensa merecida!'],
    advance:   ['A campanha avançou!', 'Quase lá!'],
    sleep:     ['zzz...'],
    wake:      ['Oi! Voltou!', 'Miau! Tava só cochilando.']
  };

  let mascot, mascotCat, bubble, bubbleTimer, idleTimer, sleeping = false, happyTimer;

  function say(text, ms) {
    if (!bubble) return;
    bubble.textContent = 'Oreo: ' + text;
    bubble.classList.add('show');
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => bubble.classList.remove('show'), ms || 3200);
  }

  function spawnHearts(n) {
    if (!mascot) return;
    const r = mascot.getBoundingClientRect();
    for (let i = 0; i < n; i++) {
      const h = document.createElement('div');
      h.className = 'm-heart';
      h.innerHTML = sprite('heart');
      h.style.left = (r.left + r.width * (0.3 + Math.random() * 0.4)) + 'px';
      h.style.top = (r.top + r.height * 0.1) + 'px';
      h.style.setProperty('--dx', (Math.random() * 40 - 20) + 'px');
      h.style.animationDelay = (i * 0.12) + 's';
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 1600);
    }
  }

  function setHappy(on, ms) {
    clearTimeout(happyTimer);
    mascotCat.classList.toggle('happy', on);
    if (on && ms) happyTimer = setTimeout(() => mascotCat.classList.remove('happy'), ms);
  }

  function cheer(text) {
    wake(true);
    setHappy(true, 1600);
    spawnHearts(4);
    mascot.classList.remove('bounce'); void mascot.offsetWidth; mascot.classList.add('bounce');
    say(text || pick(MSG.cheer), 3000);
  }

  function sleep() {
    sleeping = true;
    mascot.classList.add('sleeping');
    mascotCat.classList.add('closed');
    say(pick(MSG.sleep), 2500);
  }
  function wake(silent) {
    if (!sleeping) return;
    sleeping = false;
    mascot.classList.remove('sleeping');
    mascotCat.classList.remove('closed');
    if (!silent) say(pick(MSG.wake), 2500);
  }
  function resetIdle() {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(sleep, 5000);
  }

  function buildMascot() {
    mascot = document.createElement('div');
    mascot.className = 'mascot';
    mascot.title = 'Faz carinho!';
    mascot.innerHTML =
      '<div class="mascot-bubble" id="m-bubble"></div>' +
      '<div class="mascot-zzz">z<span>Z</span></div>' +
      catSVG();
    document.body.appendChild(mascot);
    bubble = $('#m-bubble');
    mascotCat = $('svg.cat', mascot);

    mascot.addEventListener('mouseenter', () => { if (!sleeping) { setHappy(true); say(pick(MSG.hover), 2000); } });
    mascot.addEventListener('mouseleave', () => setHappy(false));
    mascot.addEventListener('click', () => {
      wake(true);
      setHappy(true, 1200);
      spawnHearts(3);
      mascot.classList.remove('bounce'); void mascot.offsetWidth; mascot.classList.add('bounce');
      say(pick(MSG.click), 2600);
    });

    // piscadinha
    if (!reduceMotion) {
      (function blinkLoop() {
        setTimeout(() => {
          if (!sleeping) {
            mascotCat.classList.add('closed');
            setTimeout(() => { if (!sleeping) mascotCat.classList.remove('closed'); }, 130);
          }
          blinkLoop();
        }, 2500 + Math.random() * 3500);
      })();
    }

    setTimeout(() => say(pick(MSG.welcome), 3500), 900);
    resetIdle();
  }

  /* Os olhos de todos os gatinhos seguem o mouse */
  function lookAt(mx, my) {
    $$('svg.cat .eye').forEach((eye) => {
      const iris = $('.iris', eye);
      const pupil = $('.pupil', eye);
      if (!iris || !pupil) return;
      const r = iris.getBoundingClientRect();
      const dx = mx - (r.left + r.width / 2);
      const dy = my - (r.top + r.height / 2);
      const px = dx > 40 ? 1 : dx < -40 ? -1 : 0;
      const py = dy > 25 ? 1 : 0;
      pupil.setAttribute('transform', `translate(${px} ${py})`);
    });
  }

  /* ---------- 4. DETALHES PIXEL NAS PÁGINAS ---------- */
  function decorate() {
    // ícones nos botões de navegação
    const navIcons = { central: 'star', perfil: 'heart', campanhas: 'sword', loja: 'coin', historico: 'book' };
    $$('.nav-btn').forEach((b) => {
      const ic = navIcons[b.dataset.target];
      if (ic && !b.querySelector('.px')) b.insertAdjacentHTML('afterbegin', sprite(ic));
    });

    // ícones nos títulos de seção
    const h2Icons = [
      [/miss/i, 'star'], [/campanha/i, 'sword'], [/habilidade|matriz/i, 'gem'],
      [/conquista|vitrine/i, 'trophy'], [/consist/i, 'flame'], [/recompensa|loja/i, 'coin']
    ];
    $$('h2').forEach((h) => {
      if (h.querySelector('.px')) return;
      const hit = h2Icons.find(([re]) => re.test(h.textContent));
      if (hit) h.insertAdjacentHTML('afterbegin', sprite(hit[1]));
    });

    // ícones nas estatísticas do perfil
    $$('.stat-item').forEach((it) => {
      const span = it.firstElementChild;
      if (!span || span.querySelector('.px')) return;
      const t = span.textContent;
      const ic = /sequ/i.test(t) ? 'flame' : /miss/i.test(t) ? 'star' : null;
      if (ic) span.insertAdjacentHTML('afterbegin', sprite(ic));
    });

    // moedinha pixel nos créditos
    const coinSpan = $('.credits-pill span');
    if (coinSpan) coinSpan.innerHTML = sprite('coin');

    // o avatar do perfil vira o rostinho do gatinho
    const avatar = $('.avatar-placeholder');
    if (avatar) { avatar.textContent = ''; avatar.classList.add('avatar-cat'); avatar.innerHTML = catSVG('9 2 22 17'); }

    // barrinha de status no canto
    const bar = document.createElement('div');
    bar.className = 'statusbar';
    bar.innerHTML = '<b>SYS.ONLINE</b> // DAYZERO v0.1 // PRESS START<i>_</i>';
    document.body.appendChild(bar);
  }

  /* faíscas de fundo */
  function sparkles() {
    if (reduceMotion) return;
    const wrap = document.createElement('div');
    wrap.className = 'sparks';
    const colors = ['#67e8f9', '#f0abfc', '#fde68a', '#c4b5fd'];
    for (let i = 0; i < 22; i++) {
      const s = document.createElement('span');
      const size = Math.random() < 0.7 ? 2 : 4;
      s.style.cssText =
        `left:${Math.random() * 100}%;top:${Math.random() * 100}%;width:${size}px;height:${size}px;` +
        `background:${pick(colors)};animation-duration:${4 + Math.random() * 6}s;animation-delay:${-Math.random() * 8}s;`;
      wrap.appendChild(s);
    }
    document.body.appendChild(wrap);
  }

  /* rastro de pixels do mouse */
  let lastTrail = 0;
  function trail(e) {
    if (reduceMotion) return;
    const now = performance.now();
    if (now - lastTrail < 55) return;
    lastTrail = now;
    const t = document.createElement('div');
    t.className = 'trail';
    t.style.left = (e.clientX + (Math.random() * 8 - 4)) + 'px';
    t.style.top = (e.clientY + (Math.random() * 8 - 4)) + 'px';
    t.style.background = pick(['#67e8f9', '#f0abfc', '#c4b5fd']);
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 600);
  }

  /* ---------- 5. EVENTOS GLOBAIS ---------- */
  document.addEventListener('mousemove', (e) => {
    lookAt(e.clientX, e.clientY);
    trail(e);
    if (mascot) { wake(false); resetIdle(); }
    // brilho que segue o mouse nos cards
    const card = e.target.closest && e.target.closest('.card');
    if (card) {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }
  });

  document.addEventListener('keydown', () => { if (mascot) { wake(false); resetIdle(); } });

  document.addEventListener('click', (e) => {
    if (!mascot) return;
    const nav = e.target.closest('.nav-btn');
    if (nav) { const m = MSG[nav.dataset.target]; if (m) say(pick(m), 3500); return; }
    if (e.target.closest('.redeem-btn') && !e.target.closest('.redeem-btn.locked')) { setHappy(true, 1400); spawnHearts(3); say(pick(MSG.redeem), 3000); return; }
    if (e.target.closest('.advance-btn')) { setHappy(true, 1200); say(pick(MSG.advance), 2600); }
  });

  // concluir uma missão (checkbox marcado) faz o gatinho comemorar
  document.addEventListener('change', (e) => {
    if (mascot && e.target.matches && e.target.matches('.quest-label input[type="checkbox"]') && e.target.checked) cheer();
  });

  /* ---------- 6. INICIAR ---------- */
  function init() {
    try {
      decorate();
      sparkles();
      buildMascot();
      // API para você chamar do seu próprio código, se quiser:
      // window.DAYZERO_MASCOT.cheer('Subiu de nível!');
      window.DAYZERO_MASCOT = { say, cheer };
    } catch (err) {
      console.error('DAYZERO extras:', err);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();