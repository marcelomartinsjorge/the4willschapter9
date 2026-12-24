/* Cap. IX · CENAS VIVAS (v4.6). Peça separada: para tirar, apague este arquivo, o cenas9.css e as linhas deles no index.html.
   vela    · a03, se ele se deita no barco: apagar as linhas de luz com o navio por cima
   apagar  · d03: a cidade se apaga enquanto o jogador fica escondido
   respira · antes da e06: o peito do Kronk debaixo do dedo
   Regras: nada é gravado como acerto ou erro · "Pular" sempre à vista · não repete para quem volta · se algo falhar, o texto abre direto. */
(() => {
'use strict';
const IMG = 'assets/images/', SFX = 'assets/audio/sfx/';
const calma = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const emPe = () => innerHeight > innerWidth;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const suave = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const carrega = (nome) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = IMG + nome; });
const prazo = (p, ms) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error('demorou')), ms))]);
const cache = {};
const imagens = (l) => Promise.all(l.map((n) => (cache[n] = cache[n] || carrega(n).catch((e) => { delete cache[n]; throw e; }))));

// ---- a moldura comum: camada por cima de tudo, dedo/mouse/Espaço, Pular, som próprio, desmonte
function palco(c, id) {
  const { A, tr, L } = c, tx = L.cenas[id], el = document.createElement('section');
  el.id = 'cena9'; el.className = id; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', tr(tx.dica));
  el.innerHTML = `<div class="c9-tela"></div><p class="c9-frase"></p><p class="c9-dica"></p><button type="button" class="c9-pular">${c.esc(tr(L.cenas.pular))}</button><i class="c9-dedo"></i><div class="c9-preto"></div>`;
  document.body.appendChild(el); document.body.classList.add('cena-on');
  const q = (s) => el.querySelector(s), S = { el, tela: q('.c9-tela'), frase: q('.c9-frase'), dica: q('.c9-dica'), preto: q('.c9-preto'), dedo: q('.c9-dedo'), seg: false, x: 0, y: 0, tocou: false, vivo: true, tarefas: [], sons: [] };
  let raf = 0, ult = performance.now(), acaba;
  S.fim = new Promise((ok) => { acaba = ok; });
  S.quadro = null;
  const roda = (agora) => { const dt = Math.min(.4, (agora - ult) / 1000); ult = agora; if (S.quadro && S.vivo) try { S.quadro(dt); } catch (e) { console.error(e); S.sai(true); } if (S.vivo) raf = requestAnimationFrame(roda); };
  raf = requestAnimationFrame(roda);
  S.depois = (fn, ms) => S.tarefas.push(setTimeout(() => S.vivo && fn(), ms));
  S.mostraDica = (t) => { S.dica.textContent = t ? tr(t) : ''; S.dica.classList.toggle('on', !!t); };
  S.toca = async (nome, o = {}) => { if (!A.ctx) return null; const b = await A.buf(SFX + nome + '.mp3'); if (!b || !S.vivo) return null;
    const s = A.ctx.createBufferSource(), g = A.ctx.createGain(); s.buffer = b; s.loop = !!o.loop; if (o.rate) s.playbackRate.value = o.rate; g.gain.value = o.loop ? 0 : (o.v == null ? .7 : o.v);
    if (o.loop) { s.loopStart = .06; s.loopEnd = Math.max(.2, b.duration - .06); }
    let fil = null; if (o.corte) { fil = A.ctx.createBiquadFilter(); fil.type = 'lowpass'; fil.frequency.value = o.corte; s.connect(fil); fil.connect(g); } else s.connect(g);
    g.connect(A.master); s.start(0, o.desde || 0); const h = { s, g, fil, vol: (v, t = .4) => g.gain.setTargetAtTime(v, A.ctx.currentTime, t) }; S.sons.push(h); return h; };
  S.cama = (v, t = .5) => { if (!A.ctx) return; const n = A.ctx.currentTime; A.bed.gain.cancelScheduledValues(n); A.bed.gain.setTargetAtTime(v, n, t); };
  S.vibra = (p) => { if (navigator.vibrate) try { navigator.vibrate(p); } catch (e) {} };
  S.sai = (ja) => { if (!S.vivo) return; S.vivo = false; cancelAnimationFrame(raf); S.tarefas.forEach(clearTimeout); S.sons.forEach((h) => { try { h.vol(0, .15); setTimeout(() => { try { h.s.stop(); } catch (e) {} }, 900); } catch (e) {} });
    removeEventListener('keydown', kd, true); removeEventListener('keyup', ku, true); removeEventListener('blur', solta); removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
    if (ja) A.stopNarr(); S.cama(1, .8); document.body.classList.remove('cena-on'); acaba(!!ja);
    // a respiração termina numa página nova: a moldura espera o fundo dela assentar antes de abrir
    const espera = id === 'respira' ? 1300 : 0; el.style.pointerEvents = 'none'; setTimeout(() => { el.classList.add('sai'); setTimeout(() => el.remove(), ja ? 400 : 1300); }, espera); };
  const pega = (x, y) => { S.seg = true; S.tocou = true; S.x = x; S.y = y; S.poeDedo(); S.dedo.classList.add('on'); S.pegou && S.pegou(); };
  const solta = () => { if (!S.seg) return; S.seg = false; S.dedo.classList.remove('on'); S.soltou && S.soltou(); };
  S.poeDedo = () => { S.dedo.style.transform = `translate(${S.x}px,${S.y}px)`; };
  const up = () => solta();
  el.addEventListener('pointerdown', (e) => { if (e.target.closest('.c9-pular')) return; e.preventDefault(); pega(e.clientX, e.clientY); });
  el.addEventListener('pointermove', (e) => { if (!S.seg) return; S.x = e.clientX; S.y = e.clientY; S.poeDedo(); S.moveu && S.moveu(); });
  addEventListener('pointerup', up); addEventListener('pointercancel', up); addEventListener('blur', solta);
  el.addEventListener('contextmenu', (e) => e.preventDefault()); el.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
  const kd = (e) => { if (e.key === 'Tab') { e.preventDefault(); q('.c9-pular').focus(); return; } e.stopPropagation();
    if (e.key === 'Escape') { S.sai(true); return; } const pulando = document.activeElement === q('.c9-pular');
    if (pulando && (e.key === 'Enter' || e.key === ' ')) return;
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat && !S.seg) pega(innerWidth / 2, innerHeight * (id === 'vela' ? .1 : .62)); }
    if (e.key === 'ArrowDown') { e.preventDefault(); S.tecla && S.tecla(); } };
  const ku = (e) => { if (e.key === ' ' || e.key === 'Enter') { e.stopPropagation(); solta(); } };
  addEventListener('keydown', kd, true); addEventListener('keyup', ku, true);
  q('.c9-pular').onclick = () => S.sai(true);
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('on')));
  return S;
}
const mouse = () => matchMedia('(pointer: fine)').matches;

