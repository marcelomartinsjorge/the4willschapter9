/* ==========================================================================
   Capítulo IX · os momentos de jogo
   PENSAMENTO (segurar acende; soltar apaga), com o sentido INVERTIDO
     COMPASSO · seguir centenas de Tacets de noite: para ouvir de que lado vem o
               compasso é preciso pensar, e pensar acende. Quando um deles brilha
               na fila, está prestes a olhar para trás: é preciso estar apagado.
   OLHAR (tocar no que brilha)
     CAMPO    · ler os mortos com a luz do fim da tarde (olhares contados) e dizer
               o que se entendeu: duas perguntas, sem derrota.
   MOMENTO ÚNICO
     FIO      · a magia proibida, o ápice do livro. Cinco fases, uma mecânica nova
               por fase; a quinta junta as três. Derrota refaz só a fase. A cada
               derrota (até a terceira) as janelas ficam 10% maiores. A Luz no topo
               apaga região por região, só como imagem, igual para todos.
   Cada jogo recebe (root, ctx) e devolve uma Promise com o resultado.
   ========================================================================== */
(() => {
'use strict';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const BOT = () => !!window.__JOGO_BOT;
const PAUSA = () => !!window.__mgPausa;

// ------------------------------------------------------------------ segurar (dedo, mouse ou espaço) · o mesmo controle dos Caps. I e V
function pensar(root, opts = {}) {
  root.classList.add('pensar');
  root.insertAdjacentHTML('beforeend', '<div class="pz-veias" aria-hidden="true"></div>');
  const veias = root.querySelector('.pz-veias');
  let seg = false;
  const down = (e) => { if (opts.alvo && e && !opts.alvo(e)) return; if (e && e.cancelable) e.preventDefault(); if (seg) return; seg = true; root.classList.add('segura'); opts.down && opts.down(e); };
  const up = (e) => { if (!seg) return; seg = false; root.classList.remove('segura'); opts.up && opts.up(e); };
  const kd = (e) => { if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) down(); } };
  const ku = (e) => { if (e.code === 'Space') up(); };
  root.addEventListener('pointerdown', down);
  addEventListener('pointerup', up); addEventListener('pointercancel', up); addEventListener('keydown', kd); addEventListener('keyup', ku);
  return {
    get segura() { return seg; },
    brilho(v) { veias.style.setProperty('--pz', clamp(v, 0, 1).toFixed(3)); },
    fim() { up(); root.removeEventListener('pointerdown', down); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); removeEventListener('keydown', kd); removeEventListener('keyup', ku); },
  };
}
const naoEmBotao = (e) => !(e && e.target && e.target.closest && e.target.closest('button, .pt-runa, .fi-raia'));

// ------------------------------------------------------------------ a queda: tela escura, a linha do Aheryn, um botão para tentar de novo
function queda(root, c, linhas, botao, voz) {
  return new Promise((resolve) => {
    const d = document.createElement('div'); d.className = 'j5-derrota';
    d.innerHTML = linhas.map((l, k) => `<p class="${k ? 'l2' : 'l1'}">${c.esc(c.tr(l))}</p>`).join('') + `<button class="cta">${c.esc(c.tr(botao))}</button>`;
    root.appendChild(d); requestAnimationFrame(() => d.classList.add('on'));
    c.A.tone(110, 2.2, 'sawtooth', .04, 0, 2); c.A.tone(73, 2.6, 'sine', .08, .1, 2.4);
    if (voz) setTimeout(() => c.narrate(voz), 900);
    const b = d.querySelector('button');
    b.onclick = (e) => { e.stopPropagation(); b.disabled = true; d.classList.remove('on'); setTimeout(() => { d.remove(); resolve(); }, 450); };
    if (BOT()) setTimeout(() => b.click(), 120);
  });
}

// ------------------------------------------------------------------ uma imagem 16:9 que cabe na tela (e rola de lado no celular)
function palco(root, img, prop) {
  root.insertAdjacentHTML('beforeend', `<div class="ex-rolo"><div class="ex-caixa" style="--r:${prop};background-image:url('${img}')"></div></div>`);
  const rolo = root.querySelector('.ex-rolo'), caixa = root.querySelector('.ex-caixa');
  requestAnimationFrame(() => {
    rolo.scrollLeft = (rolo.scrollWidth - rolo.clientWidth) / 2;
    if (rolo.scrollWidth > rolo.clientWidth + 20) {
      const d = document.createElement('p'); d.className = 'ex-deslize'; d.textContent = '‹  ' + (document.documentElement.lang === 'en' ? 'Swipe to see it all' : 'Deslize para ver tudo') + '  ›'; root.appendChild(d);
      rolo.addEventListener('scroll', () => d.classList.add('some'), { once: true });
    }
  });
  return { rolo, caixa };
}

