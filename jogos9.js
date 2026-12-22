/* ==========================================================================
   Capítulo IX · os três jogos, v3.9
     COMPASSO · dos dois lados vem um som. Um tem três passos e um silêncio: são eles.
                O outro é o eco das dunas, que enche o silêncio. Segurar é ouvir e
                acender; quando os olhos de um deles brilham, é hora de soltar.
     CAMPO    · o sol dá poucos olhares. Depois dele, cada olhar é com a própria luz,
                e o tempo passa (o Kronk esfria: o último jogo fica mais duro).
     FIO      · cinco momentos com cinco verbos: sustentar, repetir, ceder, seguir, puxar.
   Contrato: (root, ctx) => Promise com o resultado.
   ========================================================================== */
(() => {
'use strict';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k;
const BOT = () => !!window.__JOGO_BOT, PAUSA = () => !!window.__mgPausa, TOQUE = () => matchMedia('(pointer: coarse)').matches;
const rapido = () => window.__JOGO_RAPIDO || 1;
// ------------------------------------------------------------------ segurar (dedo, mouse ou espaço) · o mesmo controle dos Caps. I e V
function pensar(root, opts = {}) {
  root.classList.add('pensar');
  root.insertAdjacentHTML('beforeend', '<div class="pz-veias" aria-hidden="true"></div>');
  const veias = root.querySelector('.pz-veias');
  let seg = false, dedo = null;   // v3.8: só o dedo que começou a segurar pode soltar
  const down = (e) => { if (seg) return; if (opts.alvo && e && !opts.alvo(e)) return; if (e && e.cancelable) e.preventDefault(); dedo = e && e.pointerId != null ? e.pointerId : null; seg = true; root.classList.add('segura'); opts.down && opts.down(e); };
  const up = (e) => { if (!seg || (e && e.pointerId != null && dedo != null && e.pointerId !== dedo)) return; seg = false; root.classList.remove('segura'); opts.up && opts.up(e); };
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
const foraBotao = (e) => !(e && e.target && e.target.closest && e.target.closest('button'));
const carrega = (src) => { const i = new Image(); i.src = src; return i; };
// uma tela de desenho que acompanha o tamanho do aparelho (no toque, no máximo 1,5x)
function tela(root, cls) {
  const cv = document.createElement('canvas'); cv.className = 'x4-cv ' + (cls || ''); root.appendChild(cv); const g = cv.getContext('2d'); const o = { cv, g, w: 0, h: 0 };
  const mede = () => { const d = Math.min(devicePixelRatio || 1, TOQUE() ? 1.5 : 2); o.w = root.clientWidth || innerWidth; o.h = root.clientHeight || innerHeight; cv.width = o.w * d; cv.height = o.h * d; g.setTransform(d, 0, 0, d, 0, 0); o.novo = true; };
  mede(); addEventListener('resize', mede); o.fim = () => removeEventListener('resize', mede); return o;
}
// a tela não apaga enquanto o jogo está aberto
async function acesa() { try { return await navigator.wakeLock.request('screen'); } catch (e) { return null; } }

// ================================================================== O COMPASSO
function compasso(root, c) {
  const { A, st, L, tr, esc } = c, cfg = L.jogos.compasso, turvo = st.turvo || 0, toque = TOQUE();
  const LINHA = .5, DUNAS = 5, B = toque ? .9 : .8;   // B: o tempo de um passo, em segundos
  const res = { certos: 0, errados: 0, vistos: 0, pico: 0 }; let ajuda = 0;
  return new Promise((resolve) => {
    root.classList.add('n4');
    const T = tela(root);
    root.insertAdjacentHTML('beforeend', `<p class="cp-voz" aria-live="polite"></p><ol class="cp-prog">${'<li></li>'.repeat(DUNAS)}</ol>
      ${['esq', 'dir'].map((l) => `<button type="button" class="n4-lado n4-${l}" data-l="${l}"><span class="n4-pts"><i></i><i></i><i></i><i></i></span><b>${l === 'esq' ? '← ' : ''}${esc(tr(cfg[l]))}${l === 'dir' ? ' →' : ''}</b></button>`).join('')}`);
    const $ = (s) => root.querySelector(s), voz = $('.cp-voz'), prog = root.querySelectorAll('.cp-prog li'), bt = { esq: $('.n4-esq'), dir: $('.n4-dir') }, pts = { esq: bt.esq.querySelectorAll('i'), dir: bt.dir.querySelectorAll('i') };
    const pz = pensar(root, { alvo: foraBotao }); c.gesto(root, 'segurar'); let wl = null; acesa().then((x) => { wl = x; });
    // ---- a imagem da coluna, clareada uma vez só
    const img = carrega('assets/images/coluna-tacets.jpg'); let pano = null;
    const prepara = () => { pano = document.createElement('canvas'); pano.width = 1920; pano.height = 1072; const p = pano.getContext('2d'); p.drawImage(img, 0, 0, 1920, 1072); p.globalCompositeOperation = 'screen'; p.globalAlpha = .8; p.drawImage(img, 0, 0, 1920, 1072); };
    if (img.complete && img.naturalWidth) prepara(); else img.onload = prepara;
    const CAB = [[535, 507, 73], [635, 507, 68], [727, 500, 66], [812, 494, 62], [888, 486, 62], [937, 482, 58], [1012, 480, 50], [1088, 479, 44], [1172, 477, 40]];   // cabeças na imagem: x, y, altura do corpo
    const PE = [[500, 582], [605, 577], [755, 565], [910, 548], [1040, 530], [1150, 518], [1270, 518], [1420, 532], [1500, 545]];
    const peEm = (x) => { for (let i = 1; i < PE.length; i++) if (x <= PE[i][0]) return lerp(PE[i - 1][1], PE[i][1], clamp((x - PE[i - 1][0]) / (PE[i][0] - PE[i - 1][0]), 0, 1)); return 545; };
    // ---- estado
    let k = 0, Lz = clamp(st.luz / 100, 0, .3), clar = 0, t = 0, last = performance.now(), fim = false, lado = 'esq', muda = 0, passo = -1, proxPasso = .9, olho = null, sent = 4, camX = 0, treme = 0, parado = 0, parou = false, ondas = [], falou = '';
    const pan = (l) => { if (!A.ctx || !A.ctx.createStereoPanner) return A.fx; const p = A.ctx.createStereoPanner(); p.pan.value = l === 'esq' ? -.85 : .85; p.connect(A.fx); return p; };
    const bate = (l, v, eco) => { if (!A.ctx || v < .04) return; const q = A.ctx.currentTime, o = A.ctx.createOscillator(), g = A.ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(eco ? 62 : 78, q); o.frequency.exponentialRampToValueAtTime(40, q + .2); g.gain.setValueAtTime(.0001, q); g.gain.exponentialRampToValueAtTime(.34 * v, q + (eco ? .03 : .01)); g.gain.exponentialRampToValueAtTime(.0001, q + (eco ? .34 : .22)); o.connect(g); g.connect(pan(l)); o.start(q); o.stop(q + .4); };
    const dizer = (tx, v) => { voz.textContent = tr(tx); voz.classList.remove('on'); void voz.offsetWidth; voz.classList.add('on'); if (v) c.narrate(v, true); };
    const duna = () => { lado = Math.random() < .5 ? 'esq' : 'dir'; clar = 0; passo = -1; proxPasso = t + 1; olho = null; parado = 0; parou = false; sent = 1 + Math.floor(Math.random() * 7);
      ['esq', 'dir'].forEach((l) => pts[l].forEach((e) => e.style.setProperty('--a', .12))); prog.forEach((li, i) => li.classList.toggle('agora', i === k)); root.classList.remove('muda');
      if (falou.includes(k)) return; falou += k; if (k === 0) dizer(cfg.voz[0], 'cp-1'); else if (k === 1) dizer(cfg.voz[1], 'cp-2'); else if (k === 2) dizer(cfg.voz[2], 'cp-3'); };
    const escolhe = (l) => {
      if (muda || fim || PAUSA()) return; const ok = l === lado; ok ? res.certos++ : res.errados++; muda = t + (ok ? 1.5 : 3.2); olho = null; root.classList.add('muda');
      dizer(ok ? cfg.certo : cfg.errado); prog[k].classList.toggle('certo', ok); A.tone(ok ? 523 : 196, .5, 'sine', .05); ok && A.tone(784, .6, 'sine', .03, .08); if (ok) k++;
    };
    Object.entries(bt).forEach(([l, b]) => b.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); escolhe(l); }));
    Object.entries(bt).forEach(([l, b]) => b.addEventListener('click', (e) => { e.stopPropagation(); if (e.detail === 0) escolhe(l); }));   // teclado e leitor de tela
    const tecla = (e) => { if (e.key === 'ArrowLeft') escolhe('esq'); else if (e.key === 'ArrowRight') escolhe('dir'); }; addEventListener('keydown', tecla);
    const visto = async () => { res.vistos++; ajuda = Math.min(3, ajuda + 1); fim = true; c.registrar('compasso_visto', String(k)); root.classList.add('quatro'); A.sfx('compasso-quatro', .6, () => [0, .18, .36, .54].forEach((w) => A.tone(60, .2, 'square', .05, w, .7)));
      await queda(root, c, cfg.visto, cfg.tentar, 'cp-visto'); root.classList.remove('quatro'); Lz = .1; fim = false; last = performance.now(); duna(); requestAnimationFrame(loop); };
    const encerra = () => { fim = true; pz.fim(); T.fim(); removeEventListener('keydown', tecla); wl && wl.release && wl.release().catch(() => {}); res.pico = Math.round(res.pico * 100); c.mudaLuz(Math.round(Lz * 100) - st.luz); c.registrar('compasso', `${res.certos}/${res.vistos}`); setTimeout(() => resolve(res), BOT() ? 50 : 700); };
    // ---- um passo da coluna. Do lado certo: 1, 2, 3 e nada. Do lado do eco: 1, 2, 3 e mais um, que enche o silêncio
    const darPasso = () => {
      passo++; const n = passo % 4, eco = lado === 'esq' ? 'dir' : 'esq'; proxPasso = t + B;
      const ruido = () => .12 + Math.random() * .4 * (1 - clar), sinal = (on) => clamp(clar * (on ? 1 : .04) + (1 - clar) * ruido(), 0, 1);
      if (n === 0) ['esq', 'dir'].forEach((l) => pts[l].forEach((e) => { e.style.setProperty('--a', .08); }));
      const poe = (l, on, ec) => { const e = pts[l][n], a = sinal(on); e.style.setProperty('--a', a.toFixed(2)); e.classList.remove('bate'); void e.offsetWidth; if (a > .2) e.classList.add('bate'); if (on) bate(l, (pz.segura ? 1 : .3) * (.25 + clar * .75), ec); };
      poe(lado, n < 3, false); poe(eco, true, true); if (n < 3) { treme = 1; ondas.push({ x: Math.random(), t }); }
      // o olhar: no terceiro passo os olhos brilham; no silêncio, ele vira o rosto
      if (n === 2 && k > 0 && (k === 1 || k === 4 || Math.random() < .7)) { olho = { brilha: t, olha: t + B + .14 + ajuda * .2, feito: false }; sent = 1 + Math.floor(Math.random() * 7); A.tone(1760, .25, 'sine', .03); A.tone(1320, .3, 'sine', .02, .08); }
      // a última duna: uma vez, o silêncio não acaba (os Tacets param, e olham duas vezes)
      if (n === 3 && k === DUNAS - 1 && passo > 4 && !parou) { parou = true; parado = t + B * 3.6; proxPasso = parado; dizer(cfg.pararam); olho = olho || { brilha: t - .5, olha: t + .2, feito: false }; olho.outra = t + B * 2.6; }
    };
    const desenha = () => {
      const { g, w, h } = T, emPe = h > w; g.fillStyle = '#04060c'; g.fillRect(0, 0, w, h);
      const z = emPe ? h / 1072 * 1.5 : Math.max(w / 1920 * 1.75, h / 1072 * 1.5), cy = h * (emPe ? .33 : .37), cx = (emPe ? 700 : 860) + camX, X = (x) => w / 2 + (x - cx) * z, Y = (y) => cy + (y - 520) * z;
      if (pano) g.drawImage(pano, X(0), Y(0) + (treme > 0 ? Math.sin(t * 60) * treme * .8 : 0), 1920 * z, 1072 * z);
      else { g.fillStyle = '#0b1220'; g.fillRect(0, cy, w, h); }
      // o chão responde a cada passo
      ondas = ondas.filter((o) => t - o.t < .7); g.globalCompositeOperation = 'lighter';
      ondas.forEach((o) => { const q = (t - o.t) / .7; for (let i = 0; i < 9; i++) { const ix = 530 + ((i * 113 + o.x * 100) % 940), px = X(ix), py = Y(peEm(ix)); g.fillStyle = `rgba(214,170,100,${(.10 * (1 - q)).toFixed(3)})`; g.beginPath(); g.ellipse(px, py, (8 + q * 26) * z, (2 + q * 5) * z, 0, 0, 7); g.fill(); } });
      // a luz do Aheryn: cresce de baixo; quando toca a crista, eles veem
      const oy = h * 1.04, Rl = oy - (cy + 10 * z), R = Math.max(30, Rl * Lz / LINHA), perto = clamp((Lz - LINHA * .7) / (LINHA * .3), 0, 1);
      const gr = g.createRadialGradient(w / 2, oy, 0, w / 2, oy, R); gr.addColorStop(0, `rgba(255,196,105,${(.16 + Math.min(Lz, .7) * .34).toFixed(3)})`); gr.addColorStop(.6, `rgba(226,140,50,${(.05 + Math.min(Lz, .7) * .10).toFixed(3)})`); gr.addColorStop(1, 'rgba(241,150,60,0)'); g.fillStyle = gr; g.beginPath(); g.arc(w / 2, oy, R, 0, 7); g.fill();
      g.strokeStyle = `rgba(${Lz > LINHA ? '236,104,80' : '255,214,140'},${(.25 + perto * .6).toFixed(2)})`; g.lineWidth = 1.5; g.beginPath(); g.arc(w / 2, oy, R, Math.PI * 1.12, Math.PI * 1.88); g.stroke();
      g.setLineDash([3, 9]); g.strokeStyle = 'rgba(236,120,95,.5)'; g.beginPath(); g.arc(w / 2, oy, Rl, Math.PI * 1.2, Math.PI * 1.8); g.stroke(); g.setLineDash([]);
      // os olhos
      if (olho) { const [hx, hy] = CAB[sent], ex = X(hx), ey = Y(hy + 5), virou = t >= olho.olha, a = virou ? 1 : .55 + .45 * Math.sin((t - olho.brilha) * 16);
        if (virou) { const f = g.createLinearGradient(ex, ey, w / 2, h); f.addColorStop(0, 'rgba(255,226,160,.34)'); f.addColorStop(1, 'rgba(255,226,160,0)'); g.fillStyle = f; g.beginPath(); g.moveTo(ex - 3, ey); g.lineTo(w * .5 - w * .3, h); g.lineTo(w * .5 + w * .3, h); g.lineTo(ex + 3, ey); g.fill(); }
        const rr = (virou ? 26 : 20) * Math.max(1, z), ge = g.createRadialGradient(ex, ey, 0, ex, ey, rr); ge.addColorStop(0, `rgba(255,240,200,${a})`); ge.addColorStop(.25, `rgba(255,210,120,${a * .7})`); ge.addColorStop(1, 'rgba(255,180,80,0)'); g.fillStyle = ge; g.beginPath(); g.arc(ex, ey, rr, 0, 7); g.fill();
        g.fillStyle = `rgba(255,252,235,${a})`; [-2.4, 2.4].forEach((d) => { g.beginPath(); g.arc(ex + d * z, ey, 1.5 * z, 0, 7); g.fill(); }); }
      g.globalCompositeOperation = 'source-over';
      { const s = g.createLinearGradient(0, 0, 0, h * .3); s.addColorStop(0, 'rgba(4,6,14,.85)'); s.addColorStop(.55, 'rgba(4,6,14,.5)'); s.addColorStop(1, 'rgba(4,6,14,0)'); g.fillStyle = s; g.fillRect(0, 0, w, h * .3); }
      if (muda) { const q = clamp(Math.min((muda - t) / .7, 1), 0, 1); g.fillStyle = `rgba(3,5,10,${q.toFixed(2)})`; g.fillRect(0, 0, w, h); }
    };
    const loop = (now) => {
      if (fim || !root.isConnected) return; if (PAUSA()) { last = now; desenha(); return requestAnimationFrame(loop); }
      const dt = Math.min(.05, (now - last) / 1000) * rapido(); last = now; t += dt; treme = Math.max(0, treme - dt * 5); camX += dt * 5;
      if (muda && t >= muda) { muda = 0; camX = (k % 3) * 60; if (k >= DUNAS) return encerra(); duna(); }
      const seg = BOT() ? !olho && clar < .85 : pz.segura, vento = k === 3 ? .72 : 1;   // na quarta duna, o vento atrapalha
      Lz = clamp(Lz + (seg ? .4 * (turvo >= 2 ? .85 : 1) : -(toque ? 1.35 : 1.15) * (1 + turvo * .1 + ajuda * .15)) * dt, 0, 1);
      if (!muda && !parado) clar = clamp(clar + (seg ? (k < 2 ? .4 : .3) * vento * (turvo >= 2 ? .75 : 1) : -.07) * dt, 0, 1);
      res.pico = Math.max(res.pico, Lz); root.classList.toggle('perigo', Lz > LINHA); pz.brilho(Lz);
      if (!muda && t >= proxPasso) { parado = 0; darPasso(); }
      if (olho && !muda) { if (t >= olho.olha && !olho.feito) { olho.feito = true; root.classList.add('olhando'); if (Lz > LINHA) { desenha(); return visto(); } } if (olho.feito && t > olho.olha + .2 && t < olho.olha + .6 && Lz > LINHA) { desenha(); return visto(); }
        if (olho.outra && t >= olho.outra) { olho.olha = olho.outra; olho.outra = 0; olho.feito = false; } if (olho.feito && !olho.outra && t > olho.olha + .6) { olho = null; root.classList.remove('olhando'); } }
      if (BOT() && !muda && clar > .8 && !olho) escolhe(lado);
      desenha(); requestAnimationFrame(loop);
    };
    root._e = () => ({ olho: olho && { brilha: t - olho.brilha, falta: olho.olha - t }, Lz, clar, k, muda: !!muda, parado: !!parado });   // para o simulador
    duna(); requestAnimationFrame((n) => { last = n; requestAnimationFrame(loop); });
  });
}