// ================================================================ a noite do Apagar
async function apagar(c) {
  // acesa · meio (a mesma imagem com as luzes mortas, que encaixa prédio a prédio) · apagada (a noite inteira, no fim)
  const [acesa, apagada, noite] = await prazo(imagens(['cena-cidade-acesa.jpg', 'cena-cidade-meio.jpg', 'cena-cidade-apagada.jpg']), 7000), S = palco(c, 'apagar'), tx = c.L.cenas.apagar, A = c.A;
  const W = Math.min(1680, Math.max(1100, Math.round(innerWidth * 1.9))), H = Math.round(W * acesa.height / acesa.width), cv = document.createElement('canvas'); cv.width = W; cv.height = H; cv.className = 'c9-cidade'; const g = cv.getContext('2d');
  S.tela.appendChild(cv); const fim = noite.cloneNode(); fim.className = 'c9-cidade fim'; fim.alt = ''; fim.draggable = false; S.tela.appendChild(fim); const veias = document.createElement('div'); veias.className = 'c9-veias'; S.tela.appendChild(veias);
  // cada bairro tem a sua hora: mais cedo no centro, mais tarde no muro
  const mw = 210, mh = 117, m = document.createElement('canvas'); m.width = mw; m.height = mh; const mg = m.getContext('2d'), px = mg.createImageData(mw, mh), hora = new Float32Array(mw * mh);
  const sem = []; let sd = 11; const rnd = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; }; for (let i = 0; i < 260; i++) sem.push([rnd() * mw, mh * (.12 + rnd() * .68), rnd()]);
  for (let y = 0; y < mh; y++) for (let x = 0; x < mw; x++) { let b = 1e9, s = null; for (const k of sem) { const dx = x - k[0], dy = (y - k[1]) * 1.7, d = dx * dx + dy * dy; if (d < b) { b = d; s = k; } }
    const ex = (s[0] / mw - .5) / .46, cast = Math.abs(x / mw - .5) < .1 && y / mh < .37, ey = (s[1] / mh - .42) / .17; if (cast) { hora[y * mw + x] = .02 + (y / mh < .29 ? 0 : .04); continue; } ; hora[y * mw + x] = clamp(Math.sqrt(ex * ex + ey * ey) * .78 + (s[2] - .5) * .2, 0, .97); }
  const luzes = document.createElement('canvas'); luzes.width = W; luzes.height = H; const lg = luzes.getContext('2d');
  let desenhado = -1, t = 0, p = 0, luz = 0, fase = 'chega';
  const pinta = () => { for (let i = 0; i < hora.length; i++) px.data[i * 4 + 3] = 255 * clamp((hora[i] * 1.02 + .06 - p * 1.12) / .045); mg.putImageData(px, 0, 0);
    lg.globalCompositeOperation = 'copy'; lg.drawImage(m, 0, 0, W, H); lg.globalCompositeOperation = 'source-in'; lg.drawImage(acesa, 0, 0, W, H); g.globalCompositeOperation = 'copy'; g.drawImage(apagada, 0, 0, W, H); g.globalCompositeOperation = 'source-over'; g.drawImage(luzes, 0, 0); desenhado = p; };
  pinta();
  // o zumbido das torres, em camadas: cada parte da cidade que apaga leva uma
  const camadas = []; [[1, .34, .28], [1.26, .2, .5], [.75, .3, .72], [1.5, .13, .9]].forEach(([r, v, fim], i) => S.toca('zumbido-torres', { loop: true, rate: r, desde: i * .9 }).then((h) => h && camadas.push({ h, v, fim })));
  let passos = null; S.toca('tacets-areia', { loop: true, corte: 900 }).then((h) => { passos = h; });
  S.cama(0, .8);
  S.frase.textContent = c.tr(tx.frase); S.depois(() => S.frase.classList.add('on'), 700); S.depois(() => { if (A.ctx && A.on) A.narrate('assets/audio/voz/d03-crista-a.mp3'); }, 900);
  S.depois(() => { fase = 'espera'; S.frase.classList.remove('on'); S.mostraDica(mouse() ? tx.dicaPc : tx.dica); }, 8600);
  let soltoT = 0, fimT = 0;
  S.pegou = () => { if (fase === 'chega') return; S.mostraDica(null); if (fase === 'espera') fase = 'esconde'; };
  S.soltou = () => { if (fase === 'esconde') soltoT = 0; };
  S.quadro = (dt) => { t += dt;
    const escondido = S.seg && fase !== 'chega'; if (S.seg && fase === 'espera') S.pegou();
    const alvo = fase === 'chega' ? suave((t - 4.5) / 3.5) * .85 : (fase === 'escuro' ? 0 : escondido ? .06 : 1); luz += (alvo - luz) * Math.min(1, dt * (escondido ? 2.6 : 1.8)); veias.style.opacity = (luz * (calma() ? 1 : .92 + .08 * Math.sin(t * 2.2))).toFixed(3);
    if (fase === 'esconde') { if (escondido) { p = Math.min(1, p + dt / 14); soltoT = 0; } else { soltoT += dt; if (soltoT > 1.6) S.mostraDica(mouse() ? tx.dicaPc : tx.dica); }
      if (Math.abs(p - desenhado) > .006) pinta();
      if (p >= 1) { pinta(); fase = 'escuro'; fim.classList.add('on'); S.mostraDica(null); S.vibra(30); } }
    if (Math.floor(t * 4) !== Math.floor((t - dt) * 4)) { camadas.forEach((k) => k.h.vol(t < .8 ? 0 : k.v * suave((k.fim - p) / .16), .35)); if (passos) passos.vol(fase === 'esconde' && !escondido ? Math.min(.5, soltoT * .16) : 0, .4); }
    if (!calma()) { const z = (1 + p * .05).toFixed(4); cv.style.setProperty('--z', z); fim.style.setProperty('--z', z); }
    if (fase === 'escuro') { fimT += dt; if (fimT > 3 && (!S.seg || fimT > 6)) S.sai(false); } };
  return S.fim;
}