// ================================================================== O COMPASSO (Pensamento, ao contrário)
// Ciclo: segurar para ouvir (as batidas aparecem do lado certo; a luz sobe) → soltar quando um deles brilha
// (está prestes a olhar para trás) → na bifurcação, tocar no lado de onde vinha o som.
// Seis bifurcações. A primeira só ensina a ouvir; a segunda ensina o brilho; da terceira em diante, as duas coisas.
function compasso(root, c) {
  const { A, st, L, tr, esc } = c, cfg = L.jogos.compasso;
  const turvo = st.turvo || 0;
  const LINHA = .45;                                   // acima disso, quem olha para trás vê
  const FORKS = 6;
  let ajuda = 0;                                       // sobe a cada vez que ele é visto (até 3)
  const res = { certos: 0, errados: 0, vistos: 0, pico: 0 };
  return new Promise((resolve) => {
    root.innerHTML = `<div class="j5-bg cp-bg" style="background-image:url('assets/images/dunas-noite.jpg')"></div><div class="j5-veu"></div>
      <div class="cp-fila" aria-hidden="true">${Array.from({ length: 15 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}<b class="cp-sentinela"></b></div>
      <div class="cp-lado cp-esq" aria-hidden="true"><span></span><span></span><span></span></div>
      <div class="cp-lado cp-dir" aria-hidden="true"><span></span><span></span><span></span></div>
      <div class="cp-luz"><div class="cp-luz-f"></div><div class="cp-linha"><small>${esc(tr(cfg.linhaT))}</small></div><small class="cp-luz-l">${esc(tr(cfg.luzT))}</small></div>
      <p class="cp-voz" aria-live="polite"></p>
      <div class="cp-fork"><p>${esc(tr(cfg.bifurca))}</p><div><button class="cta ghost" data-l="esq">← ${esc(tr(cfg.esq))}</button><button class="cta ghost" data-l="dir">${esc(tr(cfg.dir))} →</button></div></div>
      <ol class="cp-prog">${Array.from({ length: FORKS }, () => '<li></li>').join('')}</ol>`;
    const $ = (s) => root.querySelector(s);
    const luzF = $('.cp-luz-f'), voz = $('.cp-voz'), fork = $('.cp-fork'), sent = $('.cp-sentinela'), prog = root.querySelectorAll('.cp-prog li');
    const ladoEl = { esq: root.querySelectorAll('.cp-esq span'), dir: root.querySelectorAll('.cp-dir span') };
    const pz = pensar(root, { alvo: naoEmBotao });
    c.gesto(root, 'segurar');
    // o som: uma batida grave, no lado de onde vem (fones ajudam, mas a tela mostra também)
    const pan = (lado) => { if (!A.ctx || !A.ctx.createStereoPanner) return A.fx; const p = A.ctx.createStereoPanner(); p.pan.value = lado === 'esq' ? -.8 : .8; p.connect(A.fx); return p; };
    const batida = (lado, v) => { if (!A.ctx || v < .05) return; const t = A.ctx.currentTime, o = A.ctx.createOscillator(), g = A.ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(70, t); o.frequency.exponentialRampToValueAtTime(42, t + .18); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.25 * v, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + .22); o.connect(g); g.connect(pan(lado)); o.start(t); o.stop(t + .25); };
    let Lz = clamp(st.luz / 100, 0, 1), clar = 0, k = 0, t = 0, tf = 0, lado = 'esq', escolhido = false, last = performance.now(), fim = false;
    let proxBat = 0, nBat = 0, brilho = null, falando = 0;
    const dizer = (i) => { voz.textContent = tr(cfg.voz[i]); voz.classList.remove('on'); void voz.offsetWidth; voz.classList.add('on'); c.narrate('cp-' + (i + 1), true); };
    const novaFork = () => {
      lado = Math.random() < .5 ? 'esq' : 'dir'; tf = 0; escolhido = false; clar = 0; fork.classList.remove('on');
      prog.forEach((li, i) => li.classList.toggle('agora', i === k));
      // brilhos: nenhum na 1ª; um, avisado com folga, na 2ª; um da 3ª à 5ª; dois na 6ª
      const aviso = 1.1 + ajuda * .25 + (k === 1 ? .7 : 0);
      const tempos = k === 0 ? [] : k === 5 ? [3.2, 7.4] : [3 + Math.random() * 3.5];
      brilho = { fila: tempos.map((g) => ({ g, aviso, feito: false })) };
      if (k === 0) dizer(0); else if (k === 1) dizer(1); else if (k === 2) dizer(2);
    };
    const escolhe = (l) => {
      if (escolhido || fim || !fork.classList.contains('on')) return; escolhido = true; fork.classList.remove('on');
      const ok = l === lado; ok ? res.certos++ : res.errados++;
      prog[k].className = ok ? 'certo' : 'errado';
      voz.textContent = tr(ok ? cfg.certo : cfg.errado); voz.classList.remove('on'); void voz.offsetWidth; voz.classList.add('on');
      A.tone(ok ? 523 : 196, .5, 'sine', .05); ok && A.tone(784, .6, 'sine', .03, .08);
      setTimeout(() => { k++; if (k >= FORKS) return encerra(); novaFork(); }, BOT() ? 80 : 1300);
    };
    fork.querySelectorAll('button').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); escolhe(b.dataset.l); }));
    const tecla = (e) => { if (e.key === 'ArrowLeft') escolhe('esq'); else if (e.key === 'ArrowRight') escolhe('dir'); };
    addEventListener('keydown', tecla);
    const visto = async () => {
      res.vistos++; ajuda = Math.min(3, ajuda + 1);
      root.classList.add('quatro'); A.sfx('compasso-quatro', .6, () => { [0, .18, .36, .54].forEach((w) => A.tone(60, .2, 'square', .05, w, .7)); });
      c.registrar('compasso_visto', String(k));
      fim = true;
      await queda(root, c, cfg.visto, cfg.tentar, 'cp-visto');
      root.classList.remove('quatro'); Lz = .22; fim = false; last = performance.now(); novaFork(); requestAnimationFrame(loop);
    };
    const encerra = () => {
      fim = true; pz.fim(); removeEventListener('keydown', tecla);
      res.pico = Math.round(res.pico * 100);
      c.mudaLuz(Math.round(Lz * 100) - st.luz);
      c.registrar('compasso', `${res.certos}/${res.vistos}`);
      setTimeout(() => resolve(res), BOT() ? 50 : 900);
    };
    const loop = (now) => {
      if (fim || !root.isConnected) return;
      if (PAUSA()) { last = now; return requestAnimationFrame(loop); }
      const dt = Math.min(.05, (now - last) / 1000) * (window.__JOGO_RAPIDO || 1); last = now; t += dt; tf += dt;
      const seg = BOT() ? (tf < 2.2 && !(brilho.fila.some((b) => !b.feito && tf > b.g - b.aviso - .3))) : pz.segura;
      // a luz: pensar sobe, calar desce. O vinho cala mais depressa e ouve mais devagar.
      Lz = clamp(Lz + (seg ? .42 * (turvo >= 2 ? .85 : 1) : -.55 * (1 + turvo * .2)) * dt, 0, 1);
      clar = clamp(clar + (seg ? .9 * (turvo >= 2 ? .6 : 1) : -.5) * dt, 0, 1);
      res.pico = Math.max(res.pico, Lz);
      luzF.style.setProperty('--w', (Lz * 100) + '%'); root.classList.toggle('perigo', Lz > LINHA); pz.brilho(Lz);
      // o compasso: um, dois, três e o silêncio. Com clareza, ele vem do lado certo; sem ela, vem dos dois
      if (t >= proxBat) {
        const n = nBat % 4; nBat++; proxBat = t + .55;
        if (n < 3) {
          const outro = lado === 'esq' ? 'dir' : 'esq', vC = .15 + clar * .85, vO = (1 - clar) * .55 * (turvo >= 2 ? 1.3 : 1);
          ladoEl[lado][n].style.setProperty('--a', vC.toFixed(2)); ladoEl[outro][n].style.setProperty('--a', clamp(vO, 0, 1).toFixed(2));
          [lado, outro].forEach((l) => { const e = ladoEl[l][n]; e.classList.remove('bate'); void e.offsetWidth; e.classList.add('bate'); });
          batida(lado, (seg ? 1 : .35) * vC); batida(outro, (seg ? 1 : .35) * vO * .8);
        }
      }
      // a bifurcação abre depois de um pouco de caminho; a primeira espera o tempo que precisar
      if (!escolhido && tf > 2.4) fork.classList.add('on');
      if (BOT() && !escolhido && tf > 2.5) escolhe(lado);
      // sem prazo escondido: quem demora na bifurcação continua ouvindo, mas a fila continua andando e outro Tacet pode olhar para trás (sempre com o aviso do brilho)
      if (!escolhido && k > 0 && brilho.fila.every((b) => b.feito) && tf > (brilho.ultimo || 0) + 3.5) { const g = tf + 2.6 + Math.random() * 2.4; brilho.ultimo = g; brilho.fila.push({ g, aviso: 1.1 + ajuda * .25, feito: false }); }
      // os brilhos: o aviso, depois o olhar
      for (const b of brilho.fila) {
        if (b.feito) continue;
        if (tf >= b.g - b.aviso && !b.av) { b.av = true; sent.classList.add('brilha'); A.tone(1760, .25, 'sine', .03); A.tone(1320, .3, 'sine', .02, .08); }
        if (tf >= b.g) { b.feito = true; sent.classList.remove('brilha'); sent.classList.add('olha'); setTimeout(() => sent.classList.remove('olha'), 700);
          if (Lz > LINHA) return visto();
          A.tone(330, .4, 'sine', .03); }
      }
      requestAnimationFrame(loop);
    };
    novaFork();
    requestAnimationFrame((n) => { last = n; requestAnimationFrame(loop); });
  });
}