// ================================================================== LER O CAMPO
function campo(root, c) {
  const { A, st, L, tr, esc } = c, cfg = L.jogos.campo, N = cfg, sol0 = (st.turvo || 0) >= 2 ? 3 : 4;
  // a mesma ordem para o mesmo leitor
  let sm = 7; for (const ch of String(st.sessao || 'x')) sm = (sm * 31 + ch.charCodeAt(0)) % 233280; const rnd = () => ((sm = (sm * 9301 + 49297) % 233280) / 233280);
  const mistura = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  return new Promise((resolve) => {
    root.classList.add('explorar', 'olhar', 'n4c');
    root.innerHTML = `<div class="n4-cena"><div class="ex-caixa" style="background-image:url('assets/images/campo.jpg')"></div><div class="n4-noite"></div></div>
      <div class="n4-lado-tx"><p class="n4-sol" aria-live="polite"></p><div class="ex-corpo"><p class="novo n4-dica">${esc(tr(N.dica))}</p></div><div class="ex-acoes"></div><div class="n4-lista"></div></div>`;
    const caixa = root.querySelector('.ex-caixa'), corpo = root.querySelector('.ex-corpo'), acoes = root.querySelector('.ex-acoes'), lista = root.querySelector('.n4-lista'), solEl = root.querySelector('.n4-sol'), noite = root.querySelector('.n4-noite');
    c.gesto(root, 'tocar');
    const vistos = [], r = { lidas: 0, certas: 0, erros: 0, provas: 0, semProva: 0, vistos, daLuz: 0, tempo: 1 }; let sol = sol0, modo = 'sol', acabou = false;
    const conta = () => { solEl.innerHTML = modo === 'sol' ? `<span>${esc(tr(N.sol))}</span>${'<i class="on"></i>'.repeat(sol)}${'<i></i>'.repeat(sol0 - sol)}` : `<span>${esc(tr(N.tua))}</span>`; noite.style.setProperty('--n', (modo === 'sol' ? (1 - sol / sol0) * .45 : .62).toFixed(2)); };
    const mostra = (...tx) => { corpo.innerHTML = tx.filter(Boolean).map((x) => `<p class="novo">${c.linkify(tr(x))}</p>`).join(''); corpo.scrollTop = 0; root.querySelector('.n4-lado-tx').scrollTop = 0; };
    const bts = {};
    cfg.pontos.forEach((pt, i) => {
      const s = document.createElement('button'); s.type = 'button'; s.className = 'ex-pt n4-pt'; s.dataset.id = pt.id; s.dataset.n = i + 1; s.style.left = pt.x + '%'; s.style.top = pt.y + '%'; s.setAttribute('aria-label', tr(pt.rotulo)); s.innerHTML = `<i>${i + 1}</i><span>${esc(tr(pt.rotulo))}</span>`; caixa.appendChild(s);
      const b = document.createElement('button'); b.type = 'button'; b.className = 'n4-item'; b.dataset.id = pt.id; b.innerHTML = `<i>${i + 1}</i>${esc(tr(pt.rotulo))}`; lista.appendChild(b); bts[pt.id] = [s, b];
      [s, b].forEach((x) => { x.onclick = (e) => { e.stopPropagation(); olha(pt); }; });
    });
    const olha = (pt) => {
      if (vistos.includes(pt.id)) return mostra(pt.texto); if (acabou || modo === 'escolha') return;
      vistos.push(pt.id); r.lidas++; bts[pt.id].forEach((x) => x.classList.add('visto')); A.tone(440, .4, 'sine', .03); A.tone(660, .5, 'sine', .02, .06);
      if (modo === 'sol') { sol--; conta(); mostra(pt.texto); if (sol <= 0) return anoitece(); if (r.lidas >= 2) botoes([[N.basta, perguntas]]); }
      else { r.daLuz++; c.mudaLuz(8); modo = 'escolha'; mostra(pt.texto, r.daLuz === 1 ? N.esfria : r.daLuz === 3 ? N.esfria2 : null); depoisDaLuz(); }
    };
    const botoes = (l) => { acoes.innerHTML = l.map((x, i) => `<button type="button" class="cta ghost cm-op" data-i="${i}">${esc(tr(x[0]))}</button>`).join(''); acoes.querySelectorAll('button').forEach((b) => { b.onclick = (e) => { e.stopPropagation(); l[+b.dataset.i][1](); }; }); };
    // o sol acabou: dá para parar, ou olhar mais com a própria luz (e o tempo passa)
    const anoitece = () => { modo = 'escolha'; A.sfx('sol-volta', .3); corpo.insertAdjacentHTML('beforeend', `<p class="novo n4-fim">${esc(tr(cfg.fim))}</p>`); depoisDaLuz(); };
    const depoisDaLuz = () => { const l = [[N.basta, perguntas]]; if (vistos.length < cfg.pontos.length) l.unshift([N.acender, () => { modo = 'luz'; conta(); acoes.innerHTML = ''; root.classList.add('luz-propria'); mostra(N.onde); }]); botoes(l); };
    const perguntas = () => { if (acabou) return; acabou = true; modo = 'fim'; r.tempo = r.lidas <= 3 ? 0 : r.lidas <= 5 ? 1 : 2; conta(); root.classList.add('perguntas'); solEl.innerHTML = ''; lista.innerHTML = ''; cfg.pontos.forEach((pt) => { if (!vistos.includes(pt.id)) bts[pt.id][0].remove(); }); pergunta(0); };
    const pergunta = (qi) => {
      const q = cfg.perguntas[qi]; if (!q) return encerra(); let tentou = 0; const ops = mistura(q.opcoes); mostra(N.antes[qi]);
      const des = (fora) => { acoes.innerHTML = `<p class="cm-q">${esc(tr(q.pergunta))}</p>` + ops.filter((o) => !fora.includes(o.id)).map((o) => `<button type="button" class="cta ghost cm-op" data-id="${o.id}">${esc(tr(o.t))}</button>`).join('');
        acoes.querySelectorAll('.cm-op').forEach((b) => { b.onclick = (e) => { e.stopPropagation(); const id = b.dataset.id;
          if (id === q.certa) { acoes.querySelectorAll('button').forEach((x) => { x.disabled = true; }); if (!tentou) r.certas++; A.tone(523, .5, 'sine', .05); A.tone(784, .7, 'sine', .03, .1); c.registrar('campo_' + q.id, tentou ? 'corrigiu' : 'certo'); return prova(q, qi); }
          tentou++; r.erros++; A.tone(196, .6, 'sine', .05); const er = typeof q.errada === 'function' ? q.errada(id) : q.errada, contra = provas(q)[0];
          corpo.innerHTML = `<p class="novo">${c.linkify(tr(er))}</p>` + (contra ? `<p class="novo cm-lembra">${esc(tr(contra.lembra))}</p>` : ''); des(fora.concat(id)); }; }); };
      des([]);
    };
    const provas = (q) => cfg.pontos.filter((pt) => vistos.includes(pt.id) && (q.provas || []).includes(pt.pista));
    const prova = (q, qi) => {
      const certa = q.opcoes.find((o) => o.id === q.certa).t, segue = () => botoes([[N.seguir, () => pergunta(qi + 1)]]);
      if (!provas(q).length) { r.semProva++; corpo.innerHTML = `<p class="novo cm-ok">${esc(tr(certa))}</p><p class="novo cm-lembra">${esc(tr(cfg.semProva))}</p>`; return segue(); }
      corpo.innerHTML = `<p class="novo cm-ok">${esc(tr(certa))}</p>`; const lidos = mistura(cfg.pontos.filter((pt) => vistos.includes(pt.id))); let errou = 0;
      const des = (fora) => { acoes.innerHTML = `<p class="cm-q">${esc(tr(q.porque))}</p>` + lidos.filter((pt) => !fora.includes(pt.id)).map((pt) => `<button type="button" class="cta ghost cm-op cm-prova" data-id="${pt.id}">${esc(tr(pt.rotulo))}</button>`).join('') + `<button type="button" class="cta ghost cm-op cm-naosei" data-id="_">${esc(tr(cfg.naoSei))}</button>`;
        acoes.querySelectorAll('.cm-op').forEach((b) => { b.onclick = (e) => { e.stopPropagation(); const id = b.dataset.id; if (id === '_') { r.semProva++; mostra(cfg.palpite); return segue(); }
          const pt = cfg.pontos.find((x) => x.id === id); if ((q.provas || []).includes(pt.pista)) { if (!errou) r.provas++; A.tone(659, .5, 'sine', .04); mostra(pt.lembra); return segue(); } errou++; A.tone(220, .4, 'sine', .04); mostra(cfg.provaFraca); des(fora.concat(id)); }; }); };
      des([]);
    };
    const encerra = () => { c.registrar('campo', `${r.lidas}/${r.certas}`); resolve(r); };
    conta();
    if (BOT()) { const bot = () => { if (!root.isConnected) return; const q = acoes.querySelector('.cm-q'), l = [...acoes.querySelectorAll('.cm-op')]; if (q && l.length) { const cq = cfg.perguntas.find((x) => l.some((b) => b.dataset.id === x.certa)); const p = cq ? l.find((b) => b.dataset.id === cq.certa) : l.find((b) => { const pt = cfg.pontos.find((y) => y.id === b.dataset.id); return pt && pt.pista; }) || l[l.length - 1]; p.click(); } else if (l.length) l[l.length - 1].click(); else { const b = lista.querySelector('.n4-item:not(.visto)'); b && b.click(); } setTimeout(bot, 60); }; setTimeout(bot, 120); }
  });
}