// ================================================================ a primeira respiração
async function respira(c) {
  await prazo(imagens(['kronk-respira.jpg', 'cena-kronk-frio.jpg']), 7000); const S = palco(c, 'respira'), tx = c.L.cenas.respira, A = c.A;
  S.preto.classList.add('cheio');
  S.tela.innerHTML = '<div class="c9-corpo"><div class="k frio"></div><div class="k quente"></div><div class="k peito"><div class="frio"></div><div class="quente"></div></div></div>';
  const corpo = S.tela.firstChild, quentes = corpo.querySelectorAll('.quente'), peito = corpo.querySelector('.peito');
  S.cama(0, .12); let t = 0, fase = 'preto', f = 0, cor = 0, choros = 0;
  const chora = () => { if (fase === 'espera') { S.toca('choro-gup', { v: .5, corte: 480 }); choros++; S.depois(chora, 4600); } };
  S.depois(() => { fase = 'espera'; S.preto.classList.remove('cheio'); chora(); }, 1500); S.depois(() => { if (fase === 'espera') S.mostraDica(mouse() ? tx.dicaPc : tx.dica); }, 3400);
  const nada = () => { if (fase !== 'espera') return; fase = 'nada'; f = 0; S.mostraDica(null); };
  S.pegou = nada; S.depois(nada, 11500);
  // o tempo da voz gravada: sobe (1,9 a 3,4 s), desce (3,9 a 4,4), sobe (4,9 a 5,5)
  const ar = (x) => (x < 1.7 ? 0 : x < 3.5 ? suave((x - 1.7) / 1.8) : x < 4.9 ? 1 - suave((x - 3.7) / 1.1) : suave((x - 4.9) / 1.2));
  let subiu = 0;
  S.quadro = (dt) => { t += dt; f += dt; if (S.seg && fase === 'espera' && t > 1.6) nada();
    if (fase === 'nada' && f > 4) { fase = 'ar'; f = 0; if (A.ctx && A.on) { A.narrate('assets/audio/voz/e06-respira.mp3'); c.falou(); } S.depois(() => S.toca('kronk-respira', { v: .6 }), 1600); }
    if (fase === 'ar') { const a = ar(f); if ((f > 1.8 && subiu === 0) || (f > 4.95 && subiu === 1)) { subiu++; S.vibra(subiu === 1 ? 70 : 45); }
      cor = Math.max(cor, f < 3.6 ? a * .55 : f < 4.9 ? .55 : .55 + .45 * a); quentes.forEach((x) => { x.style.opacity = cor.toFixed(3); });
      const z = calma() ? 0 : a; peito.style.transform = `scale(${(1 + z * .055).toFixed(4)})`; corpo.style.transform = `scale(${(1 + z * .012).toFixed(4)})`; S.dedo.style.setProperty('--r', (1 + a * .3).toFixed(3));
      if (f > 7) S.sai(false); } };
  return S.fim;
}