// ================================================================== LER O CAMPO (Olhar)
// Os olhares são contados (a luz do fim da tarde). Depois, duas perguntas: o que os mortos dizem.
// Errar não perde nada: Aheryn olha de novo e corrige. Só a pontuação muda.
function campo(root, c) {
  const { A, st, L, tr, esc } = c, cfg = L.jogos.campo;
  const total = (st.turvo || 0) >= 2 ? cfg.olharesTurvo : cfg.olhares;
  return new Promise((resolve) => {
    root.classList.add('explorar', 'olhar');
    const { caixa } = palco(root, 'assets/images/campo.jpg', '16/9');
    root.insertAdjacentHTML('beforeend', `<p class="ex-instr"></p><div class="ex-texto"><div class="ex-corpo"></div><div class="ex-acoes"></div></div><div class="cm-sol"><i></i></div>`);
    const corpo = root.querySelector('.ex-corpo'), acoes = root.querySelector('.ex-acoes'), instr = root.querySelector('.ex-instr'), sol = root.querySelector('.cm-sol i');
    c.gesto(root, 'tocar');
    let resta = total; const vistos = []; const r = { lidas: 0, certas: 0, erros: 0, provas: 0, semProva: 0, vistos };
    const conta = () => { instr.innerHTML = `<span>${esc(tr(cfg.rotulo))}</span><b>${resta}<small>/${total}</small></b>`; sol.style.setProperty('--s', (resta / total).toFixed(3)); };
    const mostra = (txt) => { corpo.innerHTML = `<p class="novo">${c.linkify(tr(txt))}</p>`; corpo.scrollTop = 0; };
    const btns = [];
    cfg.pontos.forEach((pt) => {
      const b = document.createElement('button'); b.className = 'ex-pt'; b.dataset.id = pt.id;
      Object.assign(b.style, { left: (pt.x - pt.w / 2) + '%', top: (pt.y - pt.h / 2) + '%', width: pt.w + '%', height: pt.h + '%' });
      b.setAttribute('aria-label', tr(pt.rotulo)); b.innerHTML = `<i></i><span>${esc(tr(pt.rotulo))}</span>`;
      b.onclick = (e) => {
        e.stopPropagation(); if (resta <= 0 || b.classList.contains('visto')) { if (b.classList.contains('visto')) mostra(pt.texto); return; }
        b.classList.add('visto'); vistos.push(pt.id); resta--; r.lidas++; conta(); mostra(pt.texto);
        A.tone(440, .4, 'sine', .03); A.tone(660, .5, 'sine', .02, .06);
        if (resta <= 0) setTimeout(perguntas, BOT() ? 30 : 1600); else if (r.lidas === 2) acoes.innerHTML = `<button class="cta ghost cm-ja">${esc(c.lang === 'en' ? 'I have seen enough' : 'Já vi o bastante')}</button>`, acoes.querySelector('.cm-ja').onclick = (ev) => { ev.stopPropagation(); perguntas(); };
      };
      caixa.appendChild(b); btns.push(b);
    });
    conta();
    let qi = 0, feitas = false;
    const perguntas = () => {
      if (feitas) return; feitas = true; resta = 0; conta(); root.classList.add('perguntas');
      btns.forEach((b) => { b.disabled = !b.classList.contains('visto'); });
      corpo.innerHTML = `<p class="novo">${esc(tr(cfg.fim))}</p>`; A.sfx('sol-volta', .3);
      setTimeout(proxima, BOT() ? 20 : 900);
    };
    const proxima = () => {
      const q = cfg.perguntas[qi]; if (!q) return encerra();
      let tentou = 0;
      const desenha = (fora) => {
        acoes.innerHTML = `<p class="cm-q">${esc(tr(q.pergunta))}</p>` + q.opcoes.filter((o) => !fora.includes(o.id)).map((o) => `<button class="cta ghost cm-op" data-id="${o.id}">${esc(tr(o.t))}</button>`).join('');
        acoes.querySelectorAll('.cm-op').forEach((b) => b.onclick = (e) => {
          e.stopPropagation(); const id = b.dataset.id;
          if (id === q.certa) { if (!tentou) r.certas++; A.tone(523, .5, 'sine', .05); A.tone(784, .7, 'sine', .03, .1); corpo.innerHTML = `<p class="novo cm-ok">${esc(tr(q.opcoes.find((o) => o.id === id).t))}</p>`; c.registrar('campo_' + q.id, tentou ? 'corrigiu' : 'certo'); setTimeout(() => justifica(q), BOT() ? 20 : 1100); return; }
          tentou++; r.erros++; A.tone(196, .6, 'sine', .05);
          // a resposta errada volta a um indício que o próprio jogador leu e que a contradiz
          const er = typeof q.errada === 'function' ? q.errada(id) : q.errada, contra = provasVistas(q)[0];
          corpo.innerHTML = `<p class="novo">${c.linkify(tr(er))}</p>` + (contra ? `<p class="novo cm-lembra">${esc(tr(contra.lembra))}</p>` : ''); corpo.scrollTop = 0;
          desenha(fora.concat(id));
        });
        if (BOT()) setTimeout(() => { const b = acoes.querySelector(`.cm-op[data-id="${q.certa}"]`); b && b.click(); }, 30);
      };
      desenha([]);
    };
    // depois de acertar: qual dos indícios que ele leu sustenta a conclusão (aceita qualquer um que sustente; sem punição se não tiver lido nenhum)
    const provasVistas = (q) => cfg.pontos.filter((pt) => vistos.includes(pt.id) && (q.provas || []).includes(pt.pista));
    const justifica = (q) => {
      const segue = () => { qi++; setTimeout(proxima, BOT() ? 20 : 1500); };
      if (!q.provas) return segue();
      if (!provasVistas(q).length) { r.semProva++; corpo.innerHTML += `<p class="novo cm-lembra">${esc(tr(cfg.semProva))}</p>`; return segue(); }
      const lidos = cfg.pontos.filter((pt) => vistos.includes(pt.id));
      let errou = 0;
      const desenhaP = (fora) => {
        acoes.innerHTML = `<p class="cm-q">${esc(tr(q.porque))}</p>` + lidos.filter((pt) => !fora.includes(pt.id)).map((pt) => `<button class="cta ghost cm-op cm-prova" data-id="${pt.id}">${esc(tr(pt.rotulo))}</button>`).join('')
          + `<button class="cta ghost cm-op cm-naosei" data-id="_">${esc(tr(cfg.naoSei))}</button>`;
        acoes.querySelectorAll('.cm-op').forEach((b) => b.onclick = (e) => {
          e.stopPropagation(); const id = b.dataset.id;
          if (id === '_') { r.semProva++; mostra(cfg.palpite); c.registrar('campo_prova_' + q.id, 'nao_sei'); acoes.innerHTML = ''; return segue(); }
          const pt = cfg.pontos.find((x) => x.id === id);
          if ((q.provas || []).includes(pt.pista)) { if (!errou) r.provas++; A.tone(659, .5, 'sine', .04); mostra(pt.lembra); c.registrar('campo_prova_' + q.id, id); acoes.innerHTML = ''; return segue(); }
          errou++; A.tone(220, .4, 'sine', .04); mostra(cfg.provaFraca); desenhaP(fora.concat(id));
        });
        if (BOT()) setTimeout(() => { const b = acoes.querySelector(`.cm-prova[data-id="${provasVistas(q)[0].id}"]`); b && b.click(); }, 30);
      };
      desenhaP([]);
    };
    const encerra = () => {
      acoes.innerHTML = `<button class="cta cm-seguir">${esc(tr(cfg.seguir))}</button>`;
      const b = acoes.querySelector('.cm-seguir'); b.onclick = (e) => { e.stopPropagation(); c.registrar('campo', `${r.lidas}/${r.certas}`); resolve(r); };
      if (BOT()) setTimeout(() => b.click(), 20);
    };
    if (BOT()) setTimeout(() => { btns.slice(0, total).forEach((b, i) => setTimeout(() => b.click(), i * 15)); }, 60);
  });
}