// ================================================================== O FIO
function fio(root, c) {
  const { A, st, L, tr, esc } = c, V0 = L.jogos.fio, cfg = V0, toque = TOQUE(), tempo = (st.jogos && st.jogos.campo && st.jogos.campo.tempo);
  const frio = tempo === 0 ? -1 : tempo === 2 ? 1 : 0;   // quanto o Aheryn demorou a chegar: mais quente, mais fácil
  const r = { derrotas: 0, bronze: 0, perfeitas: 0, porFase: [0, 0, 0, 0, 0] }; let geral = 0;
  return new Promise((resolve) => {
    root.classList.add('n4f');
    root.innerHTML = `<video class="j5-bg fi-bg" src="${c.vsrc('assets/clip/veias.mp4')}" poster="assets/images/veias-noite.jpg" muted loop playsinline autoplay></video><div class="fi-mesa" style="background-image:url('assets/images/mesa.jpg')"></div><div class="j5-veu"></div>`;
    const T = tela(root);
    root.insertAdjacentHTML('beforeend', `<div class="fi-regioes" aria-hidden="true">${c.U('regioes').slice(1).reverse().map((n) => `<span>${esc(n)}</span>`).join('')}</div><p class="fi-voz" aria-live="polite"></p><div class="fi-palco"></div><p class="n4-dica-f" aria-live="polite"></p>
      <div class="fi-barras"><div class="fi-b fi-prog"><i></i><span>${esc(tr(V0.progT))}</span></div><div class="fi-b fi-tensao"><i></i><span>${esc(tr(V0.tensaoT))}</span></div></div><ol class="fi-fases">${'<li></li>'.repeat(5)}</ol>
      <div class="fi-lampejo x4-lamp" aria-live="polite"><p></p><small class="fi-lamp-seguir">${c.lang === 'en' ? 'tap to go back' : 'toque para voltar'}</small></div>`);
    const $ = (s) => root.querySelector(s), v = $('video'); v && v.play && v.play().catch(() => {});
    const palco = $('.fi-palco'), vozEl = $('.fi-voz'), dica = $('.n4-dica-f'), progEl = $('.fi-prog i'), tensEl = $('.fi-tensao i'), fasesEl = root.querySelectorAll('.fi-fases li'), regioes = root.querySelectorAll('.fi-regioes span'), lamp = $('.fi-lampejo');
    A.abafa(true); let wl = null; acesa().then((x) => { wl = x; });
    let hino = null; const HN = .42, HB = .09;
    (async () => { try { const b = await A.buf('assets/audio/fio-musica.mp3'); if (!b || !A.ctx) return; const s = A.ctx.createBufferSource(); s.buffer = b; s.loop = true; const g = A.ctx.createGain(); g.gain.value = 0; s.connect(g); g.connect(A.master); s.start(); g.gain.linearRampToValueAtTime(A.narr ? HB : HN, A.ctx.currentTime + 3); hino = { s, g, b: null };
      hino.v = setInterval(() => { if (!hino || hino.fim) return; const q = !!(A.narr || lamp.classList.contains('on') || root.classList.contains('escuta')); if (q === hino.b) return; hino.b = q; const t = A.ctx.currentTime; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(q ? HB : HN, t + (q ? .35 : 1.2)); }, 150); } catch (e) {} })();
    const paraHino = () => { if (!hino) return; hino.fim = true; clearInterval(hino.v); const t = A.ctx.currentTime; hino.g.gain.cancelScheduledValues(t); hino.g.gain.setValueAtTime(hino.g.gain.value, t); hino.g.gain.linearRampToValueAtTime(0, t + 1.5); const h = hino; setTimeout(() => { try { h.s.stop(); } catch (e) {} }, 1700); };
    const pz = pensar(root, { alvo: foraBotao });
    const coracao = () => A.sfx('coracao-lento', .35, () => A.batida(.3, true)), choro = () => A.sfx('choro-gup', .5, () => { A.tone(540, .28, 'triangle', .05, 0, .72); A.tone(470, .3, 'triangle', .04, .2, .7); });
    const dizer = (t, voz) => { vozEl.textContent = tr(t); vozEl.classList.remove('on'); void vozEl.offsetWidth; vozEl.classList.add('on'); if (voz) c.narrate(voz, true); };
    const diz = (t) => { const x = t ? tr(t) : ''; if (dica.textContent !== x) dica.textContent = x; };
    const lampejo = (img, txt, som) => new Promise((ok) => { lamp.style.backgroundImage = `url('assets/images/${img}.jpg')`; lamp.querySelector('p').textContent = tr(typeof txt === 'function' ? txt(st) : txt); lamp.classList.add('on'); A.sfx(som, .6, () => A.tone(98, 1.4, 'sawtooth', .04, 0, .5));
      const fecha = (e) => { if (e) e.stopPropagation(); lamp.removeEventListener('click', fecha); document.removeEventListener('keydown', tk, true); lamp.classList.remove('on'); setTimeout(ok, 450); }, tk = (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); fecha(); } };
      if (BOT()) setTimeout(fecha, 60); else setTimeout(() => { lamp.addEventListener('click', fecha); document.addEventListener('keydown', tk, true); }, 900); });

    // ---- a brasa, desenhada no meio da tela
    const G = { t: 0, br: 1, puxa: 0, fag: [], anel: null, faixa: null, luz: .3, some: false };
    const brasa = () => {
      const { g, w, h } = T, cx = w / 2, cy = h * .5, R = Math.min(w, h); g.clearRect(0, 0, w, h); if (G.some) return;
      const tr0 = G.treme || 0, x = cx + (Math.random() - .5) * tr0 * 8, y = cy; g.globalCompositeOperation = 'lighter';
      // o fio
      const fx = (yy) => cx + Math.sin(yy * .012 + G.t * 1.7) * (3 + (1 - G.br) * 9) + (Math.random() - .5) * tr0 * 5; const esp = 1.2 + G.puxa * 2;
      [[esp * 5, .10], [esp * 2, .28], [esp, .85]].forEach(([lw, a]) => { g.strokeStyle = `rgba(255,216,140,${a * (.35 + G.br * .65)})`; g.lineWidth = lw; g.beginPath(); const y0 = h * (h > w ? .19 : .16), y1 = h - (h < 480 ? 62 : 84); g.moveTo(fx(y0), y0); for (let yy = y0 + 12; yy <= y1; yy += 14) g.lineTo(fx(yy), yy); g.stroke(); });
      // a faixa: dois anéis; a luz é o anel do meio
      if (G.faixa) { const [lo, hi] = G.faixa, rr = (q) => R * (.07 + q * .32), ok = G.luz >= lo && G.luz <= hi; g.strokeStyle = ok ? 'rgba(255,214,140,.20)' : 'rgba(200,170,130,.12)'; g.lineWidth = rr(hi) - rr(lo); g.beginPath(); g.arc(cx, cy, (rr(hi) + rr(lo)) / 2, 0, 7); g.stroke();
        g.strokeStyle = 'rgba(255,226,170,.5)'; g.lineWidth = 1; [lo, hi].forEach((q) => { g.beginPath(); g.arc(cx, cy, rr(q), 0, 7); g.stroke(); }); g.strokeStyle = ok ? 'rgba(255,240,205,.98)' : 'rgba(236,120,90,.95)'; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, Math.max(4, rr(G.luz)), 0, 7); g.stroke(); }
      // o anel que fecha
      if (G.anel != null) { const alvo = R * .13, ra = alvo + (1 - G.anel) * R * .30, q = clamp(G.anel, 0, 1); g.strokeStyle = 'rgba(241,182,80,.9)'; g.lineWidth = 2.5; g.beginPath(); g.arc(cx, cy, alvo, 0, 7); g.stroke(); g.strokeStyle = G.mal ? 'rgba(236,110,85,.95)' : `rgba(255,240,205,${.25 + q * .75})`; g.lineWidth = 2 + q * 2.5; g.beginPath(); g.arc(cx, cy, Math.max(alvo * .55, ra), 0, 7); g.stroke(); }
      const rb = R * (.045 + G.br * .035) * (1 + Math.sin(G.t * 5) * .06 + G.puxa * .15), gb = g.createRadialGradient(x, y, 0, x, y, rb * 3.4); gb.addColorStop(0, `rgba(255,250,225,${.35 + G.br * .65})`); gb.addColorStop(.18, `rgba(255,205,110,${.3 + G.br * .6})`); gb.addColorStop(.5, `rgba(232,110,40,${.08 + G.br * .24})`); gb.addColorStop(1, 'rgba(160,50,10,0)'); g.fillStyle = gb; g.beginPath(); g.arc(x, y, rb * 3.4, 0, 7); g.fill();
      G.fag = G.fag.filter((f) => f.v > 0); G.fag.forEach((f) => { g.fillStyle = `rgba(255,${150 + f.v * 80},90,${f.v})`; g.beginPath(); g.arc(f.x, f.y, 1.8, 0, 7); g.fill(); }); g.globalCompositeOperation = 'source-over';
    };
    const fagulha = (n) => { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, s = 40 + Math.random() * 120; G.fag.push({ x: T.w / 2, y: T.h / 2, vx: Math.cos(a) * s, vy: Math.sin(a) * s, v: 1 }); } };

    // ---- uma fase: true (passou) ou false (a brasa escorregou)
    const fase = (k, ajuda) => new Promise((acaba) => {
      const F = cfg.fases[k]; fasesEl.forEach((li, i) => { li.className = i < k ? 'feita' : i === k ? 'agora' : ''; }); palco.innerHTML = ''; root.dataset.fase = F.id; diz('');
      let prog = 0, tens = frio > 0 ? .8 : 1, last = performance.now(), fim = false, pausa = false, cor = 0; const limpa = []; Object.assign(G, { t: 0, br: 1, puxa: 0, anel: null, faixa: null, some: false, treme: 0, mal: false });
      const larga = 1 + .12 * ajuda - .17 * frio + (toque ? .24 : 0);
      const barras = () => { progEl.style.width = clamp(prog, 0, 1) * 100 + '%'; tensEl.style.width = clamp(tens, 0, 1) * 100 + '%'; geral = k + clamp(prog, 0, 1); const n = Math.floor(clamp(geral / 5, 0, 1) * regioes.length); regioes.forEach((s, i) => s.classList.toggle('apagou', i < n)); };
      const perde = (q) => { tens -= q * (frio > 0 ? 1.12 : frio < 0 ? .85 : 1); G.treme = 1; fagulha(14); A.hiss(.3, 3000, 2, .06, 0); root.classList.remove('dor'); void root.offsetWidth; root.classList.add('dor'); };
      const sai = (ok) => { if (fim) return; fim = true; limpa.forEach((f) => f()); palco.innerHTML = ''; root.classList.remove('na-mesa', 'ok', 'escuta'); delete root.dataset.fase; root._e = null; acaba(ok); };
      let passo = () => {};
      // ----- 1 · sustentar: a luz (o anel claro) fica entre os dois anéis
      if (F.id === 'puxar') {
        let Lz = .3, vel = 0, tranco = 5, desvio = 0; const centro = (t) => clamp(.5 + Math.sin(t * .75) * .15 + Math.sin(t * .31 + 1) * .06 + desvio, .22, .78), lg = Math.min(.44, .215 * larga);
        passo = (dt) => { const cc = centro(G.t), s = BOT() ? Lz < cc : pz.segura; vel = clamp(vel + (s ? 1.5 : -1.35) * dt, -.8, .8) * Math.pow(.25, dt); Lz = clamp(Lz + vel * dt, 0, 1); if (Lz <= 0 || Lz >= 1) vel *= -.2; if (BOT()) Lz = cc;
          if (G.t > tranco) { tranco = G.t + 4.5 + Math.random() * 2; desvio = (Math.random() < .5 ? -1 : 1) * .13; G.treme = .8; coracao(); } desvio *= Math.pow(.55, dt);
          const ok = Math.abs(Lz - cc) <= lg / 2; G.faixa = [cc - lg / 2, cc + lg / 2]; G.luz = Lz; G.puxa = Lz; root.classList.toggle('ok', ok); pz.brilho(Lz); ok ? prog += dt / 15 : tens -= dt * .1; root._e = () => ({ f: 'puxar', lz: Lz, vel, cc }); };
      }
      // ----- 2 · repetir: a música mostra os sinais, o Aheryn continua o verso
      if (F.id === 'hino') {
        G.some = true; const NOTA = [392, 440, 523.25, 587.33, 659.25, 783.99], n0 = [3, 4, 5].map((n) => Math.max(3, n - (ajuda >= 2 ? 1 : 0))); let verso = 0, seq = [], i = 0, vez = false; root.classList.add('escuta');
        palco.innerHTML = `<div class="n4-roda">${[1, 2, 3, 4, 5, 6].map((n, q) => { const a = -Math.PI / 2 + q * Math.PI / 3; return `<button type="button" class="n4-gl" data-i="${q}" aria-label="${n}" style="left:${50 + Math.cos(a) * 38}%;top:${50 + Math.sin(a) * 38}%"><img src="assets/images/glifos/glifo-${n}.png" alt=""><small>${n}</small></button>`; }).join('')}<div class="n4-meio"></div></div>`;
        const gl = [...palco.querySelectorAll('.n4-gl')], meio = palco.querySelector('.n4-meio'), dur = (toque ? .72 : .62) + ajuda * .1; let fila = [];
        const toca = (q, cls) => { gl[q].classList.remove('luz', 'bronze', 'erro'); void gl[q].offsetWidth; gl[q].classList.add(cls); fila.push([G.t + dur * .8, () => gl[q].classList.remove(cls)]); if (cls === 'bronze') A.sfx('bronze-toque', .5, () => A.tone(90, .6, 'square', .05, 0, .6)); else { A.tone(NOTA[q], .7, 'sine', .07); A.tone(NOTA[q] * 2, .5, 'triangle', .018); } };
        const mostra = () => { vez = false; i = 0; root.classList.remove('minha'); diz(cfg.ouve); let t = G.t + .9; seq.forEach((s) => { fila.push([t, () => toca(s.q, s.bronze ? 'bronze' : 'luz')]); t += dur * 1.12; }); fila.push([t + .15, () => { vez = true; root.classList.add('minha'); diz(cfg.continua); }]); };
        const novo = () => { seq = []; let ant = -1; for (let n = 0; n < n0[verso]; n++) { let q; do q = Math.floor(Math.random() * 6); while (q === ant); ant = q; seq.push({ q }); } if (verso > 0) { const p = 1 + Math.floor(Math.random() * (seq.length - 1)); let q; do q = Math.floor(Math.random() * 6); while (q === seq[p - 1].q || q === seq[p].q); seq.splice(p, 0, { q, bronze: true }); } meio.innerHTML = [0, 1, 2].map((x) => `<i class="${x < verso ? 'on' : ''}"></i>`).join(''); mostra(); };
        const certos = () => seq.filter((s) => !s.bronze);
        const clica = (q) => { if (!vez || fim || pausa || PAUSA()) return; if (q === certos()[i].q) { toca(q, 'luz'); i++; r.perfeitas++; prog += 1 / n0.reduce((a, b) => a + b, 0); if (i >= certos().length) { vez = false; verso++; root.classList.remove('minha'); prog = verso / 3; if (verso < 3) fila.push([G.t + 1, novo]); } }
          else { toca(q, 'erro'); if (seq.some((s) => s.bronze && s.q === q)) { r.bronze++; } perde(.24); vez = false; prog = verso / 3; fila.push([G.t + .7, mostra]); } };
        gl.forEach((b, q) => { b.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); clica(q); }); b.addEventListener('click', (e) => { e.stopPropagation(); if (e.detail === 0) clica(q); }); });
        const tk = (e) => { if (/^[1-6]$/.test(e.key) && !e.repeat) clica(+e.key - 1); }; addEventListener('keydown', tk); limpa.push(() => removeEventListener('keydown', tk));
        let botT = 0; passo = (dt) => { if (!seq.length) novo(); const p = fila.filter((x) => x[0] <= G.t); fila = fila.filter((x) => x[0] > G.t); p.forEach((x) => x[1]()); if (vez) tens -= dt * .012; if (BOT() && vez && G.t > botT) { botT = G.t + .15; clica(certos()[i].q); } root._e = () => ({ f: 'hino', vez, i, certos: certos().map((s) => s.q), n: seq.length, verso }); };
      }
      // ----- 3 · ceder: segurar entre um choro e outro, soltar no choro
      if (F.id === 'ceder') {
        let bate = 2.4, per = 2.2, seg0 = -1, solto = false; const jan = .165 * larga;
        const soltou = () => { if (fim || solto || pausa) return; const d = G.t - bate; if (seg0 < 0) return; if (Math.abs(d) <= jan) { solto = true; prog += 1 / 8; if (Math.abs(d) < jan * .4) r.perfeitas++; fagulha(5); diz(''); A.tone(523, .4, 'sine', .05); } else if (d < -jan && G.t - seg0 > .35) { solto = true; perde(.07); diz(cfg.cedo); } seg0 = -1; };
        const up = () => { if (pz.segura) return; soltou(); }; root._solta = soltou; addEventListener('pointerup', up); const ku = (e) => { if (e.code === 'Space') soltou(); }; addEventListener('keyup', ku); limpa.push(() => { removeEventListener('pointerup', up); removeEventListener('keyup', ku); });
        let chorou = false; passo = () => { if (pz.segura || BOT()) { if (seg0 < 0 && !solto) seg0 = G.t; } G.puxa = pz.segura ? 1 : 0; G.anel = clamp(1 - (bate - G.t) / per, 0, 1.05); G.mal = false;
          if (G.t >= bate && !chorou) { chorou = true; choro(); if (BOT()) soltou(); } if (G.t > bate + jan) { if (!solto) { perde(seg0 >= 0 ? .1 : .07); diz(seg0 >= 0 ? cfg.solte : cfg.segure); } per = 1.7 + Math.random() * .7; bate = G.t + per; solto = false; chorou = false; seg0 = pz.segura ? G.t : -1; } root._e = () => ({ f: 'ceder', falta: bate - G.t, per, solto, espera: seg0 < 0 }); };
      }
      // ----- 4 · seguir: de quem é cada fio que desce da mesa
      if (F.id === 'mesa') {
        G.some = true; root.classList.add('na-mesa'); const S = [['aelith', '50% 0'], ['korath', '47% 0'], ['thrym', '50% 0'], ['vespera', '71% 0']];
        palco.innerHTML = `<div class="n4-figs">${S.map(([n, p], i) => `<button type="button" class="n4-fig${i > 1 ? ' morta' : ''}" data-i="${i}"><i style="background-image:url('assets/images/vontade-${n}.jpg');background-position:${p}"></i><span>${esc(tr(cfg.nomes[i]))}</span></button>`).join('')}</div>`;
        const fg = [...palco.querySelectorAll('.n4-fig')]; let rodada = 0, luz = 0, alvo = 0, linhas = [], trava = 1.2;
        const perm = () => { const a = [0, 1, 2, 3]; for (let i = 3; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
        const nova = () => { const niveis = ajuda >= 2 ? 1 : [1, 2, 2][rodada], ps = [[0, 1, 2, 3]]; for (let i = 0; i <= niveis; i++) { let p; do p = perm(); while (p.filter((x, j) => x === ps[ps.length - 1][j]).length > 1); ps.push(p); } linhas = S.map((_, i) => ps.map((p) => p[i])); alvo = cfg.rodadas[rodada].dono; luz = 0; diz(cfg.rodadas[rodada].pede); };
        const clica = (i) => { if (fim || pausa || trava > G.t || PAUSA()) return; if (i === alvo) { fg[i].classList.add('ok'); A.tone(523, .6, 'sine', .05); A.tone(784, .8, 'sine', .035, .1); r.perfeitas++; luz = 1; prog = (rodada + 1) / 3; const R = cfg.rodadas[rodada]; pausa = true; barras(); desMesa();
            setTimeout(async () => { if (R.lampejo) await lampejo(R.lampejo, R.txt, R.som); fg[i].classList.remove('ok'); rodada++; pausa = false; last = performance.now(); trava = G.t + .5; if (rodada < 3) nova(); else sai(true); }, BOT() ? 30 : 900); }
          else { fg[i].classList.add('erro'); setTimeout(() => fg[i].classList.remove('erro'), 500); perde(.24); trava = G.t + .7; } };
        fg.forEach((b, i) => { b.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); clica(i); }); b.addEventListener('click', (e) => { e.stopPropagation(); if (e.detail === 0) clica(i); }); });
        const tk = (e) => { if (/^[1-4]$/.test(e.key)) clica(+e.key - 1); }; addEventListener('keydown', tk); limpa.push(() => removeEventListener('keydown', tk));
        const desMesa = () => { const { g, w, h } = T, rc = root.getBoundingClientRect(), b0 = fg.map((b) => { const q = b.getBoundingClientRect(); return { x: q.left - rc.left + q.width / 2, y: q.bottom - rc.top + 4 }; }), y0 = Math.max(...b0.map((q) => q.y)), y1 = h - (h < 480 ? 92 : 150), X = (i) => b0[i].x; g.clearRect(0, 0, w, h);
          const cam = (l, s) => { const n = l.length - 1, q = clamp(s, 0, .9999) * n, a = Math.floor(q), f = q - a, e = f * f * (3 - 2 * f); return [lerp(X(l[a]), X(l[a + 1]), e), lerp(y0, y1, s)]; };
          linhas.forEach((l, i) => { const morta = i > 1; [[7, .05], [2.4, morta ? .5 : .72]].forEach(([lw, a]) => { g.strokeStyle = `rgba(${morta ? '205,190,170' : '255,208,125'},${a})`; g.lineWidth = lw; g.beginPath(); for (let q = 0; q <= 60; q++) { const [x, y] = cam(l, q / 60); q ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); });
            const [ex, ey] = cam(l, 1), meu = i === alvo; g.fillStyle = meu ? '#ffdf9a' : 'rgba(190,175,150,.45)'; g.beginPath(); g.arc(ex, ey, meu ? 7 + Math.sin(G.t * 5) * 1.5 : 3.5, 0, 7); g.fill(); if (meu) { const q = g.createRadialGradient(ex, ey, 0, ex, ey, 34); q.addColorStop(0, 'rgba(255,190,90,.75)'); q.addColorStop(1, 'rgba(255,140,40,0)'); g.fillStyle = q; g.beginPath(); g.arc(ex, ey, 34, 0, 7); g.fill(); } });
          if (luz > 0) { g.globalCompositeOperation = 'lighter'; g.strokeStyle = 'rgba(255,244,210,.95)'; g.lineWidth = 4; g.beginPath(); for (let q = 0; q <= 60; q++) { const [x, y] = cam(linhas[alvo], 1 - q / 60 * luz); q ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.globalCompositeOperation = 'source-over'; } };
        passo = (dt) => { if (!linhas.length) nova(); if (pz.segura) { luz = Math.min(1, luz + dt / 2.6); tens -= dt * .11; } else luz = Math.max(0, luz - dt * .9); tens -= dt * .004; desMesa(); if (BOT() && G.t > trava) clica(alvo); root._e = () => ({ f: 'mesa', alvo, luz, rodada, livre: trava <= G.t }); };
      }
      // ----- 5 · puxar de volta: a coisa grande puxa o fio; puxar entre um puxão e outro
      if (F.id === 'pulso') {
        let vem = 2.6, dur = 1.25, ultimo = false, seg0 = false, dado = false; const jan = .24 * larga;
        const final = () => { ultimo = true; prog = 1; vem = G.t + 2.6; dur = 2.6; dado = false; dizer(F.voz); diz(cfg.final); };
        const fimBom = () => { pausa = true; fagulha(60); A.sfx('kronk-grrum', .9, () => A.tone(55, .9, 'sawtooth', .08, 0, .7)); dizer(V0.grrum); diz(''); G.anel = null; const f = (n) => { if (fim) return; G.t += .016; G.fag.forEach((q) => { q.x += q.vx * .02; q.y += q.vy * .02; q.v -= .012; }); G.br = Math.min(1.4, G.br + .01); brasa(); requestAnimationFrame(f); }; f(); setTimeout(() => sai(true), BOT() ? 30 : 1400); };
        const soltou = () => { if (!ultimo || fim || pausa || !seg0) return; seg0 = false; const d = Math.abs(G.t - vem); if (d <= jan) fimBom(); else { perde(.08); vem = G.t + 2.6; } };
        const up = () => { if (!pz.segura) soltou(); }; root._solta = soltou; addEventListener('pointerup', up); const ku = (e) => { if (e.code === 'Space') soltou(); }; addEventListener('keyup', ku); limpa.push(() => { removeEventListener('pointerup', up); removeEventListener('keyup', ku); });
        passo = (dt) => { const s = BOT() ? (ultimo || vem - G.t > .25) : pz.segura; if (s) seg0 = true; G.puxa = s ? 1 : 0; const f = vem - G.t; G.anel = f < dur ? clamp(1 - f / dur, 0, 1) : null; G.mal = !ultimo; pz.brilho(s ? .8 : .2);
          if (!ultimo) { if (s) prog += dt / 10.5; else { prog = Math.max(0, prog - dt * .01); tens -= dt * .03; }
            if (f < dur && !dado) { dado = true; A.tone(48, dur, 'sawtooth', .05, 0, 1.6); } if (f <= 0) { G.treme = 1; A.sfx('coracao-lento', .5, () => A.batida(.7, true)); if (s) { perde(.3); diz(cfg.solta5); } else { diz(''); fagulha(4); r.perfeitas++; } vem = G.t + 2 + Math.random() * 1.9; dado = false; } if (prog >= 1) final(); }
          else if (BOT() && f <= 0) fimBom(); else if (f < -jan) { perde(.08); vem = G.t + 2.6; }
          root._e = () => ({ f: ultimo ? 'ultimo' : 'pulso', falta: vem - G.t, dur }); };
      }
      const loop = (now) => { if (fim || !root.isConnected) return; if (PAUSA() || pausa) { last = now; return requestAnimationFrame(loop); }
        const dt = Math.min(.05, (now - last) / 1000) * rapido(); last = now; G.t += dt; G.treme = Math.max(0, (G.treme || 0) - dt * 2.5); G.br = lerp(G.br, clamp(tens, 0, 1), Math.min(1, dt * 4)); G.fag.forEach((q) => { q.x += q.vx * dt; q.y += q.vy * dt; q.v -= dt * 1.3; });
        if (F.id !== 'hino' && G.t > cor) { cor = G.t + 1.5; F.id !== 'pulso' && coracao(); } passo(dt); if (F.id !== 'mesa') brasa(); barras(); if (tens <= 0) return sai(false); if (prog >= 1 && !['mesa', 'pulso'].includes(F.id)) { if (F.id === 'hino') { pausa = true; setTimeout(() => sai(true), BOT() ? 20 : 900); return; } return sai(true); } requestAnimationFrame(loop); };
      barras(); c.gestoT(root, ['hino', 'mesa'].includes(F.id) ? 'tocar' : 'segurar', F.titulo, F.sub); if (F.id !== 'pulso') dizer(V0.fases[k].voz, 'fio-' + (k + 1));
      requestAnimationFrame((n) => { last = n; requestAnimationFrame(loop); });
    });
    (async () => {
      for (let k = Math.max(0, +(window.__FIO_FASE || 0)); k < 5; k++) { let falhas = 0; for (;;) { if (await fase(k, Math.min(3, falhas))) break; falhas++; r.derrotas++; r.porFase[k]++; c.registrar('fio_falha', cfg.fases[k].id); T.g.clearRect(0, 0, T.w, T.h); await queda(root, c, V0.falha, V0.tentar, 'fio-falha'); } fasesEl[k].className = 'feita'; }
      pz.fim(); paraHino(); T.fim(); T.g.clearRect(0, 0, T.w, T.h); root.classList.add('rompe'); wl && wl.release && wl.release().catch(() => {}); regioes.forEach((s) => s.classList.add('apagou'));
      A.sfx('fio-rompe', .8, () => A.tone(1568, 1.6, 'sine', .05, 0, .4)); setTimeout(() => A.sfx('kronk-respira', .7, () => A.batida(.6, true)), 1400); c.registrar('fio', String(r.derrotas));
      setTimeout(() => { A.abafa(false); resolve(r); }, BOT() ? 100 : 3800);
    })();
  });
}
window.JOGOS9 = { compasso, campo, fio };
})();