// ================================================================ debaixo da vela vermelha
async function vela(c) {
  const pe = emPe(), borda = pe ? 'cena-barco-borda-cel.webp' : 'cena-barco-borda.webp';
  await prazo(imagens(['cena-barco-ceu.jpg', 'cena-barco-navio.webp', borda]), 7000); const S = palco(c, 'vela'), tx = c.L.cenas.vela, A = c.A;
  S.el.classList.toggle('pe', pe);
  // as linhas são as mesmas da Luz dele na borda da tela; quem tem a marca do bronze não acende o lado esquerdo
  const marca = document.body.classList.contains('marcado'), NIVEIS = [[0, 4], [5, 1], [6, 2], [3, 9], [8, 7]], N = NIVEIS.length, ESQ = [0, 1, 2, 3, 8];
  const ramo = (gr, i) => { const d = gr.filter((k) => !(marca && ESQ.includes(k))).flatMap((k) => [...document.querySelectorAll(`#veias path[data-g="${k}"]`)]).map((x) => [x.getAttribute('d'), (x.getAttribute('class') || '').match(/v\d/)]); return `<g data-i="${i}">${d.map(([p]) => `<path class="halo" d="${p}"/>`).join('')}${d.map(([p, v]) => `<path class="${v ? v[0] : 'v0'}" d="${p}"/>`).join('')}</g>`; };
  S.tela.innerHTML = `<div class="c9-barco"><div class="ceu"></div><div class="navio"></div><div class="sombra"></div><div class="borda" style="background-image:url(${IMG + borda})"></div></div><svg class="c9-linhas" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${NIVEIS.map(ramo).join('')}</svg>`;
  const barco = S.tela.firstChild, navio = S.tela.querySelector('.navio'), ceu = S.tela.querySelector('.ceu'), sombra = S.tela.querySelector('.sombra'), gs = [...S.tela.querySelectorAll('g')];
  let n = 0, pos = 0, t = 0, fase = 'luz', f = 0, canto = null, ultN = 0;
  S.toca('remadores-canto', { loop: true, corte: 420 }).then((h) => { canto = h; }); S.cama(.55, .8);
  S.depois(() => { if (n === 0) S.mostraDica(mouse() ? tx.dicaPc : tx.dica); }, 1300);
  const apaga = () => { if (n >= N || fase !== 'luz' || t < .9) return; gs[n].classList.add('off'); n++; ultN = t; S.mostraDica(null); if (A.ctx && A.on) A.tone(392 - n * 38, .7, 'sine', .035, 0, .6); S.vibra(12); if (n === N) { fase = 'fecha'; f = 0; } };
  const altura = (i) => innerHeight * [.13, .32, .5, .67, .8][i];
  const passa = () => { if (S.seg && fase === 'luz' && n < N && t - ultN > .28 && S.y >= altura(n) && y0 < altura(n) + innerHeight * .14) apaga(); };
  let y0 = 0; S.moveu = passa; S.pegou = () => { y0 = S.y; passa(); }; S.tecla = apaga;
  let parado = 0;
  S.quadro = (dt) => { t += dt; f += dt; passa();
    if (fase === 'luz') { parado = S.seg ? 0 : parado + dt; if (parado > 5 && t > 6) S.mostraDica(mouse() ? tx.dicaPc : tx.dica); }
    // com Espaço seguro, as linhas descem sozinhas, uma de cada vez
    if (S.seg && S.y < innerHeight * .12 && S.x === innerWidth / 2 && fase === 'luz' && t - ultN > .9) apaga();
    const alvo = fase === 'luz' ? n / N : 1; pos += (alvo - pos) * Math.min(1, dt * .9); const e = calma() ? 1 : pos;
    navio.style.transform = `translate3d(${((1 - e) * (pe ? 62 : 58)).toFixed(2)}%,${(calma() ? 0 : Math.sin(t * .8) * .35).toFixed(2)}%,0)`; navio.style.opacity = calma() ? pos.toFixed(2) : 1; sombra.style.opacity = (pos * .5).toFixed(3);
    if (!calma()) { barco.style.transform = `rotate(${(Math.sin(t * .62) * .55).toFixed(3)}deg) translateY(${(Math.sin(t * .8) * .5).toFixed(2)}%)`; ceu.style.transform = `translate3d(${(Math.sin(t * .62) * -.8 - t * .03).toFixed(3)}%,0,0)`; }
    if (canto && Math.floor(t * 5) !== Math.floor((t - dt) * 5)) { canto.vol(fase === 'agua' ? 0 : fase === 'passa' ? .85 * suave(1 - (f - 2.5) / 4) : .22 + pos * .63, .5); if (canto.fil) canto.fil.frequency.setTargetAtTime(420 + pos * 900, A.ctx.currentTime, .5); }
    if (fase === 'fecha' && f > 2.6) { fase = 'passa'; f = 0; S.preto.classList.add('cheio', 'lento'); }           // meditar fundo: os olhos se fecham, e ele só ouve
    if (fase === 'passa' && f > 6.2) { fase = 'agua'; f = 0; navio.style.visibility = 'hidden'; sombra.style.display = 'none'; S.cama(1, .8); }
    if (fase === 'agua' && f > 1.2) S.preto.classList.remove('cheio');
    if (fase === 'agua' && f > 4.6) S.sai(false); };
  return S.fim;
}

const CENAS = { apagar, respira, vela };
const MIDIA = { apagar: ['cena-cidade-acesa.jpg', 'cena-cidade-meio.jpg', 'cena-cidade-apagada.jpg', 'veias-noite.jpg'], respira: ['kronk-respira.jpg', 'cena-kronk-frio.jpg'], vela: ['cena-barco-ceu.jpg', 'cena-barco-navio.webp', 'cena-barco-borda.webp', 'cena-barco-borda-cel.webp'] };
let aberta = false;
window.CENAS9 = {
  // sempre resolve: se algo falhar, o capítulo segue como antes
  async abre(id, c) { if (aberta || !CENAS[id] || window.__SEM_CENAS) return true; aberta = true; try { return await CENAS[id](c); } catch (e) { console.warn('cena', id, e); const x = document.getElementById('cena9'); x && x.remove(); document.body.classList.remove('cena-on'); return true; } finally { aberta = false; } },
  prepara(id) { if (MIDIA[id]) imagens(MIDIA[id].filter((n) => !/borda/.test(n) || /-cel/.test(n) === emPe())).catch(() => {}); },
};
})();