// ================================================================== O FIO (momento único · o ápice)
function fio(root, c) {
  const { A, st, L, tr, esc } = c, cfg = L.jogos.fio;
  const TECLAS6 = 'QWEASD', TECLAS4 = 'QWAS', RAIAS = 'ASDF';
  const marca = !!(st.c1 && st.c1.marcado);
  const r = { derrotas: 0, bronze: 0, perfeitas: 0, porFase: [0, 0, 0, 0, 0] };
  let geral = 0;                                       // progresso das cinco fases (0 a 5), para a Luz no topo
  return new Promise((resolve) => {
    root.innerHTML = `<video class="j5-bg fi-bg" src="${c.vsrc('assets/clip/veias.mp4')}" muted loop playsinline autoplay></video><div class="fi-mesa" style="background-image:url('assets/images/mesa.jpg')"></div><div class="j5-veu"></div>
      <div class="fi-regioes" aria-hidden="true">${c.U('regioes').slice(1).reverse().map((n) => `<span>${esc(n)}</span>`).join('')}</div>
      <div class="fi-fio" aria-hidden="true"><i></i></div>
      <p class="fi-voz" aria-live="polite"></p>
      <div class="fi-palco"></div>
      <div class="fi-barras"><div class="fi-b fi-prog"><i></i><span>${esc(tr(cfg.progT))}</span></div><div class="fi-b fi-tensao"><i></i><span>${esc(tr(cfg.tensaoT))}</span></div></div>
      <ol class="fi-fases">${cfg.fases.map(() => '<li></li>').join('')}</ol>
      <div class="fi-lampejo" aria-live="polite"><p></p><small class="fi-lamp-seguir">${c.lang === 'en' ? 'tap to go back to the thread' : 'toque para voltar ao fio'}</small></div>`;
    const $ = (s) => root.querySelector(s);
    const v = $('video'); v && v.play().catch(() => {});
    const palcoEl = $('.fi-palco'), vozEl = $('.fi-voz'), progEl = $('.fi-prog i'), tensEl = $('.fi-tensao i'), fioEl = $('.fi-fio'), fasesEl = root.querySelectorAll('.fi-fases li'), regioes = root.querySelectorAll('.fi-regioes span'), lamp = $('.fi-lampejo');
    A.abafa(true);
    // a música do fio (a mesma faixa do primeiro jogo): abaixa sempre que outra voz ou som entra por cima
    let hino = null; const H_NORMAL = .42, H_BAIXO = .09;
    (async () => { try { const b = await A.buf('assets/audio/fio-musica.mp3'); if (!b || !A.ctx) return;
      const src = A.ctx.createBufferSource(); src.buffer = b; src.loop = true;
      const g = A.ctx.createGain(); g.gain.value = 0; src.connect(g); g.connect(A.master); src.start(); g.gain.linearRampToValueAtTime(A.narr ? H_BAIXO : H_NORMAL, A.ctx.currentTime + 3); hino = { src, g, baixo: null };
      hino.vigia = setInterval(() => { if (!hino || !A.ctx || hino.parado) return; const quer = !!(A.narr || lamp.classList.contains('on')); if (quer === hino.baixo) return; hino.baixo = quer;
        const t = A.ctx.currentTime; hino.g.gain.cancelScheduledValues(t); hino.g.gain.setValueAtTime(hino.g.gain.value, t); hino.g.gain.linearRampToValueAtTime(quer ? H_BAIXO : H_NORMAL, t + (quer ? .35 : 1.2)); }, 150);
    } catch (e) {} })();
    const paraHino = () => { if (!hino || !A.ctx) return; hino.parado = true; clearInterval(hino.vigia); const t = A.ctx.currentTime; hino.g.gain.cancelScheduledValues(t); hino.g.gain.setValueAtTime(hino.g.gain.value, t); hino.g.gain.linearRampToValueAtTime(0, t + 1.5); const h = hino; setTimeout(() => { try { h.src.stop(); } catch (e) {} }, 1700); };
    const pz = pensar(root, { alvo: naoEmBotao });
    const coracao = () => A.sfx('coracao-lento', .35, () => A.batida(.3, true));
    const choro = () => A.sfx('choro-gup', .5, () => { A.tone(540, .28, 'triangle', .05, 0, .72); A.tone(470, .3, 'triangle', .04, .2, .7); A.hiss(.4, 1800, 1.2, .04, 0); });
    const desfia = () => { fioEl.classList.remove('desfia'); void fioEl.offsetWidth; fioEl.classList.add('desfia'); A.hiss(.3, 3000, 2, .06, 0); };
    const dizer = (t, voz) => { vozEl.textContent = tr(t); vozEl.classList.remove('on'); void vozEl.offsetWidth; vozEl.classList.add('on'); if (voz) c.narrate(voz, true); };
    const luzTopo = () => { const n = Math.floor(clamp(geral / 5, 0, 1) * regioes.length); regioes.forEach((s, i) => s.classList.toggle('apagou', i < n)); };
    const lampejo = (img, txt, som) => new Promise((ok) => {
      lamp.style.backgroundImage = `url('assets/images/${img}.jpg')`; lamp.querySelector('p').textContent = tr(txt);
      lamp.classList.add('on'); A.sfx(som, .6, () => { A.tone(98, 1.4, 'sawtooth', .04, 0, .5); A.hiss(1.2, 900, .8, .06, 0); });
      c.flashTela && c.flashTela();
      // fica na tela até o jogador tocar (a imagem é rápida demais para ler sozinha)
      const fecha = () => { lamp.removeEventListener('click', fecha); document.removeEventListener('keydown', tecla, true); lamp.classList.remove('on'); setTimeout(ok, 500); };
      const tecla = (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); fecha(); } };
      if (BOT()) setTimeout(fecha, 60); else setTimeout(() => { lamp.addEventListener('click', fecha); document.addEventListener('keydown', tecla, true); }, 900);
    });

    // ---- uma fase: devolve true (passou) ou false (o fio escorregou)
    const fase = (k, ajuda) => new Promise((acaba) => {
      const F = cfg.fases[k], larga = 1 + .1 * ajuda;
      fasesEl.forEach((li, i) => li.className = i < k ? 'feita' : i === k ? 'agora' : '');
      palcoEl.innerHTML = ''; root.dataset.fase = F.id;
      let prog = 0, tens = 1, t = 0, last = performance.now(), fim = false, pausaAte = 0, proxCor = 0, proxRuna = 0, proxBronze = 5.5;
      const set = () => { progEl.style.width = (clamp(prog, 0, 1) * 100) + '%'; tensEl.style.width = (clamp(tens, 0, 1) * 100) + '%'; fioEl.style.setProperty('--t', tens.toFixed(2)); geral = k + clamp(prog, 0, 1); luzTopo(); };
      const perde = (q) => { tens -= q; desfia(); root.classList.remove('dor'); void root.offsetWidth; root.classList.add('dor'); };
      const sai = (ok) => { if (fim) return; fim = true; removeEventListener('keydown', tecla); palcoEl.innerHTML = ''; acaba(ok); };
      // ---------- peças que as fases usam
      // a faixa (fases 1 e 5)
      let Lz = .15, vel = 0, faixaEl = null, luzEl = null, marcaEl = null;
      const montaFaixa = () => { palcoEl.insertAdjacentHTML('beforeend', '<div class="pt-medidor fi-medidor"><div class="pt-faixa"></div><div class="pt-luz"></div><div class="pt-marca"></div></div>');
        faixaEl = palcoEl.querySelector('.pt-faixa'); luzEl = palcoEl.querySelector('.pt-luz'); marcaEl = palcoEl.querySelector('.pt-marca'); };
      const centro = (tt) => .52 + Math.sin(tt * .8) * .14 + Math.sin(tt * .33 + 1) * .06;
      const faixa = (dt, larg) => {
        const segura = BOT() ? null : pz.segura;
        vel = clamp(vel + (segura ? 1.7 : -1.45) * dt, -.9, .9); vel *= Math.pow(.25, dt);
        Lz = clamp(Lz + vel * dt, 0, 1); if (Lz <= 0 || Lz >= 1) vel *= -.2;
        if (BOT()) Lz = centro(t);
        const cc = centro(t), lo = cc - larg / 2, hi = cc + larg / 2, ok = Lz >= lo && Lz <= hi;
        faixaEl.style.bottom = (lo * 100) + '%'; faixaEl.style.height = (larg * 100) + '%'; luzEl.style.height = (Lz * 100) + '%'; marcaEl.style.bottom = (Lz * 100) + '%';
        root.classList.toggle('ok', ok); pz.brilho(Lz);
        return ok;
      };
      // os sinais (fases 2 e 5)
      const runas = [];
      const novaRuna = (teclas, bronze, vida) => {
        const usadas = runas.filter((x) => !x.fim).map((x) => x.k);
        const livres = [...teclas].filter((x) => !usadas.includes(x)); if (!livres.length) return;
        const kk = livres[Math.floor(Math.random() * livres.length)];
        const el = document.createElement('button'); el.type = 'button'; el.className = 'pt-runa glifo' + (bronze ? ' fi-bronze' : ''); el.setAttribute('aria-label', kk);
        el.innerHTML = `<img src="assets/images/glifos/glifo-${TECLAS6.indexOf(kk) + 1}.png" alt=""><small>${kk}</small>`;
        el.style.left = (24 + Math.random() * 52) + '%'; el.style.top = (24 + Math.random() * 40) + '%'; el.style.setProperty('--v', vida + 's');
        const ru = { k: kk, el, t0: t, vida, bronze, fim: false };
        el.addEventListener('pointerdown', (ev) => { ev.stopPropagation(); ev.preventDefault(); toca(ru); }, true);
        palcoEl.appendChild(el); runas.push(ru);
        A.tone(bronze ? 140 : 220, .5, 'triangle', .035);
      };
      let aoTocar = () => {};
      const toca = (ru) => {
        if (ru.fim) return; ru.fim = true; ru.el.classList.add(ru.bronze ? 'apagou' : 'ok'); setTimeout(() => ru.el.remove(), 350);
        if (ru.bronze) { r.bronze++; perde(.15); prog = Math.max(0, prog - .05); A.sfx('bronze-toque', .5, () => A.tone(90, .6, 'square', .05, 0, .6)); return; }
        A.tone(587.33 * (1 + TECLAS6.indexOf(ru.k) * .12), .3, 'sine', .05); A.tone(1174.7, .2, 'triangle', .02);
        if (t - ru.t0 < ru.vida * .45) r.perfeitas++;
        aoTocar(ru);
      };
      const venceRunas = () => runas.forEach((ru) => { if (!ru.fim && t - ru.t0 > ru.vida) { ru.fim = true; ru.el.classList.add('apagou'); setTimeout(() => ru.el.remove(), 400); if (!ru.bronze) { perde(.08); } } });
      // a batida (fases 3 e 5): um anel que fecha; soltar quando ele encosta no círculo
      let anelEl = null, proxBeat = 0, periodo = 1.6, segurouAntes = false, esperandoSoltar = false;
      const montaAnel = () => { palcoEl.insertAdjacentHTML('beforeend', '<div class="fi-alvo"><div class="fi-anel"></div><small></small></div>'); anelEl = palcoEl.querySelector('.fi-anel'); };
      const janela = .22 * larga;
      let aoSoltar = () => {}, aoPerderBatida = () => {};
      let soltouEm = -1, chorou = -1;
      const soltou = () => {
        if (!anelEl || !esperandoSoltar) return;
        const perto = Math.abs(t - proxBeat);
        esperandoSoltar = false; segurouAntes = false; if (perto <= janela) soltouEm = proxBeat;
        if (perto <= janela) { if (perto < janela * .4) r.perfeitas++; anelEl.parentNode.classList.remove('certo'); void anelEl.offsetWidth; anelEl.parentNode.classList.add('certo'); A.tone(392, .4, 'sine', .05); A.tone(588, .5, 'sine', .03, .06); aoSoltar(true); }
        else { perde(.12); aoSoltar(false); }
      };
      // ---------- teclado
      const tecla = (e) => {
        if (PAUSA()) return;
        const kk = e.key && e.key.length === 1 ? e.key.toUpperCase() : '';
        if (F.id === 'mesa') { const i = RAIAS.indexOf(kk); if (i >= 0) { e.preventDefault(); raia(i); } return; }
        if (!TECLAS6.includes(kk)) return; e.preventDefault();
        const ru = runas.find((x) => !x.fim && x.k === kk); if (ru) toca(ru); else if (F.id === 'hino') perde(.03);
      };
      addEventListener('keydown', tecla);
      // ---------- a mesa (fase 4): quatro raias
      let raia = () => {};
      const notas = []; let mudas = [false, false], proxNota = 1.2, viu = [false, false];
      if (F.id === 'mesa') {
        root.classList.add('na-mesa');
        palcoEl.insertAdjacentHTML('beforeend', `<div class="fi-raias">${cfg.raias.map((nome, i) => `<button class="fi-raia${i >= 2 ? ' apagada' : ''}" data-i="${i}"><span class="fi-nome">${esc(tr(nome))}</span><span class="fi-linha"></span><small>${RAIAS[i]}</small></button>`).join('')}</div>`);
        const raiasEl = palcoEl.querySelectorAll('.fi-raia');
        raiasEl.forEach((b) => b.addEventListener('pointerdown', (ev) => { ev.stopPropagation(); ev.preventDefault(); raia(+b.dataset.i); }, true));
        raia = (i) => {
          if (pausaAte > t || fim) return;
          const b = raiasEl[i]; b.classList.remove('toca'); void b.offsetWidth; b.classList.add('toca');
          if (i >= 2) { const m = notas.find((n) => n.i === i && !n.fim && n.muda); if (m) { m.fim = true; m.el.classList.add('ok'); setTimeout(() => m.el.remove(), 400); mudas[i - 2] = true; prog += .1;
              pausaAte = t + 99; lampejo(i === 2 ? 'lampejo-madrinha' : 'lampejo-maior', i === 2 ? cfg.lampejoMadrinha : cfg.lampejoMaior, i === 2 ? 'lampejo-agua' : 'lampejo-riso').then(() => { pausaAte = 0; last = performance.now(); }); }
            return; }
          // a nota viva mais perto da linha
          const viva = notas.filter((n) => n.i === i && !n.fim && !n.muda).sort((a, b2) => Math.abs(1 - a.y) - Math.abs(1 - b2.y))[0];
          if (viva && Math.abs(1 - viva.y) <= .16 * larga) { viva.fim = true; viva.el.classList.add('ok'); setTimeout(() => viva.el.remove(), 300); prog += 1 / 20; if (Math.abs(1 - viva.y) < .06) r.perfeitas++; A.tone(i ? 466 : 622, .3, 'sine', .05); }
          else perde(.03);
        };
        var novaNota = (i, muda) => { const lane = raiasEl[i]; const el = document.createElement('i'); el.className = 'fi-nota' + (muda ? ' muda' : ''); lane.appendChild(el); notas.push({ i, el, y: muda ? .5 : 0, muda, fim: false }); };
      }
      // ---------- o laço da fase
      const loop = (now) => {
        if (fim || !root.isConnected) return;
        if (PAUSA() || pausaAte > t) { last = now; if (pausaAte > t && pausaAte < 90) t += 0; return requestAnimationFrame(loop); }
        const dt = Math.min(.05, (now - last) / 1000) * (window.__JOGO_RAPIDO || 1); last = now; t += dt;
        if (t >= proxCor) { proxCor = t + 1.5; coracao(); }
        if (F.id === 'puxar') {
          const ok = faixa(dt, .26 * larga);
          if (ok) prog += dt / 22; else tens -= dt * .05;
          if (Lz > .97 || Lz < .03) tens -= dt * .08;
          if (BOT()) prog += dt * .6;
        } else if (F.id === 'hino') {
          if (t > 1 && t >= proxRuna && runas.filter((x) => !x.fim && !x.bronze).length < 3) { novaRuna(prog < .5 ? TECLAS4 : TECLAS6, false, 2.6 * larga); proxRuna = t + .85 + Math.random() * .35; }
          if (t >= proxBronze) { novaRuna(TECLAS6, true, 2.2); proxBronze = t + 4.5 + Math.random() * 2; }
          venceRunas();
          if (BOT()) { const ru = runas.find((x) => !x.fim && !x.bronze); if (ru) toca(ru); }
        } else if (F.id === 'ceder') {
          if (!anelEl) { montaAnel(); proxBeat = t + 2.2; }
          const fase01 = clamp(1 - (proxBeat - t) / periodo, 0, 1);
          anelEl.style.setProperty('--k', fase01.toFixed(3));
          if (pz.segura && soltouEm !== proxBeat) { segurouAntes = true; esperandoSoltar = true; }
          if (t >= proxBeat && chorou !== proxBeat) { chorou = proxBeat; choro(); if (BOT()) { esperandoSoltar = true; soltou(); } }
          if (t >= proxBeat + janela) {   // a batida passou: soltou a tempo, segurou demais, ou nem segurou
            const dica = anelEl.parentNode.querySelector('small');
            if (soltouEm !== proxBeat) {
              if (!segurouAntes) { tens -= .05; dica.textContent = c.lang === 'en' ? 'hold before the beat' : 'segure antes da batida'; }
              else { perde(.08); dica.textContent = c.lang === 'en' ? 'let go on the beat' : 'solte na batida'; }
            } else dica.textContent = '';
            proxBeat += periodo; segurouAntes = !!pz.segura; esperandoSoltar = segurouAntes;
          }
        } else if (F.id === 'mesa') {
          if (t >= proxNota && notas.filter((n) => !n.fim && !n.muda).length < 3) { novaNota(Math.random() < .5 ? 0 : 1, false); proxNota = t + (.9 + Math.random() * .5) / larga; }
          if (prog > .2 && !viu[0]) { viu[0] = true; novaNota(2, true); }
          if (prog > .45 && !viu[1]) { viu[1] = true; novaNota(3, true); }
          const vel4 = 1 / (1.6 * larga);
          notas.forEach((n) => { if (n.fim || n.muda) return; n.y += vel4 * dt; n.el.style.top = (n.y * 86) + '%'; if (n.y > 1.18) { n.fim = true; n.el.remove(); perde(.05); } });
          if (BOT()) { notas.forEach((n) => { if (!n.fim && !n.muda && n.y > .95) raia(n.i); }); if (viu[0] && !mudas[0]) raia(2); if (viu[1] && !mudas[1] && pausaAte === 0) raia(3); }
          if (prog >= 1 && !(mudas[0] && mudas[1])) prog = .98;
        } else if (F.id === 'pulso') {
          const ok = faixa(dt, .3 * larga);
          if (ok) prog += dt / 18; else tens -= dt * .04;
          if (t > 2 && t >= proxRuna && runas.filter((x) => !x.fim).length < 2) { novaRuna(TECLAS4, false, 2.8 * larga); proxRuna = t + 2.4 + Math.random() * .8; }
          venceRunas();
          if (BOT()) { prog += dt * .6; const ru = runas.find((x) => !x.fim); if (ru) toca(ru); }
          if (prog >= 1) { // o último gesto: soltar na batida, no ronco
            prog = 1; set(); palcoEl.innerHTML = ''; runas.length = 0; montaAnel(); proxBeat = t + 2.4; periodo = 99; root.dataset.fase = 'ultimo';
            dizer(cfg.fases[4].voz); anelEl.parentNode.querySelector('small').textContent = c.lang === 'en' ? 'let go on the beat' : 'solte na batida';
            const ultimo = () => {
              if (fim) return;
              const now2 = performance.now(); if (!ultimo.l) ultimo.l = now2; const d2 = Math.min(.05, (now2 - ultimo.l) / 1000); ultimo.l = now2;
              if (!PAUSA()) t += d2;
              anelEl.style.setProperty('--k', clamp(1 - (proxBeat - t) / 2.4, 0, 1).toFixed(3));
              if (pz.segura) esperandoSoltar = true;
              if (BOT() && t >= proxBeat - .02) { esperandoSoltar = true; soltou(); return; }
              if (t > proxBeat + janela) { proxBeat = t + 2.4; tens -= .08; esperandoSoltar = false; set(); if (tens <= 0) return sai(false); }
              requestAnimationFrame(ultimo);
            };
            aoSoltar = (bom) => { if (bom) { A.sfx('kronk-grrum', .9, () => { A.tone(55, .9, 'sawtooth', .08, 0, .7); A.hiss(.8, 160, .7, .2, 0, 'lowpass'); }); dizer(cfg.grrum); setTimeout(() => sai(true), BOT() ? 30 : 1300); } else { proxBeat = t + 2.4; set(); if (tens <= 0) sai(false); } };
            return requestAnimationFrame(ultimo);
          }
        }
        set();
        if (tens <= 0) return sai(false);
        if (prog >= 1) return sai(true);
        requestAnimationFrame(loop);
      };
      // fases que usam a faixa
      if (F.id === 'puxar' || F.id === 'pulso') montaFaixa();
      if (F.id === 'hino') aoTocar = () => { prog += 1 / 18; };
      if (F.id === 'pulso') aoTocar = () => { tens = Math.min(1, tens + .02); };
      if (F.id === 'ceder') aoSoltar = (bom) => { if (bom) prog += 1 / 10; };
      // soltar = ceder
      const up = () => { if (fim) return; if (F.id === 'ceder' || root.dataset.fase === 'ultimo') soltou(); };
      const kup = (e) => { if (e.code === 'Space') up(); };
      addEventListener('pointerup', up); addEventListener('keyup', kup);
      const acabaOrig = acaba; acaba = (ok) => { removeEventListener('pointerup', up); removeEventListener('keyup', kup); root.classList.remove('na-mesa', 'ok'); delete root.dataset.fase; acabaOrig(ok); };
      set();
      // a instrução da fase (pausa tudo até o toque) e a voz do Aheryn
      c.gestoT(root, F.id === 'hino' || F.id === 'mesa' ? 'tocar' : 'segurar', F.titulo, F.sub);
      if (F.id !== 'pulso') dizer(F.voz, 'fio-' + (k + 1));
      requestAnimationFrame((n) => { last = n; requestAnimationFrame(loop); });
    });

    // ---- as cinco fases em sequência; derrota refaz só a fase em que caiu
    (async () => {
      for (let k = 0; k < cfg.fases.length; k++) {
        let falhas = 0;
        for (;;) {
          const ok = await fase(k, Math.min(3, falhas));
          if (ok) break;
          falhas++; r.derrotas++; r.porFase[k]++;
          c.registrar('fio_falha', cfg.fases[k].id);
          await queda(root, c, cfg.falha, cfg.tentar, 'fio-falha');
        }
        fasesEl[k].className = 'feita';
      }
      // o fio se rompe: o Kronk respira
      pz.fim(); paraHino(); root.classList.add('rompe'); geral = 5; luzTopo();
      A.sfx('fio-rompe', .8, () => { A.tone(1568, 1.6, 'sine', .05, 0, .4); A.hiss(1.6, 4000, 1.5, .08, 0); });
      setTimeout(() => A.sfx('kronk-respira', .7, () => A.batida(.6, true)), 1400);
      c.registrar('fio', String(r.derrotas));
      setTimeout(() => { A.abafa(false); resolve(r); }, BOT() ? 100 : 3800);
    })();
  });
}

window.JOGOS9 = { compasso, campo, fio };
})();
