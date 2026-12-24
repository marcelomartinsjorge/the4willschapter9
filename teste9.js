/* Cap. IX · MODO DE TESTE (só entra com ?teste=1): uma gaveta que leva direto a cada jogo e a algumas telas.
   Salvamento à parte; nada vai para as estatísticas nem para os outros capítulos.
   ?teste=1&ir=d05 abre direto numa página · ?teste=1&debug=1 mostra quadros por segundo. */
(() => {
'use strict';
const L = window.LIVRO, q = new URLSearchParams(location.search), pg = (id) => L.paginas.find((p) => p.id === id);
addEventListener('load', () => {
  const S = document.createElement('div'); S.id = 't9'; const J = [['a03', 'Cena viva 1 · a vela (deite no barco)'], ['d03', 'Cena viva 2 · a noite do Apagar'], ['e05', 'Cena viva 3 · a respiração (toque em Próxima)'], ['a02', 'Kaimana · a conversa'], ['a03', 'Kaimana · o navio'], ['c01', 'Jogo 1 · O compasso'], ['d05', 'Jogo 2 · Ler o campo'], ['e02', 'Jogo 3 · Por trás da existência'], ['e02:1', '… o verso'], ['e02:2', '… o choro'], ['e02:3', '… os fios da mesa'], ['e02:4', '… puxar de volta'], ['b02', 'Oyelu'], ['d04', 'Ikk'], ['f02', 'Kronk acorda'], ['f07', 'A última tela']];
  S.innerHTML = `<button id="t9b" type="button">teste</button><div id="t9m" hidden>${J.map(([i, n]) => `<button type="button" data-ir="${i}">${n}</button>`).join('')}</div>`; document.body.appendChild(S);
  const m = S.querySelector('#t9m'); S.querySelector('#t9b').onclick = () => { m.hidden = !m.hidden; };
  const ir = (x) => { const [id, f] = x.split(':'); window.__FIO_FASE = +(f || 0); m.hidden = true; if (!document.getElementById('cover').classList.contains('hide')) document.getElementById('cvGo').click();
    setTimeout(() => { const it = document.getElementById('intertitulo'); it && it.classList.contains('show') && it.click(); setTimeout(() => { const Z = window.__LIVRO, st = Z.st; delete st.feitos['mg:' + id]; ['vela', 'apagar', 'respira'].forEach((x) => delete st.feitos['cv:' + x]); const p = pg(id); if (p.escolha) delete st.escolhas[p.escolha.id]; if (p.dialogo) { delete st.dialogo[id]; p.dialogo.rodadas.forEach((r) => delete st.escolhas[r.id]); } Z.ir(id); }, 700); }, 300); };
  S.querySelectorAll('[data-ir]').forEach((b) => { b.onclick = () => { if (document.body.classList.contains('mg-on')) return location.assign('?teste=1&ir=' + b.dataset.ir); ir(b.dataset.ir); }; });
  if (q.get('ir') && pg(q.get('ir').split(':')[0])) document.getElementById('cvGo').addEventListener('click', () => ir(q.get('ir')), { once: true });
  if (q.get('debug')) { const d = document.createElement('div'); d.id = 't9f'; document.body.appendChild(d); let n = 0, t = performance.now(), pior = 0, ult = t; const f = (x) => { n++; pior = Math.max(pior, x - ult); ult = x; if (x - t > 1000) { d.textContent = Math.round(n * 1000 / (x - t)) + ' q/s · pior quadro ' + Math.round(pior) + ' ms'; n = 0; t = x; pior = 0; } requestAnimationFrame(f); }; requestAnimationFrame(f); }
});
})();
