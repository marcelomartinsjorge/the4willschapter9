/* ==========================================================================
   AS QUATRO VONTADES · CAPÍTULO IX · AHERYN — O FIO (roteiro interativo)
   --------------------------------------------------------------------------
   Cada texto vem em par: T('português', 'english'). O inglês é o original do
   jogo (é a língua da dublagem); o português é a tradução e é a chave.
   Aheryn narra no PRETÉRITO (único POV assim). Travessão só em diálogo.
   Grakh falam no infinitivo, em caixa normal. Kronk: falas e barriga em CAPS.
   O narrador do Aheryn diz "as Vontades"; ninguém mais diz deus, jogo, peça,
   tabuleiro ou vontade. O jogador nunca ouve os nomes dos deuses.
   Linha do tempo: dia −6 (o mar) · −5 (os Atracadouros) · −3 a 0 (o compasso)
   · 0 (a Boca Seca bebe; o campo; o fio, à noite) · +1 (a brasa) · +2 (a partida).
   Estado lido: aqv_estado.cap1 (pedra, marca de bronze, diário), cap5 (Luz final,
   Hessa, despedida, dente, punho), cap6 (Ikk, Dorgh), cap8 (rota, sobreviventes).
   Toda variável tem valor padrão: o capítulo funciona sem os anteriores.
   ========================================================================== */
window.LIVRO_EN = window.LIVRO_EN || {};
const T = (pt, en) => { if (en != null) window.LIVRO_EN[pt] = en; return pt; };
const se = (cond, t) => ({ se: cond, t });
const IMG = (n) => 'assets/images/' + n + '.jpg';
const VID = (n) => 'assets/video/' + n + '.mp4';
const CLIP = (n) => 'assets/clip/' + n + '.mp4';

// ---------------------------------------------------------------- os três Aheryns (a mesma régua dos Caps. I e V)
window.quieto = (st) => st.luz <= 30;
window.medido = (st) => st.luz > 30 && st.luz < 60;
window.aceso = (st) => st.luz >= 60;
// a Luz vai até um ponto (para escolhas como "apagar tudo")
const ate = (alvo) => (st) => alvo - st.luz;

// ---------------------------------------------------------------- o que veio dos capítulos anteriores (st.c1, st.c5, st.c6, st.c8, copiados no início)
const c1 = (st) => st.c1 || {};
const c5 = (st) => st.c5 || {};
const c6 = (st) => st.c6 || {};
const c8 = (st) => st.c8 || {};
const temPedra = (st) => !!(c1(st).pedra && c5(st).despedida !== 'pedra' && !c5(st).deixouPedra && (c5(st).escolhas || {}).cria !== 'pedra');
const marcado = (st) => !!c1(st).marcado;
const temDiario = (st) => !!c1(st).diario;
// Cap. V: a Luz final (o Aheryn que saiu do deserto), a relação com Hessa e a despedida
const persona5 = (st) => { const l = c5(st).luz; if (!Number.isFinite(l)) return 'medido'; return l <= 30 ? 'quieto' : l < 60 ? 'medido' : 'aceso'; };
const hessaFaixa = (st) => c5(st).hessaFaixa || 'neutra';
const despedida = (st) => c5(st).despedida || null;
const esc5 = (st, k) => (c5(st).escolhas || {})[k] || null;
const denteFicou = (st) => esc5(st, 'dente') === 'presente';     // Aheryn disse a Shaa que ficasse com o dente
const punho = (st) => esc5(st, 'cria');                          // tocar · naoTocar · (sem Cap. V: null)
// Cap. VI: quem estava ao lado do Kronk; o que a Ikk achava dele
const aoLado = (st) => c6(st).aoLado || ['ikk', 'dorgh'];
const dorghAqui = (st) => c6(st).dorghVivo !== false && aoLado(st).includes('dorgh');
const ikkGosta = (st) => { const a = c6(st).afetos; const v = a && (a.ikk != null ? a.ikk : null); return v == null ? true : v >= 1; };
// Cap. VIII: a rota da batalha (A: a água antes da carga · B: a água no meio da carga) e quantos voltaram
const rota8 = (st) => c8(st).rota || 'B';
const voltaram = (st) => (Number.isFinite(c8(st).sobreviventes) ? c8(st).sobreviventes : null);
// o recado de Hessa (Cap. VI, página k8p): só nas rotas em que ela falou
// O recado de Hessa: a MESMA frase do Cap. VI (hessaLinha, página k8p), em CAPS na boca do Kronk.
// No Cap. VI ela só diz "Aheryn" se no Cap. V ele disse o nome (despedida 'nome'); senão diz "velho".
// Com Hessa fria ou hostil, ela não fala dele. Sem os capítulos anteriores: neutra, "velho".
const RECADO = {
  confiancaCuide: { velho: T('— FIZ O QUE VOCÊ PEDIU, VELHO. ELE ESTÁ GRANDE.', '— I DID WHAT YOU ASKED, OLD MAN. HE IS BIG.'),
    reacao: T('Estava. Do tamanho de uma porta, sentado na areia, com farelo de carne no queixo. A luz subiu no meu peito antes que eu pudesse fazer qualquer coisa com ela.', 'He was. The size of a door, sitting in the sand, with crumbs of meat on his chin. The light rose in my chest before I could do anything about it.') },
  confianca: { aheryn: T('— ELE ESTÁ GRANDE, AHERYN. COMEU BEM ENQUANTO TEVE.', '— HE IS BIG, AHERYN. HE ATE WELL WHILE THERE WAS FOOD.'), velho: T('— ELE ESTÁ GRANDE, VELHO. COMEU BEM ENQUANTO TEVE.', '— HE IS BIG, OLD MAN. HE ATE WELL WHILE THERE WAS FOOD.'),
    reacao: T('Enquanto teve. Olhei o vale em volta, o que sobrou da Pira atrás de um muro de pedras, e entendi o que ela não tinha dito.', 'While there was food. I looked around the valley, at what was left of the Pyre behind a wall of stones, and understood what she had not said.') },
  respeitoCuide: { velho: T('— FIZ O QUE VOCÊ PEDIU, VELHO. ELE ESTÁ DE PÉ.', '— I DID WHAT YOU ASKED, OLD MAN. HE IS STANDING.'),
    reacao: T('Até a véspera, estava. Agora estava sentado, comendo, e isso Hessa também teria aceitado.', 'Until the day before, he was. Now he was sitting and eating, and Hessa would have accepted that too.') },
  respeito: { aheryn: T('— ELE ESTÁ DE PÉ, AHERYN. FOI O QUE COMBINAMOS.', '— HE IS STANDING, AHERYN. IT IS WHAT WE AGREED.'), velho: T('— ELE ESTÁ DE PÉ, VELHO. FOI O QUE COMBINAMOS.', '— HE IS STANDING, OLD MAN. IT IS WHAT WE AGREED.'),
    reacao: T('Nunca combinamos nada em voz alta. Com Hessa não era preciso.', 'We never agreed on anything out loud. With Hessa there was no need.') },
  neutra: { aheryn: T('— ELE ESTÁ VIVO, AHERYN.', '— HE IS ALIVE, AHERYN.'), velho: T('— ELE ESTÁ VIVO, VELHO.', '— HE IS ALIVE, OLD MAN.'),
    reacao: T('Estava. Por pouco, por minha causa, e ela não tinha como saber disso quando disse.', 'He was. Barely, because of me, and she had no way of knowing that when she said it.') },
};
const sabeNome = (st) => despedida(st) === 'nome';   // no Cap. V ele disse o nome a Hessa; o Kronk ouviu a palavra aos sete
const recado = (st) => { const f = hessaFaixa(st), d = despedida(st);
  if (f === 'fria' || f === 'hostil') return null;
  const v = f === 'confianca' ? (d === 'cuide' ? RECADO.confiancaCuide : RECADO.confianca) : f === 'respeito' ? (d === 'cuide' ? RECADO.respeitoCuide : RECADO.respeito) : RECADO.neutra;
  return [sabeNome(st) && v.aheryn ? v.aheryn : v.velho, v.reacao]; };
const respostaNome = (st) => { const r = recado(st);
  if (!r) return sabeNome(st)
    ? [T('— AHERYN. — Ele repetiu, mastigando. — HESSA DIZER ESSE SOM UMA VEZ. KRONK PEQUENO.', '— AHERYN. — He repeated it, chewing. — HESSA SAY THAT SOUND ONE TIME. KRONK SMALL.'), T('Deu de ombros e voltou à carne.', 'He shrugged and went back to the meat.')]
    : [T('— AHERYN. — Ele experimentou o som, mastigando. — SOM COMPRIDO. SOM DE HOMEM.', '— AHERYN. — He tried the sound, chewing. — LONG SOUND. MAN SOUND.'), T('Deu de ombros e voltou à carne.', 'He shrugged and went back to the meat.')];
  return [T('Ele parou de mastigar.', 'He stopped chewing.'),
    sabeNome(st)
      ? T('— AHERYN. — Disse separando as duas sílabas, como Hessa. — HESSA MORRER. ANTES, FALAR COMPRIDO PARA AHERYN. KRONK GUARDAR O SOM. IGUAL GUARDAR CHEIRO.', '— AHERYN. — He said it with the two syllables apart, the way Hessa did. — HESSA DIE. BEFORE, SPEAK LONG FOR AHERYN. KRONK KEEP THE SOUND. SAME AS KEEP SMELL.')
      : T('— AHERYN. — Não conhecia o som. Olhou o meu cabelo branco, depois os meus pulsos. — VELHO. VELHO DA LUZ. HESSA MORRER, FALAR COMPRIDO PARA VELHO. KRONK GUARDAR O SOM. IGUAL GUARDAR CHEIRO.', '— AHERYN. — He did not know the sound. He looked at my white hair, then at my wrists. — OLD ONE. OLD ONE OF THE LIGHT. HESSA DIE, SPEAK LONG FOR OLD ONE. KRONK KEEP THE SOUND. SAME AS KEEP SMELL.'),
    T('Fechou os olhos, e da boca dele saiu, na língua inteira dos homens, com a voz grossa dele e as pausas de outra pessoa:', 'He closed his eyes, and out of his mouth came, in the full language of men, in his thick voice and with someone else’s pauses:'),
    r[0],
    T('Abriu os olhos para ver se tinha dito certo.', 'He opened his eyes to see whether he had said it right.'),
    r[1]]; };
// o velho do Pira (Cap. VI): Tukk, se o Aheryn o tirou vivo da linha no Cap. V; senão Rruk, que o Aheryn não conhece
const tukk = (st) => ['inteiro', 'sem_braco'].includes(c5(st).tukk) || c6(st).velho === 'tukk';
const tukkSemBraco = (st) => c5(st).tukk === 'sem_braco';
// a pedra do Cap. I: o nome que o jogador deu ({P1}); sem efeito e sem pista neste capítulo
const nomePedra = {
  valer: [T('a Pedra da Borda', 'the Edge Stone'), T('A Pedra da Borda', 'The Edge Stone')],
  gelunah: [T('o Olho de Gelunah', 'Gelunah’s Eye'), T('O Olho de Gelunah', 'Gelunah’s Eye')],
  misterio: [T('a pedra', 'the stone'), T('A pedra', 'The stone')],
  cor: [T('a pedra azul', 'the blue stone'), T('A pedra azul', 'The blue stone')],
};
// atalhos deste capítulo
const sobrio = (st) => (st.turvo || 0) <= 1;
const tomDom = (st) => { const t = Object.entries(st.tom || {}).sort((a, b) => b[1] - a[1])[0]; return t ? t[0] : 'frieza'; };

window.LIVRO_UI = {
  pt: { regioes: ['nada', 'dedos', 'pulsos', 'pescoço', 'peito', 'rosto'], travaQuieta: 'A cabeça está quieta demais para isso.', travaAcesa: 'A luz não deixa calar.', acenderA: 'Acender',
    persona: { quieto: 'O Aheryn que você fez: quieto. Desceu ao vale escuro, e só acendeu quando precisou.', medido: 'O Aheryn que você fez: medido. Gastou a luz no que valia, e guardou o resto.', aceso: 'O Aheryn que você fez: aceso. Depois de vinte e um anos de mar, não aprendeu a se apagar de novo.' },
    parte: 'Parte', prologo: 'Vinte e um anos', prox: 'Próxima', fim: 'Encerrar o capítulo', voltar: '← Voltar', ouvir: 'Ouvir Aheryn', cena: '▶ Ver a cena', oque: 'O que Aheryn faz?', escolheu: 'Você escolheu:', resp: 'Responder a', silencio: 'não dizer nada', silencioR: 'Silêncio', momento: 'Momento de jogo',
    luz: 'Luz', luzTitle: 'A Luz do Aheryn: sobe quando ele pensa, sente e lembra; desce quando ele bebe e se cala',
    cantilBeber: 'Beber um gole (tecla B): a Luz desce, o mundo turva', cantilAqui: 'Aqui não é hora de beber', cantilVazio: 'O odre está vazio',
    mg: { compasso: 'O compasso', campo: 'Ler o campo', fio: 'O fio' },
    verbo: { pensamento: 'Pensamento', olhar: 'Olhar', unico: 'Momento único' },
    verboDe: { compasso: 'pensamento', campo: 'olhar', fio: 'unico' },
    dica: {
      compasso: 'Segure para ouvir: as batidas mostram de que lado vem o compasso, e a sua luz sobe. Solte, e ela desce. Na bifurcação, toque no lado de onde vem o som. Quando um brilho aparecer na fila, esteja apagado.',
      campo: 'Toque no que brilha para ler os mortos. A luz do dia acaba antes de dar para ler tudo. No fim, diga o que você entendeu.',
      fio: 'Cinco momentos, um depois do outro. Cada um ensina o que pede antes de pedir.',
    },
    gesto: { compasso: 'Segure para ouvir', campo: 'Toque no que brilha', fio: 'Segure o fio' },
    gestoSub: { compasso: 'solte para apagar', campo: 'o sol está baixando', fio: 'mantenha a luz na faixa' },
    segure: 'segure', teclaSeg: 'ou segure espaço', comecar: 'Toque para começar',
    abBeber: 'Beba', abBeberSub: 'toque no odre ou aperte B', abLuzC1: 'A Luz com que Aheryn deixou o deserto', abLuz: 'A Luz de Aheryn',
    abAcender: 'Mais um ano', abAcenderSub: 'no mar não há quem veja',
    odreTut: 'O odre', odreTutSub: 'aqui dá para beber · B',
    coverEye: 'As Quatro Vontades · Livro I · Capítulo IX', coverLede: 'Vinte e um anos no mar. Seis dias antes de a Boca Seca beber dois mil.', coverGo: 'Voltar à areia', coverCont: 'Continuar de onde parei', coverRestart: 'Começar do início', coverHint: 'Use fones. Avance com o botão, com a seta → ou deslizando para o lado.',
    confirm: 'Recomeçar o capítulo? Suas escolhas serão apagadas.', capN: 'Capítulo IX', fimCap: 'Fim do Capítulo IX', ficou: 'O que o fio deixou', suas: 'O que você escolheu', reler: 'Reler e escolher diferente', mesmo: (p) => `${p}% dos leitores fizeram o mesmo`,
    perfilT: 'O Aheryn que você moldou',
    pontos: 'Pontuação do capítulo', jornada: 'Jornada (Capítulos I a IX)', posicao: (p, n) => `${p}º de ${n} leitores`, semCap1: 'Jogue os capítulos anteriores neste navegador para somar a jornada.',
    pts: { compasso: 'O compasso', campo: 'O campo', fio: 'O fio', antes: 'Capítulos I a VIII' },
  },
  en: { regioes: ['nothing', 'fingertips', 'wrists', 'neck', 'chest', 'face'], travaQuieta: 'My head is too quiet for that.', travaAcesa: 'The light won’t let me be silent.', acenderA: 'Light it',
    persona: { quieto: 'The Aheryn you made: quiet. He went down into the valley dark, and lit only when he had to.', medido: 'The Aheryn you made: measured. He spent the light on what was worth it, and kept the rest.', aceso: 'The Aheryn you made: lit. After twenty-one years at sea, he never learned to go dark again.' },
    parte: 'Part', prologo: 'Twenty-one years', prox: 'Next', fim: 'Close the chapter', voltar: '← Back', ouvir: 'Listen to Aheryn', cena: '▶ Watch the scene', oque: 'What does Aheryn do?', escolheu: 'You chose:', resp: 'Answer', silencio: 'say nothing', silencioR: 'Silence', momento: 'Moment of play',
    luz: 'Light', luzTitle: 'Aheryn’s Light: it rises when he thinks, feels and remembers; it falls when he drinks and goes silent',
    cantilBeber: 'Take a swallow (B key): the Light falls, the world blurs', cantilAqui: 'This is no time to drink', cantilVazio: 'The skin is empty',
    mg: { compasso: 'The count', campo: 'Read the field', fio: 'The thread' },
    verbo: { pensamento: 'Thought', olhar: 'Look', unico: 'One of a kind' },
    verboDe: { compasso: 'pensamento', campo: 'olhar', fio: 'unico' },
    dica: {
      compasso: 'Hold to listen: the beats show which side the count is coming from, and your light rises. Let go, and it falls. At the fork, tap the side the sound comes from. When a glint shows in the line, be dark.',
      campo: 'Touch what glows to read the dead. The daylight ends before you can read everything. At the end, say what you understood.',
      fio: 'Five moments, one after the other. Each one teaches what it asks before it asks.',
    },
    gesto: { compasso: 'Hold to listen', campo: 'Touch what glows', fio: 'Hold the thread' },
    gestoSub: { compasso: 'let go to go dark', campo: 'the sun is going down', fio: 'keep the light in the band' },
    segure: 'hold', teclaSeg: 'or hold space', comecar: 'Tap to begin',
    abBeber: 'Drink', abBeberSub: 'tap the skin or press B', abLuzC1: 'The Light Aheryn carried out of the desert', abLuz: 'Aheryn’s Light',
    abAcender: 'One more year', abAcenderSub: 'at sea there is no one to see',
    odreTut: 'The skin', odreTutSub: 'you can drink here · B',
    coverEye: 'The Four Wills · Book I · Chapter IX', coverLede: 'Twenty-one years at sea. Six days before the Dry Mouth drank two thousand.', coverGo: 'Back to the sand', coverCont: 'Continue where I left off', coverRestart: 'Start from the beginning', coverHint: 'Wear headphones. Move on with the button, the → key, or a swipe.',
    confirm: 'Restart the chapter? Your choices will be erased.', capN: 'Chapter IX', fimCap: 'End of Chapter IX', ficou: 'What the thread left', suas: 'What you chose', reler: 'Read again and choose differently', mesmo: (p) => `${p}% of readers did the same`,
    perfilT: 'The Aheryn you shaped',
    pontos: 'Chapter score', jornada: 'Journey (Chapters I to IX)', posicao: (p, n) => `#${p} of ${n} readers`, semCap1: 'Play the earlier chapters in this browser to add up the journey.',
    pts: { compasso: 'The count', campo: 'The field', fio: 'The thread', antes: 'Chapters I to VIII' },
  },
};

window.LIVRO = {
  id: 'cap09',
  chaveEstado: 'cap9',
  titulo: 'Aheryn',
  subtitulo: 'O Fio',
  subtituloEn: 'The Thread',
  intertitulo: T('Vinte e um anos depois do dia comido.\nSeis dias antes de a Boca Seca beber dois mil.', 'Twenty-one years after the eaten day.\nSix days before the Dry Mouth drank two thousand.'),
  tituloPag: 'Aheryn, o Fio · As Quatro Vontades',
  tituloPagEn: 'Aheryn, the Thread · The Four Wills',
  capa: IMG('capa'),
  luzInicial: 40,
  cantil: 4,
  odreSo: (st) => st.escolhas.odre === 'vinho',   // o odre só aparece no topo se Aheryn levou vinho dos Atracadouros
  limiteSobrio: 1,
  proximo: { titulo: 'Capítulo X', tituloEn: 'Chapter X', url: '' },
  revelaUrl: 'https://marcelomartinsjorge.github.io/the4willschapter8/',   // o cartão da Laura na tela final leva ao Cap. VIII

  inicio: (st) => {
    let a = {}; try { a = JSON.parse(localStorage.getItem('aqv_estado') || '{}') || {}; } catch (e) {}
    const k1 = a.cap1 || null, k5 = a.cap5 || null;
    st.c1 = k1 ? { veio: true, pedra: k1.pedra || null, marcado: !!k1.marcado, diario: !!k1.diario, escolhas: k1.escolhas || {} } : { veio: false, escolhas: {} };
    st.c5 = k5 ? Object.assign({ veio: true }, k5) : { veio: false, escolhas: {} };
    st.c6 = a.cap6 || {};
    st.c8 = a.cap8 || {};
    // a abertura começa com a Luz com que Aheryn saiu do deserto no Cap. V e a sobe, ano a ano, até 70
    st.luz = k5 && Number.isFinite(k5.luz) ? Math.max(10, Math.min(90, Math.round(k5.luz))) : 40;
    st.cantil = 0;
  },

  zonas: {
    mar: { src: 'assets/audio/mar-loop.mp3', volume: .5, reserva: 'vento' },
    porto: { src: 'assets/audio/atracadouros-loop.mp3', volume: .5, reserva: 'vento' },
    deserto: { src: 'assets/audio/deserto-noite-loop.mp3', volume: .5, reserva: 'vento' },
    batalha: { src: 'assets/audio/batalha-longe-loop.mp3', volume: .45, reserva: 'vento' },
    eclipse: { src: 'assets/audio/eclipse-loop.mp3', volume: .55, reserva: 'zumbido' },
    campo: { src: 'assets/audio/campo-loop.mp3', volume: .45, reserva: 'vento' },
    mesa: { src: 'assets/audio/mesa-loop.mp3', volume: .5, reserva: 'zumbido' },
    amanhecer: { src: 'assets/audio/amanhecer-campo-loop.mp3', volume: .45, reserva: 'vento' },
  },

  linhasGole: [
    T('O vinho de Oyelu desceu queimando. A luz, que estava nos pulsos, foi para algum lugar mais fundo.', 'Oyelu’s wine went down burning. The light that had been in my wrists went somewhere deeper.'),
    T('Outro gole. Os de bronze ficaram mais longe, e o chão, mais mudo.', 'Another swallow. The bronze ones got farther away, and the ground quieter.'),
    T('Mais um. Eu tinha passado vinte e um anos sem isso e me lembrava de tudo, menos de por que tinha parado.', 'One more. I had gone twenty-one years without it and I remembered everything, except why I had stopped.'),
    T('O último. O odre ficou leve, e eu também.', 'The last. The skin went light, and so did I.'),
  ],

  // ---------------------------------------------------------------- os jogos (textos ficam aqui para a tradução)
  jogos: {
    compasso: {
      voz: [T('Para saber por onde iam, eu tinha de ouvir. Para ouvir, tinha de pensar.', 'To know where they were going, I had to listen. To listen, I had to think.'),
        T('Na fila, um deles virava o rosto para trás, às vezes. Antes, os olhos dele brilhavam.', 'In the line, one of them sometimes turned its face back. Before it did, its eyes glinted.'),
        T('Agora era as duas coisas, e a noite toda.', 'Now it was both things, and all night long.')],
      bifurca: T('A duna se abre em dois caminhos', 'The dune splits into two paths'),
      esq: T('Esquerda', 'Left'), dir: T('Direita', 'Right'),
      certo: T('O compasso continuou à frente.', 'The count went on ahead.'),
      errado: T('O compasso ficou de lado. Voltei pelo meu rastro.', 'The count was off to one side. I went back along my own tracks.'),
      visto: [T('Um deles virou o rosto para trás, e eu estava aceso.', 'One of them turned its face back, and I was lit.'), T('O compasso quebrou para quatro. Apaguei e me deitei na areia até ele voltar ao três.', 'The count broke into four. I went dark and lay in the sand until it went back to three.')],
      tentar: T('Levantar e seguir', 'Get up and follow'),
      luzT: T('a sua luz', 'your light'), linhaT: T('eles veem', 'they see'),
    },
    campo: {
      rotulo: T('O sol', 'The sun'),
      pontos: [
        { id: 'bronze', x: 22, y: 58, w: 12, h: 18, rotulo: T('Um de bronze, desmontado', 'A bronze one, taken apart'), pista: 'frente',
          texto: T('Desmontado a martelo, junta por junta. Caiu de frente para a crista, onde estava Redom, com o braço ainda estendido para ela.', 'Taken apart with hammers, joint by joint. It fell facing the crest, where Redom had stood, its arm still reaching toward it.') },
        { id: 'escudo', x: 38, y: 40, w: 11, h: 16, rotulo: T('Um soldado de Redom', 'A Redom soldier'), pista: 'frente',
          texto: T('O escudo afundado para dentro do braço que o segurava. Nenhuma maça Grakh faz isso. Um punho de bronze faz.', 'His shield driven into the arm that held it. No Grakh mace does that. A bronze fist does.') },
        { id: 'grakh', x: 56, y: 66, w: 12, h: 16, rotulo: T('Um Grakh morto', 'A dead Grakh'), pista: 'lado',
          texto: T('Morto de espada, um corte limpo de Redom. Ao lado dele caiu um de bronze, de costas para ele, sem uma gota de sangue Grakh no punho.', 'Killed by a sword, a clean Redom cut. Beside him a bronze one had fallen, its back to him, without a drop of Grakh blood on its fist.') },
        { id: 'rastro', x: 82, y: 30, w: 14, h: 14, rotulo: T('As pegadas de bronze', 'The bronze footprints'), pista: 'lado',
          texto: T('Descem do poente em linha reta até onde estava a linha de Redom. Passam ao lado dos acampamentos da Pira sem desviar um passo para eles.', 'They come down from the west in a straight line to where Redom’s line had been. They pass beside the Pyre’s camps without turning a step toward them.') },
        { id: 'tendas', x: 90, y: 62, w: 12, h: 16, rotulo: T('Os acampamentos da Pira', 'The Pyre’s camps'), pista: 'lado',
          texto: T('As tendas estão de pé. Nenhuma pegada de bronze entra nelas. O que caiu ali caiu de flecha e de espada.', 'The tents are standing. No bronze footprint goes into them. What fell there fell to arrows and swords.') },
        { id: 'conjuradora', x: 46, y: 22, w: 10, h: 14, rotulo: T('Onde a conjuradora caiu', 'Where the conjurer fell'), pista: 'palmo',
          texto: T('Lama salgada, uma roupa vazia e um resto de luz fraca na areia, apagando. Em volta, pegadas de bronze a um palmo de onde ela esteve, de um lado e do outro. Nenhuma pisou nela.', 'Salted mud, an empty garment and a last of faint light in the sand, going out. Around it, bronze footprints a hand’s breadth from where she stood, on one side and the other. None stepped on her.') },
        { id: 'maior', x: 66, y: 34, w: 13, h: 18, rotulo: T('O monte de flechas', 'The mound of arrows'), pista: null,
          texto: T('Centenas de flechas fincadas num monte que já não tem forma. Por baixo delas, a mesma luz fraca da conjuradora, desfazendo o que resta.', 'Hundreds of arrows stuck in a mound that no longer has a shape. Under them, the same faint light as the conjurer’s, undoing what is left.') },
        { id: 'martelo', x: 8, y: 34, w: 10, h: 14, rotulo: T('Um martelo de guerra', 'A war hammer'), pista: null,
          texto: T('Um martelo de Redom, com pó de pedra nas juntas da cabeça. Alguém aprendeu depressa onde o bronze quebra.', 'A Redom hammer, with stone dust in the joints of its head. Someone learned quickly where bronze breaks.') },
      ],
      olhares: 6, olharesTurvo: 5,
      perguntas: [
        { id: 'lado', pergunta: T('Os de bronze…', 'The bronze ones…'), certa: 'grakh',
          opcoes: [{ id: 'grakh', t: T('lutaram ao lado dos Grakh, contra Redom.', 'fought beside the Grakh, against Redom.') },
            { id: 'contra', t: T('vieram matar os Grakh, e Redom os deteve.', 'came to kill the Grakh, and Redom stopped them.') },
            { id: 'passaram', t: T('passaram pelo vale sem lutar com ninguém.', 'passed through the valley without fighting anyone.') }],
          errada: T('Olhei outra vez para o que tinha lido. Não era isso. Os mortos de Redom diziam outra coisa.', 'I looked again at what I had read. It was not that. Redom’s dead said something else.') },
        { id: 'palmo', pergunta: T('E a conjuradora…', 'And the conjurer…'), certa: 'deixaram',
          opcoes: [{ id: 'deixaram', t: T('os de bronze passaram por ela e não a tocaram.', 'the bronze ones passed her and did not touch her.') },
            { id: 'naoViram', t: T('os de bronze não a viram.', 'the bronze ones did not see her.') },
            { id: 'comandava', t: T('ela comandava os de bronze.', 'she commanded the bronze ones.') }],
          errada: (id) => (id === 'comandava' ? T('Nenhum conjurador comanda os de bronze. Nem nós comandávamos, no fim.', 'No conjurer commands the bronze ones. Not even we did, in the end.')
            : T('Os de bronze veem tudo o que acende. Ela acendia como uma fogueira.', 'The bronze ones see everything that lights. She lit up like a bonfire.')) },
      ],
      fim: T('O sol tocou as dunas.', 'The sun touched the dunes.'),
      seguir: T('Seguir', 'Go on'),
    },
    fio: {
      fases: [
        { id: 'puxar', titulo: T('Segure o fio', 'Hold the thread'), sub: T('mantenha a luz na faixa', 'keep the light in the band'),
          voz: T('O fio estava indo embora. Puxar demais o arrebentava. De menos, ele ia.', 'The thread was leaving. Pull too hard and it would snap. Too little, and it would go.') },
        { id: 'hino', titulo: T('Toque nos sinais', 'Touch the signs'), sub: T('ou aperte a tecla embaixo de cada um · não toque no de bronze', 'or press the key under each one · do not touch the bronze one'),
          voz: T('O hino do meu povo veio do outro lado, rasgado, ao contrário, e cada pedaço dele era um sinal que eu tinha de segurar antes que apagasse.', 'My people’s hymn came from the other side, torn, backwards, and every piece of it was a sign I had to catch before it went out.') },
        { id: 'ceder', titulo: T('Segure e solte na batida', 'Hold, and let go on the beat'), sub: T('o choro do pequeno marca a batida', 'the little one’s crying marks the beat'),
          voz: T('O fio não aguentava ser puxado sem parar. Era preciso ceder, no tempo certo, e o pequeno lá fora marcava o tempo chorando.', 'The thread could not bear being pulled without rest. I had to give, at the right time, and the little one outside kept the time with his crying.') },
        { id: 'mesa', titulo: T('Toque em cada raia', 'Touch each lane'), sub: T('nas duas raias vivas, quando o sinal chega à linha · nas duas apagadas, quando quiser', 'in the two living lanes, when the sign reaches the line · in the two dark ones, whenever you like'),
          voz: T('Então eu vi a mesa, e o fio passava por ela.', 'Then I saw the table, and the thread ran across it.') },
        { id: 'pulso', titulo: T('Tudo de uma vez', 'All of it at once'), sub: T('segure na faixa, toque nos sinais, solte na batida', 'hold in the band, touch the signs, let go on the beat'),
          voz: T('Do outro lado do fio, alguma coisa grande respondeu.', 'At the other end of the thread, something big answered.') },
      ],
      progT: T('o fio', 'the thread'), tensaoT: T('o que resta dele', 'what is left of it'),
      raias: [T('a que apagava', 'the one who put out'), T('o homem dos portões', 'the man at the gates'), T('a da porta pequena', 'the one at the small door'), T('o que ria', 'the one who laughed')],
      falha: [T('O fio escorregou da minha mão.', 'The thread slipped out of my hand.'), T('Lá fora, o pequeno ainda chamava o nome.', 'Outside, the little one was still calling the name.')],
      tentar: T('Pegar o fio outra vez', 'Take hold of the thread again'),
      lampejoMadrinha: T('Na crista, a figura pequena com o chicote de água caía na lama.', 'On the crest, the small figure with the whip of water fell into the mud.'),
      lampejoMaior: T('No escuro do dia comido, uma coisa grande demais para ser Grakh ria, coberta de flechas.', 'In the dark of the eaten day, something too big to be a Grakh was laughing, covered in arrows.'),
      grrum: T('GRRUM', 'GRRUM'),
    },
  },

  paginas: [

    // ===================================================== ABERTURA · OS VINTE E UM ANOS
    // A Luz que o leitor trouxe do Cap. V aparece no topo e SOBE, ano a ano, até 70. No mar não há quem veja.
    { id: 'a00', zona: 'mar', fundo: { img: IMG('mar-noite-barco'), kb: 'in', dim: .45, foco: '62% 55%', lado: 'dir', clima: 'estrelas' }, capitular: true,
      sons: [{ voz: 'a00-areia', p: 0 }],
      texto: [
        T('Levei os de bronze pela areia até onde ela acaba em água. Eles param onde o fundo some. Eu não parei.', 'I led the bronze ones across the sand to where it ends in water. They stop where the bottom falls away. I did not stop.'),
        (st) => ({
          quieto: T('Cheguei à água com a luz quase toda guardada, como sempre, e só o bastante dela para que me seguissem até lá.', 'I reached the water with almost all of the light put away, as always, and only enough of it for them to follow me there.'),
          medido: T('Cheguei à água pela metade aceso, o suficiente para que me seguissem e nada além disso.', 'I reached the water half lit, enough for them to follow and nothing more.'),
          aceso: T('Cheguei à água aceso da testa às mãos, com as coisas de bronze tão perto que eu ouvia a areia entrar nas juntas delas.', 'I reached the water lit from forehead to hands, with the bronze things so close behind that I could hear the sand getting into their joints.'),
        }[persona5(st)]),
        T('Troquei o último pote de graxa cinza por um barco de quilha rachada e remei até a costa virar uma linha.', 'I traded my last pot of grey grease for a boat with a cracked keel and rowed until the coast was a line.'),
        T('No mar não há quem veja. Levei anos para acreditar nisso.', 'At sea there is no one to see. It took me years to believe it.'),
      ],
      abertura: {
        modo: 'acender', alvo: 70,
        anos: [
          { t: T('O primeiro ano. Os de bronze ficaram três dias na beira, de frente para o barco, no compasso de três. No quarto dia voltaram para o lugar de onde vêm. Acendi um dedo para ver o que acontecia. Nada aconteceu.', 'The first year. The bronze ones stood three days at the edge, facing the boat, in their count of three. On the fourth day they went back to wherever they come from. I lit one finger to see what would happen. Nothing happened.') },
          { t: T('O terceiro ano. Uma Meré subiu ao lado do barco para ver o que brilhava. Fiquei a noite toda imóvel, e ela também.', 'The third year. A Meré came up beside the boat to see what was shining. I stayed still all night, and so did she.') },
          { t: T('O sétimo ano. Deixei a luz acesa do anoitecer ao amanhecer, a primeira noite assim desde o meu povo. O mar não comentou.', 'The seventh year. I left the light on from dusk to dawn, the first night like that since my people. The sea made no comment.') },
          { t: T('O décimo segundo ano. Uma tempestade me jogou de volta na costa. Passei três dias escuro, deitado no barco, até a maré me levar embora.', 'The twelfth year. A storm threw me back onto the coast. I spent three days dark, lying in the boat, until the tide took me away again.'), apaga: 14 },
          { t: T('O décimo sexto ano. Passou o primeiro navio de Redom, longe, de vela branca. Apaguei as mãos por costume e acendi de volta quando ele sumiu.', 'The sixteenth year. The first Redom ship went by, far off, under a white sail. I put out my hands from habit and lit them again when it was gone.') },
          { t: T('O vigésimo primeiro ano. A luz já não pedia licença. Ia da testa às mãos, e a água a carregava sem perguntar de quem era.', 'The twenty-first year. The light no longer asked permission. It ran from forehead to hands, and the water carried it without asking whose it was.') },
        ],
        fecho: T('Na última noite do vigésimo primeiro ano, ela ainda estava acesa quando o sol saiu.', 'On the last night of the twenty-first year, it was still lit when the sun came up.'),
      } },

    // ===================================================== I · O SAL
    { id: 'parte-I', parte: 'I', zona: 'mar', fundo: { img: IMG('mar-dia'), kb: 'in', dim: .62, clima: null },
      cartao: { num: 'I', nome: T('O Sal', 'The Salt'), epigrafe: T('Quem mora na água não deixa pegada.', 'Whoever lives in the water leaves no footprint.'), fonte: T('ditado dos Nymae', 'saying of the Nymae') } },

    { id: 'a01', zona: 'mar', fundo: { img: IMG('barco-amanhecer'), kb: 'in', dim: .42, foco: '40% 55%', clima: null }, capitular: true,
      sons: [{ voz: 'a01-barco', p: 0 }],
      pensa: [{ id: 'lua', voz: 'p-lua', atraso: 9000, luz: 3, flag: 'lua', tomSeguir: 'curiosidade', t: T('Duas noites sem lua.', 'Two nights without a moon.'),
        mais: [T('A última vez que contei duas noites assim, o dia foi comido no meio da tarde e uma criança nasceu logo depois, com as minhas mãos em cima dela.', 'The last time I counted two nights like that, the day was eaten in the middle of the afternoon and a child was born soon after, with my hands on him.'),
          T('Faz vinte e um anos. Um Grakh de vinte e um anos é um guerreiro feito.', 'That was twenty-one years ago. A Grakh of twenty-one is a grown warrior.')] }],
      texto: [
        T('Lúmae não dormem. Ficamos quietos de olhos abertos, e foi assim que o sol me encontrou, deitado no barco, com o rosto aceso e uma linha de pesca amarrada no dedão do pé.', 'Lúmae do not sleep. We lie still with our eyes open, and that is how the sun found me, lying in the boat, my face lit and a fishing line tied to my big toe.'),
        T('O barco nunca teve nome. Eu já tinha tido um título, e um basta para uma vida.', 'The boat never had a name. I had once had a title, and one is enough for a lifetime.'),
        T('Vinte e um anos de mar ensinam pouco, mas ensinam bem. Água parada de manhã quer dizer vento à tarde. O peixe que pula está fugindo de outro. E as Merés, quando querem alguma coisa, sobem pela popa, onde o barco é mais baixo.', 'Twenty-one years at sea teach little, but they teach it well. Still water in the morning means wind in the afternoon. A fish that jumps is running from another. And the Merés, when they want something, come up over the stern, where the boat sits lowest.'),
        T('Naquela manhã subiu uma pela popa.', 'That morning one came up over the stern.'),
      ],
      escolha: { id: 'manha', pergunta: T('Antes de se virar para a popa:', 'Before turning to the stern:'), opcoes: [
        { id: 'apagar', tom: 'frieza', luz: -10, txt: T('Apagar o rosto.', 'Put out my face.'),
          resultado: [T('Apaguei o rosto por um costume mais velho que o mar. As mãos ficaram acesas. Para uma Meré, as mãos bastam.', 'I put out my face from a habit older than the sea. The hands stayed lit. For a Meré, the hands are enough.')] },
        { id: 'deixar', tom: 'ternura', luz: 2, txt: T('Deixar aceso. Ela gosta.', 'Leave it lit. She likes it.'),
          resultado: [T('Deixei aceso. Ela gostava, e eu gostava que alguém gostasse.', 'I left it lit. She liked it, and I liked that someone did.')] },
        { id: 'linha', tom: 'ironia', txt: T('Recolher a linha primeiro. Peixe não espera.', 'Pull in the line first. Fish do not wait.'),
          resultado: [T('Recolhi a linha. Não havia peixe nela. Havia uma Meré esperando, com os braços cruzados na borda, e uma paciência que eu não mereço.', 'I pulled in the line. There was no fish on it. There was a Meré waiting, her arms crossed on the gunwale, with a patience I do not deserve.')] },
      ] } },

    { id: 'a02', zona: 'mar', fundo: { img: IMG('kaimana'), kb: 'in', dim: .4, foco: '70% 45%', clima: null }, capitular: true,
      texto: [
        T('Kaimana tinha os braços cruzados na borda e o resto do corpo dentro da água, onde ela é mais bonita do que qualquer coisa em terra e sabe disso. Trazia moedas na boca.', 'Kaimana had her arms crossed on the gunwale and the rest of her in the water, where she is more beautiful than anything on land and knows it. She had coins in her mouth.'),
        T('Cuspiu-as na tábua. Quatro, com a espada branca de Redom de um lado e o rosto de alguém do outro. Na primavera anterior eram trinta.', 'She spat them onto the plank. Four, with Redom’s white sword on one side and someone’s face on the other. The spring before, there had been thirty.'),
        T('Desde que os barcos da Orla pararam de caçar os navios de Redom, os navios de Redom pararam de afundar. Bom para Redom. Ruim para mim, que pago a água dos Queimados com o que o mar engole.', 'Since the Shore’s boats stopped hunting Redom’s ships, Redom’s ships had stopped sinking. Good for Redom. Bad for me, who pays the Burned for water with whatever the sea swallows.'),
      ],
      dialogo: { interlocutor: 'Kaimana', rodadas: [
        { id: 'kaimana1', antes: [T('— Pouco. Não tem mais briga em cima da água. Nada desce.', '— Little. No more fighting on top of the water. Nothing comes down.')], opcoes: [
          { id: 'gelo', tom: 'ternura', flag: 'gelo_kaimana', aviso: T('Kaimana vai lembrar disso.', 'Kaimana will remember that.'), txt: T('Fazer o gelo assim mesmo.', 'Make the ice anyway.'),
            resposta: [T('Pedi ao frio do fundo, que ainda me atende. O gelo nasceu na minha palma, do tamanho de um punho, e ela o pegou com as duas mãos e o encostou no rosto. Quatro moedas não pagam aquilo, e nenhum de nós dois disse nada a respeito.', 'I asked the cold of the deep, which still answers me. The ice was born in my palm, the size of a fist, and she took it in both hands and held it to her face. Four coins do not pay for that, and neither of us said anything about it.')] },
          { id: 'preco', tom: 'ironia', txt: T('“Quatro moedas compram quatro dias de água. O gelo custa cinco.”', '“Four coins buy four days of water. The ice costs five.”'),
            resposta: [T('— Cinco? — Ela contou nos dedos, perdeu-se, desistiu e riu, uma risada que fazia bolhas. Deixou mais uma moeda, tirada de algum lugar que eu preferi não saber, e levou o gelo.', '— Five? — She counted on her fingers, lost track, gave up and laughed, a laugh that made bubbles. She left one more coin, taken from somewhere I preferred not to know, and took the ice.')] },
          { id: 'navios', tom: 'curiosidade', flag: 'madrinha_rumor', txt: T('“Para onde vão os navios de Redom, agora que ninguém os afunda?”', '“Where do Redom’s ships go, now that no one sinks them?”'),
            resposta: [T('— Para o sul. Cheios de homens. Voltam vazios. — Ela inclinou a cabeça. — E a Madrinha subiu.', '— South. Full of men. They come back empty. — She tilted her head. — And the Godmother went up.'),
              T('Pedi que repetisse, e ela não repetiu. Quando falam da Madrinha, as Merés riem e baixam a voz ao mesmo tempo. Fiz o gelo enquanto ela ria.', 'I asked her to say it again, and she did not. When they speak of the Godmother, the Merés laugh and lower their voices at the same time. I made the ice while she laughed.')] },
        ] },
        { id: 'kaimana2', antes: [T('— Tua luz. Lá longe, de noite, os navios veem. Chamam de lanterna de afogado.', '— Your light. Far off, at night, the ships see it. They call it the drowned man’s lantern.')], opcoes: [
          { id: 'apagar', tom: 'frieza', luz: -8, txt: T('“Então vou apagar.”', '“Then I will put it out.”'),
            resposta: [T('— Não apaga. — E afundou com o gelo antes que eu respondesse.', '— Do not. — And she sank with the ice before I could answer.')] },
          { id: 'deixa', tom: 'ironia', luz: 2, txt: T('“Que chamem. Afogado eu não sou.”', '“Let them. I am not drowned.”'),
            resposta: [T('Ela riu e afundou com o gelo, e a água fechou em cima da risada.', 'She laughed and sank with the ice, and the water closed over the laugh.')] },
          { id: 'cala', silencio: true, tom: 'frieza',
            resposta: [T('Fiquei calado. Ela esperou, perdeu o interesse e afundou com o gelo.', 'I said nothing. She waited, lost interest and sank with the ice.')] },
        ] },
      ] },
      depois: [T('Pesei as moedas na mão. Para quatro dias de água e um pouco de carne, dava. Para muito mais que isso, não.', 'I weighed the coins in my hand. For four days of water and a little meat, they would do. For much more than that, they would not.')] },

    { id: 'a03', zona: 'mar', fundo: { img: IMG('navio-redom'), kb: 'in', dim: .45, foco: '58% 45%', clima: null },
      texto: [
        T('À tarde passou um navio de Redom, mais perto do que qualquer outro tinha passado. Era a terceira vela branca daquela semana. Vinte e um anos antes eu não tinha visto nenhuma.', 'In the afternoon a Redom ship went by, closer than any had come before. It was the third white sail that week. Twenty-one years earlier I had not seen a single one.'),
        T('Os homens no convés cantavam. Não ouvi a letra. Vi os remos subirem todos ao mesmo tempo e lembrei de uma coisa que tinha pensado no deserto, num tempo em que eu pensava pouco: nada vivo anda no mesmo passo se não houver alguém gritando com ele.', 'The men on deck were singing. I could not hear the words. I saw the oars rise all at the same moment and remembered something I had thought in the desert, at a time when I thought very little: nothing alive moves in step unless someone is shouting at it.'),
      ],
      escolha: { id: 'navio', pergunta: T('Com o navio tão perto:', 'With the ship so close:'), opcoes: [
        { id: 'deitar', tom: 'frieza', luz: ate(8), txt: T('Apagar tudo e deitar no fundo do barco.', 'Put it all out and lie in the bottom of the boat.'),
          resultado: [T('Apaguei da testa para baixo, uma linha de cada vez, como fiz todos os dias durante um século antes do mar. Deitado, ouvi o navio passar pelo casco, o canto, e depois só a água. Quando me levantei, o mar continuava do mesmo tamanho, e eu, menor.', 'I put it out from the forehead down, one line at a time, as I did every day for a century before the sea. Lying there, I heard the ship pass through the hull, the singing, and then only the water. When I got up, the sea was the same size as before, and I was smaller.')] },
        { id: 'ficar', tom: 'ironia', luz: 3, flag: 'navio_viu', aviso: T('Alguém viu.', 'Someone saw.'), txt: T('Ficar sentado, aceso, e deixar que olhem.', 'Stay sitting, lit, and let them look.'),
          resultado: [T('Fiquei onde estava. Um homem no convés me apontou para outro, e o outro riu e fez um sinal contra o azar. Para Redom, um velho brilhando num barco sem nome era história de marinheiro. Para mim, era sinal de que o mar estava deixando de ser grande o bastante.', 'I stayed where I was. A man on deck pointed me out to another, and the other laughed and made a sign against bad luck. To Redom, an old man shining in a nameless boat was a sailor’s story. To me, it was a sign that the sea was no longer big enough.')] },
      ] } },

    // ===================================================== II · OURO MOLHADO
    { id: 'parte-II', parte: 'II', zona: 'porto', fundo: { img: IMG('atracadouros'), kb: 'in', dim: .62, clima: 'poeira' },
      cartao: { num: 'II', nome: T('Ouro Molhado', 'Wet Gold'), epigrafe: T('O sol come quem não paga.', 'The sun eats whoever does not pay.'), fonte: T('prece dos Queimados', 'prayer of the Burned') } },

    { id: 'b01', zona: 'porto', fundo: { img: IMG('atracadouros'), kb: 'in', dim: .42, foco: '55% 50%', clima: 'poeira' }, capitular: true,
      sons: [{ voz: 'b01-atracadouros', p: 0 }],
      texto: [
        T('Os Atracadouros da Maré ficam onde o mar entra no deserto e desiste. Meia dúzia de cais de pedra preta, barcos puxados para a areia e, atrás de tudo, os Picos de Cinza soltando fumaça para um céu que nunca chove.', 'The Tide Moorings sit where the sea comes into the desert and gives up. Half a dozen piers of black stone, boats dragged up onto the sand and, behind it all, the Ash Peaks breathing smoke into a sky that never rains.'),
        T('Eu vinha a cada lua nova trocar ouro por água. Os Queimados nunca me perguntaram de onde vinha um ouro sempre molhado, e me deram o nome que dão às coisas que não entendem e pagam bem: Ouro Molhado.', 'I came every new moon to trade gold for water. The Burned never asked me where a gold that was always wet came from, and they gave me the name they give to things they do not understand that pay well: Wet Gold.'),
        T('Antes de encostar, fiz o que fazia sempre.', 'Before coming alongside, I did what I always did.'),
      ],
      escolha: { id: 'cais', pergunta: T('Antes de pisar no cais:', 'Before stepping onto the pier:'), opcoes: [
        { id: 'apagar', tom: 'frieza', luz: ate(6), txt: T('Apagar tudo, até a última linha.', 'Put it all out, down to the last line.'),
          resultado: [T('Apaguei da testa aos dedos. Sem luz, sou um velho de pele clara demais para o sol do deserto, e é só isso que os Queimados veem.', 'I went dark from forehead to fingers. Without the light I am an old man with skin too pale for the desert sun, and that is all the Burned see.')] },
        { id: 'pulsos', tom: 'curiosidade', luz: ate(32), txt: T('Apagar o rosto e deixar os pulsos debaixo do pano.', 'Put out my face and leave the wrists under the cloth.'),
          resultado: [T('Apaguei o rosto e o pescoço. Nos pulsos, debaixo do pano, deixei um resto aceso, por teimosia ou por hábito de mar.', 'I put out my face and neck. At the wrists, under the cloth, I left a little lit, from stubbornness or from a habit of the sea.')] },
        { id: 'aceso', luzMin: 60, tom: 'ironia', flag: 'desceu_aceso', aviso: T('Oyelu viu a luz.', 'Oyelu saw the light.'), txt: T('Descer aceso. Vinte e um anos é muito tempo para voltar a fingir.', 'Go ashore lit. Twenty-one years is a long time to go back to pretending.'),
          resultado: [T('Desci aceso. Dois meninos que remendavam rede pararam de remendar. Uma mulher puxou o filho pelo braço. Ninguém correu. Os Queimados já viram coisa pior sair do mar.', 'I went ashore lit. Two boys mending a net stopped mending. A woman pulled her son away by the arm. No one ran. The Burned have seen worse things come out of the sea.')] },
      ] } },

    { id: 'b02', zona: 'porto', fundo: { img: IMG('oyelu'), kb: 'in', dim: .4, foco: '30% 40%', lado: 'dir', clima: 'poeira' }, capitular: true,
      texto: [
        T('Oyelu vende água e carne na ponta do terceiro cais. É velha, tem os braços riscados de cicatrizes de brasa do pulso ao ombro, uma para cada inimigo cujo sangue deu ao sol, e me cobra o dobro do que cobra dos outros desde o primeiro ano.', 'Oyelu sells water and meat at the end of the third pier. She is old, her arms are scored with brand scars from wrist to shoulder, one for each enemy whose blood she has given to the sun, and she has charged me double what she charges anyone else since the first year.'),
        T('Nunca reclamei, e ela nunca deixou de cobrar. Em vinte anos, foi o mais perto que cheguei de ter uma conhecida.', 'I never complained, and she never stopped charging. In twenty years, it was the closest I came to having an acquaintance.'),
        se((st) => !!st.f.desceu_aceso, T('Ela olhou para os meus braços acesos, depois para o meu rosto, e cobrou o triplo.', 'She looked at my lit arms, then at my face, and charged triple.')),
        se((st) => !!st.f.navio_viu, T('— Ouro Molhado. Os de Redom falam de uma lanterna de afogado no mar. — Ela cuspiu de lado. — Falam dela com medo. Gosto disso.', '— Wet Gold. The Redom men talk about a drowned man’s lantern out at sea. — She spat to one side. — They talk about it scared. I like that.')),
      ],
      dialogo: { interlocutor: 'Oyelu', rodadas: [
        { id: 'oyelu1', antes: [T('— Quatro moedas? Isso é água para quatro dias, e carne para dois. O ouro anda pouco, Ouro Molhado.', '— Four coins? That is water for four days, and meat for two. The gold is running thin, Wet Gold.')], opcoes: [
          { id: 'pagar', tom: 'frieza', txt: T('Pagar o que ela pede.', 'Pay what she asks.'),
            resposta: [T('Pus as moedas na tábua. Ela mordeu uma, por costume, e empurrou na minha direção dois odres de água e um pedaço de carne seca embrulhado em folha.', 'I put the coins on the plank. She bit one, out of habit, and pushed two skins of water and a piece of dried meat wrapped in a leaf toward me.')] },
          { id: 'barganhar', tom: 'ironia', txt: T('“Na lua passada, o mesmo valia seis dias.”', '“Last moon, the same bought six days.”'),
            resposta: [T('— Na lua passada a coluna de Redom ainda não tinha passado pela Garganta para beber as nossas fontes. — Ela empurrou dois odres e a carne. — Agora a água custa o que custa.', '— Last moon Redom’s column had not yet come through the Gorge to drink our springs. — She pushed two skins and the meat toward me. — Now water costs what it costs.')] },
          { id: 'gelo', tom: 'ternura', luz: 4, flag: 'gelo_oyelu', aviso: T('Oyelu vai lembrar disso.', 'Oyelu will remember that.'), txt: T('Fazer gelo num pote, debaixo da tábua, e oferecer junto.', 'Make ice in a pot, under the plank, and offer it as well.'),
            resposta: [T('Pedi o frio à água do odre, e ele veio de má vontade, porque ali tudo é fogo. Ela tocou o gelo com a ponta do dedo e tirou o dedo depressa, depois tocou outra vez. Não cobrou a carne.', 'I asked the water in the skin for cold, and it came grudgingly, because everything there is fire. She touched the ice with a fingertip and pulled it back quickly, then touched it again. She did not charge for the meat.')] },
        ] },
        { id: 'oyelu2', antes: [T('— A coluna de Redom passou faz um mês. Dois mil, dos bons. Beberam a fonte de Kesh até a lama e não pediram. Redom não compra. Redom bebe.', '— Redom’s column came through a month ago. Two thousand, the good ones. They drank Kesh’s spring down to the mud and did not ask. Redom does not buy. Redom drinks.')], opcoes: [
          { id: 'aliados', tom: 'curiosidade', txt: T('“Vocês são homens, eles também. Nunca pensaram em ficar do lado deles?”', '“You are men, and so are they. Did you never think of taking their side?”'),
            resposta: [T('— Eles rezam para um homem de ferro e uma mulher de balança. Nós damos sangue ao sol. — Ela mostrou os braços. — Para Redom, isto aqui é coisa de bicho. E nós vendemos aos Grakh. Quem vende ao Grakh, para Redom, é Grakh.', '— They pray to a man of iron and a woman with scales. We give blood to the sun. — She showed me her arms. — To Redom, this is animal business. And we sell to the Grakh. Whoever sells to the Grakh, to Redom, is Grakh.'),
              T('Disse isso sem raiva. Os Queimados não lutam por ninguém. Vendem a quem paga e somem nos Picos quando Redom passa.', 'She said it without anger. The Burned fight for no one. They sell to whoever pays and vanish into the Peaks when Redom comes through.')] },
          { id: 'grakh', tom: 'curiosidade', txt: T('“E os Grakh? Nunca quiseram estas terras?”', '“And the Grakh? Did they never want this land?”'),
            resposta: [T('— Estas terras? — Oyelu riu com os dentes que restavam. — Aqui só tem cinza e fonte escondida. Uma fonte dá para dez. A horda deles bebe um poço por dia. — Apontou o norte com o queixo. — Quando a areia fica ruim, os Grakh sobem atrás dos parentes. Sempre foi assim.', '— This land? — Oyelu laughed with the teeth she had left. — There is only ash here and hidden springs. One spring is enough for ten. Their horde drinks a well a day. — She pointed north with her chin. — When the sand turns bad, the Grakh go up after their kin. It was always that way.')] },
          { id: 'ir', tom: 'frieza', txt: T('Pegar os odres e ir.', 'Take the skins and go.'),
            resposta: [T('Peguei os odres. Ela segurou o meu pulso antes que eu me virasse.', 'I took the skins. She caught my wrist before I could turn.')] },
        ] },
        { id: 'oyelu3', antes: [T('— Outra coisa. Os meus batedores viram homens de bronze nas dunas do poente. Centenas. Andam sem parar e sem beber, batendo o chão em três.', '— One more thing. My scouts saw men of bronze in the western dunes. Hundreds. They walk without stopping and without drinking, beating the ground in threes.'),
          T('Ela bateu três vezes na tábua com o nó do dedo, e parou.', 'She knocked three times on the plank with a knuckle, and stopped.')], opcoes: [
          { id: 'lado', tom: 'curiosidade', trai: { luz: 6 }, txt: T('“Para que lado eles andam?”', '“Which way are they walking?”'),
            resposta: [T('— Para o sul. Para onde foi Redom. — Ela me olhou com mais atenção do que eu gosto. — Ouro Molhado, você ficou branco.', '— South. Where Redom went. — She looked at me more closely than I like. — Wet Gold, you have gone white.')] },
          { id: 'bebe', tom: 'ironia', trai: { luz: 6 }, txt: T('“Bronze que não bebe. Deve ser ótimo para o seu negócio.”', '“Bronze that does not drink. That must be wonderful for business.”'),
            resposta: [T('— Para o meu, não. — Ela não riu. — Quem não bebe não compra.', '— Not for mine. — She did not laugh. — Whoever does not drink does not buy.')] },
          { id: 'cala', silencio: true, tom: 'frieza', trai: { luz: 6 },
            resposta: [T('Não respondi. Ela repetiu as três batidas na tábua, para ver o que acontecia no meu rosto, e alguma coisa aconteceu, porque ela parou.', 'I did not answer. She repeated the three knocks on the plank, to see what happened to my face, and something did, because she stopped.')] },
        ] },
      ] },
      depois: [T('Os de bronze não andam aos centos por nada. A última vez que vi tantos juntos, eles abriam as portas de uma cidade por dentro.', 'The bronze ones do not walk by the hundred for nothing. The last time I saw so many together, they were opening the gates of a city from the inside.')] },

    { id: 'b03', zona: 'porto', fundo: { img: IMG('barco-cais'), kb: 'in', dim: .45, foco: '50% 60%', clima: 'poeira' },
      sons: [{ voz: 'b03-esperar', p: 3 }],
      texto: [
        T('Voltei ao barco com a água, a carne e as três batidas na cabeça.', 'I went back to the boat with the water, the meat and the three knocks in my head.'),
        T('Podia remar de volta. O mar ainda era largo, e os de bronze não entram nele. Vinte e um anos de prova.', 'I could row back out. The sea was still wide, and the bronze ones do not go into it. Twenty-one years of proof.'),
        T('Mas o mar se enchia de velas brancas, o ouro ficava raro, e em algum lugar ao sul havia centenas de Tacets andando para onde tinham ido dois mil homens de Redom, e, entre uns e outros, o que restava da Pira.', 'But the sea was filling up with white sails, the gold was getting scarce, and somewhere to the south there were hundreds of Tacets walking toward where two thousand Redom men had gone, and, between the one and the other, whatever was left of the Pyre.'),
        T('Eu tinha saído do deserto para tirar os de bronze do caminho dos Grakh. Se eles tinham voltado ao caminho, o que eu fiz no mar durante vinte e um anos foi esperar.', 'I had left the desert to take the bronze ones out of the Grakh’s way. If they were back in the way, then what I had done at sea for twenty-one years was wait.'),
      ],
      escolha: { id: 'barco', pergunta: T('O barco:', 'The boat:'), opcoes: [
        { id: 'vender', tom: 'ironia', txt: T('Vendê-lo a Oyelu.', 'Sell it to Oyelu.'),
          resultado: [T('Oyelu pagou pelo barco a metade do que valia e me olhou como se tivesse sido roubada. Negócio é isso.', 'Oyelu paid half of what the boat was worth and looked at me as if she had been robbed. That is what a deal is.')] },
        { id: 'afundar', tom: 'frieza', txt: T('Abrir a quilha e deixá-lo afundar.', 'Open the keel and let it sink.'),
          resultado: [T('Abri a quilha rachada com o calcanhar e empurrei o barco para a água funda. Ele afundou sem pressa, como tudo o que me pertenceu. Quem mora na água não deixa pegada.', 'I opened the cracked keel with my heel and pushed the boat out into deep water. It sank without hurry, like everything that ever belonged to me. Whoever lives in the water leaves no footprint.')] },
        { id: 'amarrar', tom: 'ternura', flag: 'barco_guardado', txt: T('Amarrá-lo no cais e pagar a Oyelu para guardá-lo.', 'Tie it to the pier and pay Oyelu to keep it.'),
          resultado: [T('Paguei a Oyelu com a última moeda para guardar o barco até eu voltar.', 'I paid Oyelu my last coin to keep the boat until I came back.'),
            T('— E se não voltar?', '— And if you do not?'), T('— Então o barco é seu.', '— Then the boat is yours.'),
            T('Ela guardou a moeda. Nenhum de nós achou que eu fosse voltar.', 'She put the coin away. Neither of us thought I would come back.')] },
      ] } },

    { id: 'b04', zona: 'porto', fundo: { img: IMG('estrada-picos'), kb: 'in', dim: .45, foco: '50% 50%', clima: 'areia' },
      texto: [T('Antes que eu fosse, Oyelu me estendeu um odre vazio de couro de cabra e esperou que eu dissesse com o que enchê-lo.', 'Before I left, Oyelu held out an empty goatskin and waited for me to say what to fill it with.')],
      escolha: { id: 'odre', pergunta: T('No odre:', 'In the skin:'), opcoes: [
        { id: 'vinho', tom: 'ironia', aoEscolher: (st) => { st.cantil = 4; }, txt: T('Vinho de cacto.', 'Cactus wine.'),
          resultado: [T('— Vinho de cacto, então. — Ela encheu e me olhou por cima do odre. — Ouro Molhado bebe?', '— Cactus wine, then. — She filled it and looked at me over the skin. — Wet Gold drinks?'),
            T('— Bebia. Faz tempo.', '— I used to. A long time ago.'),
            T('Ela pendurou o odre no meu ombro sem dizer mais nada. Os Queimados não perguntam duas vezes.', 'She hung the skin on my shoulder without another word. The Burned do not ask twice.')] },
        { id: 'agua', tom: 'frieza', luz: 2, aoEscolher: (st) => { st.cantil = 0; }, txt: T('Água. Só água.', 'Water. Only water.'),
          resultado: [T('Ela encheu de água. No deserto, a água é a única coisa que nunca me fez esquecer nada.', 'She filled it with water. In the desert, water is the only thing that has never made me forget anything.')] },
      ] } },

    { id: 'b05', zona: 'deserto', fundo: { img: IMG('estrada-picos'), kb: 'out', dim: .5, foco: '50% 50%', clima: 'areia' },
      texto: [
        T('Fui para o poente a pé, do mesmo modo que tinha chegado ao mar: com os pés na areia, que é das poucas coisas que amei sem reservas.', 'I went west on foot, the same way I had come to the sea: with my feet in the sand, which is one of the few things I have loved without reservation.'),
        se(temPedra, T('{P1} ia no fundo do embrulho, no mesmo pano de sempre. Toquei nela por cima do pano antes de sair.', '{P1} rode at the bottom of the bundle, in the same old cloth. I touched it through the cloth before leaving.')),
      ] },

    // ===================================================== III · O COMPASSO
    { id: 'parte-III', parte: 'III', zona: 'deserto', fundo: { img: IMG('dunas-noite'), kb: 'in', dim: .62, clima: 'estrelas' },
      cartao: { num: 'III', nome: T('O Compasso', 'The Count'), epigrafe: T('Os servos varrem as praças no compasso de três, para que ninguém confunda o passo deles com o passo de um vivo.', 'The servants sweep the squares in a count of three, so that no one mistakes their step for the step of the living.'), fonte: T('inscrição numa porta das Cidades-Espelho', 'inscription on a door of the Mirror Cities') } },

    { id: 'c01', zona: 'deserto', fundo: { img: IMG('coluna-tacets'), kb: 'in', dim: .4, foco: '60% 50%', clima: 'estrelas' }, capitular: true, bebe: true,
      sons: [{ s: 'assets/audio/tacet_passos.mp3', p: 3, v: .45 }, { voz: 'c01-pensar', p: -1 }],
      texto: [
        T('Andei dois dias para o poente sem ouvir nada além do vento, que no deserto fala muito e não diz coisa alguma.', 'I walked west for two days hearing nothing but the wind, which in the desert talks a great deal and says nothing at all.'),
        T('Na segunda noite, com a testa encostada na areia fria, achei o compasso.', 'On the second night, with my forehead against the cold sand, I found the count.'),
        T('Ouvir assim é a concentração do meu povo. Pensa-se para baixo, até os pés, e o chão fica com a voz alta. No gelo era fácil. A areia engole metade do que passa por ela, e o resto chega torto.', 'Listening like that is the focus of my people. You think downward, all the way to your feet, and the ground grows loud. On the ice it was easy. Sand swallows half of whatever passes through it, and the rest arrives crooked.'),
        T('Um, dois, três. Um, dois, três. Centenas de pés de bronze e de pedra, tão juntos que soavam como um só, muito longe, indo para o sul.', 'One, two, three. One, two, three. Hundreds of feet of bronze and stone, so close together they sounded like one, very far away, going south.'),
        T('Subi a duna seguinte e os vi. Uma fila sem fim, brilhando fraco sob as estrelas, andando sem pressa e sem parar. Eu nunca tinha visto tantos fora de uma cidade.', 'I climbed the next dune and saw them. An endless line, glinting faintly under the stars, walking without hurry and without stopping. I had never seen so many outside a city.'),
        se((st) => !!st.f.lua, T('Era a terceira noite sem lua.', 'It was the third night without a moon.')),
        T('Para segui-los sem ser visto, eu teria de ouvi-los. E para ouvi-los, teria de pensar.', 'To follow them unseen, I would have to hear them. And to hear them, I would have to think.'),
      ],
      minijogo: 'compasso',
      depois: (st) => { const r = st.jogos.compasso || {};
        return [r.vistos ? T('Uma vez um deles virou o rosto para trás e me achou aceso. O compasso quebrou para quatro, e eu me deitei escuro na areia até ele voltar ao três.', 'Once one of them turned its face back and found me lit. The count broke into four, and I lay dark in the sand until it went back to three.')
            : T('Segui-os por três noites, sempre a uma duna de distância, e nenhum deles virou o rosto para mim.', 'I followed them for three nights, always a dune behind, and not one of them turned its face toward me.'),
          (r.errados || 0) >= 2 ? T('Perdi-os em duas bifurcações e só os achei pelas pegadas, antes que o vento as apagasse.', 'I lost them at two forks and found them again only by their footprints, before the wind could wipe them out.') : null].filter(Boolean); } },

    { id: 'c02', zona: 'deserto', fundo: { img: IMG('crista-vale'), kb: 'in', dim: .42, foco: '55% 55%', clima: 'poeira' }, capitular: true, bebe: true,
      pensa: [{ id: 'kronk', voz: 'p-kronk', atraso: 11000, luz: 3, tomSeguir: 'ternura', t: T('Em algum lugar ali embaixo.', 'Somewhere down there.'),
        mais: [T('Em algum lugar daqueles acampamentos havia um Grakh de vinte e um anos com o nome do primeiro som que fez. Eu tinha deixado que ele fizesse barulho. Agora ele estava entre dois mil homens de Redom e algumas centenas de coisas de bronze, e eu, numa duna.', 'Somewhere in those camps there was a Grakh of twenty-one, named for the first sound he ever made. I had let him be loud. Now he was between two thousand Redom men and a few hundred bronze things, and I was on a dune.')] }],
      texto: [
        T('Na terceira manhã os de bronze pararam numa depressão entre as dunas, todos ao mesmo tempo, e ficaram de pé, imóveis, virados para o sul.', 'On the third morning the bronze ones stopped in a hollow between the dunes, all at the same moment, and stood there, motionless, facing south.'),
        T('Do alto da duna eu vi para onde olhavam. Adiante havia um poço com acampamentos em volta, pequenos e espalhados. O que restava da Pira. Do outro lado, vinda do rumo das Goelas, uma coluna de poeira longa e reta, de gente que marcha no mesmo passo.', 'From the top of the dune I saw what they were looking at. Ahead there was a well with camps around it, small and scattered. Whatever was left of the Pyre. On the far side, coming from the direction of the Gullets, a long straight column of dust, of people marching in step.'),
        T('Dois mil, tinha dito Oyelu. Dos bons.', 'Two thousand, Oyelu had said. The good ones.'),
        T('Os de bronze estavam entre uns e outros, esperando alguma coisa que eu não sabia o que era.', 'The bronze ones stood between the two, waiting for something I could not name.'),
      ],
      escolha: { id: 'crista', pergunta: T('Da crista:', 'From the crest:'), opcoes: [
        { id: 'descer', tom: 'ternura', flag: 'tentou_descer', txt: T('Descer até a Pira e avisá-los.', 'Go down to the Pyre and warn them.'),
          resultado: [T('Dei três passos duna abaixo. Para que me ouvissem eu teria de chegar perto, e para chegar perto, de dia, entre dois exércitos e centenas de olhos de bronze, teria de ser outra coisa que não um Lúmae.', 'I took three steps down the dune. For them to hear me I would have to get close, and to get close, by day, between two armies and hundreds of bronze eyes, I would have to be something other than a Lúmae.'),
            T('Voltei para a crista. Foram os três passos mais compridos que dei em um século.', 'I went back to the crest. They were the longest three steps I had taken in a century.')] },
        { id: 'ficar', tom: 'frieza', txt: T('Ficar e olhar.', 'Stay and watch.'),
          resultado: [T('Fiquei. É o que eu sei fazer melhor: estar longe e ver.', 'I stayed. It is what I do best: be far away and see.')] },
      ] } },

    // ===================================================== IV · A BOCA SECA BEBE
    { id: 'parte-IV', parte: 'IV', zona: 'batalha', fundo: { img: IMG('batalha-longe'), kb: 'in', dim: .62, clima: 'poeira' },
      cartao: { num: 'IV', nome: T('A Boca Seca Bebe', 'The Dry Mouth Drinks'), epigrafe: T('E a esse dia a Capital deu o nome de Quando a Boca Seca Bebeu Dois Mil.', 'And to that day the Capital gave the name When the Dry Mouth Drank Two Thousand.'), fonte: T('crônicas da Capital Branca', 'chronicles of the White Capital') } },

    { id: 'd01', zona: 'batalha', fundo: { video: VID('batalha-longe'), img: IMG('batalha-longe'), dim: .38, foco: '50% 55%', clima: 'poeira' }, capitular: true, bebe: true,
      sons: [{ voz: 'd01-longe', p: 0 }, { sfx: 'guerra-comeca', p: 1, v: .35 }],
      texto: [
        T('Assisti de longe. Eu já tinha feito isso uma vez.', 'I watched from far away. I had done that once before.'),
        (st) => (rota8(st) === 'A'
          ? T('A água veio antes de qualquer carga. Saiu do poço maior de uma vez, em pé, mais alta que as dunas, e andou pelo vale até a crista onde Redom estava formado.', 'The water came before any charge. It came out of the largest well all at once, standing, taller than the dunes, and walked down the valley to the crest where Redom stood in formation.')
          : T('Redom desceu a crista em carga, e a água veio no meio dela. Saiu do poço maior de uma vez, em pé, mais alta que as dunas, e engoliu a carga pela metade.', 'Redom came down the crest in a charge, and the water came in the middle of it. It came out of the largest well all at once, standing, taller than the dunes, and swallowed half the charge.')),
        T('Nenhuma água do mundo faz aquilo sozinha. Alguém estava pedindo, e não pedia com cortesia.', 'No water in the world does that on its own. Someone was asking, and not asking politely.'),
        T('Os de bronze se moveram então, todos de uma vez, e o compasso que eu ouvia havia três noites quebrou para quatro.', 'Then the bronze ones moved, all at once, and the count I had been hearing for three nights broke into four.'),
      ],
      escolha: { id: 'olhar', pergunta: T('De tão longe, Aheryn olha para:', 'From so far off, Aheryn watches:'), opcoes: [
        { id: 'bronze', tom: 'curiosidade', flag: 'viu_bronze', txt: T('Os de bronze.', 'The bronze ones.'),
          resultado: [T('Desceram a duna contra a linha de Redom sem desviar um passo. Passaram ao lado dos acampamentos da Pira sem se virar para eles. E a linha de Redom, que dali era um risco escuro na areia, começou a se dobrar.', 'They went down the dune against Redom’s line without turning a step aside. They passed beside the Pyre’s camps without turning toward them. And Redom’s line, which from there was a dark stroke on the sand, began to bend.')] },
        { id: 'agua', tom: 'curiosidade', flag: 'viu_conjuradora', riscavel: true, se: sobrio, motivo: T('os olhos turvos de vinho', 'my eyes blurred with wine'), txt: T('A água.', 'The water.'),
          resultado: [T('No alto da crista, onde a água tinha batido, uma figura pequena girava os braços, e a água girava com ela, em cordas, em chicotes, cortando a gente de Redom aos dez. Era a primeira conjuradora que eu via em mais de um século.', 'At the top of the crest, where the water had struck, a small figure was swinging her arms, and the water swung with her, in ropes, in whips, cutting down Redom’s people ten at a time. She was the first conjurer I had seen in more than a century.'),
            T('E os de bronze passavam por ela, a um palmo, e não a tocavam.', 'And the bronze ones passed her, a hand’s breadth away, and did not touch her.')] },
        { id: 'grakh', tom: 'ternura', flag: 'viu_grande', txt: T('Os Grakh.', 'The Grakh.'),
          resultado: [T('Os Grakh subiram a duna atrás do bronze, entrando pelos buracos que ele abria. Na frente ia um mais alto que todos, e mesmo dali se via que os outros abriam caminho para ele. Lá no meio da linha de Redom, um ponto parou de lutar com os outros e foi na direção dele.', 'The Grakh came up the dune behind the bronze, pouring through the holes it made. At the front went one taller than the rest, and even from there you could see the others making way for him. Out in the middle of Redom’s line, one point stopped fighting the others and went toward him.')] },
      ] } },

    { id: 'd02', zona: 'eclipse', classe: 'eclipse', estado: 'alerta', fundo: { img: IMG('eclipse-longe'), kb: 'in', dim: .35, foco: '50% 35%', clima: 'cinza' }, capitular: true, bebe: true,
      sons: [{ sfx: 'eclipse-cai', p: 1, v: .6 }, { sfx: 'sol-volta', p: -1, v: .5 }],
      trai: { luz: 10, atraso: 6500, texto: [T('No escuro, a minha luz subiu sozinha, até o pescoço, como sobe quando tenho medo. Apaguei-a com as duas mãos sobre o peito.', 'In the dark my light rose on its own, up to the neck, the way it rises when I am afraid. I put it out with both hands pressed to my chest.')] },
      texto: [
        T('No meio da tarde, a luz ficou rala.', 'In the middle of the afternoon, the light grew thin.'),
        T('Olhei para cima, e o dia estava sendo comido.', 'I looked up, and the day was being eaten.'),
        (st) => (st.f.lua ? T('Eu tinha contado as noites sem lua e mesmo assim não estava pronto. Na primeira vez que vi aquilo, uma criança nasceu logo depois, debaixo das minhas mãos.', 'I had counted the moonless nights and still I was not ready. The first time I saw it, a child was born soon after, under my hands.')
          : T('Na primeira vez que vi aquilo, uma criança nasceu logo depois, debaixo das minhas mãos.', 'The first time I saw it, a child was born soon after, under my hands.')),
        T('Lá embaixo, no escuro do dia comido, alguma coisa cresceu entre os Grakh. Daquela distância só vi que era grande demais para ser um deles, e que tudo em volta parou para olhar.', 'Down below, in the dark of the eaten day, something grew among the Grakh. From that distance I saw only that it was too big to be one of them, and that everything around it stopped to look.'),
        T('Depois o sol voltou pela borda, e a coisa grande estava caindo aos poucos, coberta de alguma coisa fina que brilhava. Flechas.', 'Then the sun came back around the edge, and the big thing was falling bit by bit, covered in something thin that glinted. Arrows.'),
      ] },

    { id: 'd03', zona: 'deserto', fundo: { img: IMG('vale-tarde'), kb: 'in', dim: .45, foco: '50% 55%', clima: 'poeira' },
      sons: [{ voz: 'd03-crista', p: 2 }, { voz: 'd03-desci', p: 3 }],
      texto: [
        T('Quando o barulho acabou, uma fila curta de gente saiu do vale a pé, para o lado das Goelas, carregando outros nos poucos cavalos que sobravam. Daquela distância eu não podia contá-los. Eram menos de cem.', 'When the noise ended, a short line of people left the valley on foot, toward the Gullets, carrying others on the few horses that were left. From that distance I could not count them. They were fewer than a hundred.'),
        T('Esperei. O último de bronze ainda se mexia no fundo do vale, e eu não desço onde o bronze se mexe. Quando ele parou, o sol já estava baixo.', 'I waited. The last of the bronze was still moving at the bottom of the valley, and I do not go down where bronze is moving. When it stopped, the sun was already low.'),
        T('Eu já tinha esperado numa crista uma vez, uma noite inteira, enquanto as luzes de uma cidade se apagavam de dentro para fora. Quando desci, só achei bronze andando entre os mortos.', 'I had waited on a crest once before, a whole night long, while the lights of a city went out from the inside. When I went down, I found only bronze walking among the dead.'),
        T('Desci.', 'I went down.'),
      ] },

    { id: 'd04', zona: 'campo', fundo: { img: IMG('ikk'), kb: 'in', dim: .4, foco: '35% 40%', lado: 'dir', clima: 'poeira' }, capitular: true,
      texto: [
        T('No vale, o único som era o das moscas, que chegam antes de qualquer um.', 'In the valley the only sound was the flies, which arrive before anyone.'),
        T('Perto dos acampamentos, atrás de um muro de pedras empilhadas às pressas, uma Grakh de arco me esperava de joelhos, com uma flecha puxada e uma perna amarrada no próprio couro. Atrás dela, encolhidos, alguns velhos e um bando de crias.', 'Near the camps, behind a wall of stones piled in a hurry, a Grakh with a bow was waiting for me on her knees, an arrow drawn and one leg bound in her own hide. Behind her, huddled, a few old ones and a pack of children.'),
        T('A flecha apontava para o meu peito. A mão que a segurava tremia.', 'The arrow was pointed at my chest. The hand that held it was shaking.'),
      ],
      dialogo: { interlocutor: 'Ikk', rodadas: [
        { id: 'ikk1', antes: [T('— Velho parar. Velho dar mais um passo, Ikk furar.', '— Old one stop. Old one take one more step, Ikk pierce.')], opcoes: [
          { id: 'maos', tom: 'frieza', txt: T('Abrir as mãos e mostrar que estão vazias.', 'Open my hands and show they are empty.'),
            resposta: [T('Ela olhou as minhas mãos, vazias e velhas, e não baixou o arco.', 'She looked at my hands, empty and old, and did not lower the bow.'), T('— Mão vazia matar também. Redom ensinar.', '— Empty hand kill too. Redom teach.')] },
          { id: 'lingua', tom: 'ternura', txt: T('“Eu trazer água. Ikk beber.”', '“I bring water. Ikk drink.”'),
            resposta: [T('Ela piscou. Um velho de pele clara falando a língua dela devia ser a última coisa que esperava ver depois daquele dia. Baixou a flecha um palmo.', 'She blinked. A pale old man speaking her language must have been the last thing she expected to see after that day. She lowered the arrow a hand’s breadth.')] },
          { id: 'luz', tom: 'curiosidade', luz: 6, flag: 'ikk_luz', aviso: T('Ikk viu a luz.', 'Ikk saw the light.'), txt: T('Puxar o pano do pulso e mostrar a luz.', 'Pull the cloth back from my wrist and show the light.'),
            resposta: [T('A luz saiu do pulso e subiu pelo braço. Ikk baixou o arco até o chão.', 'The light came out of my wrist and climbed my arm. Ikk lowered the bow to the ground.'),
              T('— Velho da luz. — Disse para os de trás, depois para mim. — Velhos contar. Velho da luz fazer Maior nascer, dia comido. Ikk achar que velhos mentir.', '— Old one of the light. — She said it to the ones behind her, then to me. — Old ones tell. Old one of the light make Biggest be born, eaten day. Ikk think old ones lie.'),
              T('Vinte e um anos. Eu ainda não tinha asas, mas já tinha virado história de velho.', 'Twenty-one years. I did not have wings yet, but I had already become an old ones’ story.')] },
        ] },
        { id: 'ikk2', antes: (st) => [st.escolhas.ikk1 === 'luz' ? T('— Velho chegar tarde.', '— Old one come late.') : T('— Velho querer o quê?', '— Old one want what?')], opcoes: [
          { id: 'agua', tom: 'ternura', flag: 'deu_agua', txt: T('Dar a ela o odre de água.', 'Give her the skin of water.'),
            resposta: [T('Ela bebeu metade depressa demais, soluçou, e passou o resto para trás, para as crias, sem tirar os olhos de mim.', 'She drank half too fast, hiccupped, and passed the rest back to the children, without taking her eyes off me.')] },
          { id: 'perguntar', tom: 'curiosidade', txt: T('“O que aconteceu aqui?”', '“What happened here?”'),
            resposta: [T('— Redom vir. Bronze vir. Água vir. Maior vir. — Ela apontou o vale com a ponta da flecha. — Todo mundo morrer.', '— Redom come. Bronze come. Water come. Biggest come. — She pointed at the valley with the arrowhead. — Everyone die.')] },
          { id: 'cala', silencio: true, tom: 'frieza',
            resposta: [T('Fiquei calado, e ela deixou.', 'I kept quiet, and she let me.')] },
        ] },
      ] },
      depois: [T('Ikk não me deixou chegar perto das crias. Deixou que eu fosse ao vale.', 'Ikk would not let me near the children. She let me go into the valley.')] },

    { id: 'd05', zona: 'campo', fundo: { img: IMG('campo'), kb: 'in', dim: .4, foco: '50% 55%', clima: 'poeira' },
      texto: [
        T('O sol baixava. Eu tinha luz até ele tocar as dunas e, depois disso, só a minha, que eu não queria acender ali.', 'The sun was going down. I had light until it touched the dunes, and after that only my own, which I did not want to light there.'),
        T('Fui ler os mortos. Um corpo diz pouco. Cem corpos, deitados como caíram, dizem para onde cada um estava virado.', 'I went to read the dead. One body says little. A hundred bodies, lying as they fell, say which way each one was facing.'),
      ],
      minijogo: 'campo',
      sonsDepois: [{ voz: 'd05-porque', p: -1 }],
      depois: (st) => { const r = st.jogos.campo || {};
        return [r.certas >= 2 ? T('Os de bronze tinham lutado do lado dos Grakh.', 'The bronze ones had fought on the Grakh’s side.') : T('Levei mais tempo do que devia, mas cheguei lá. Os de bronze tinham lutado do lado dos Grakh.', 'It took me longer than it should have, but I got there. The bronze ones had fought on the Grakh’s side.'),
          T('Os Tacets foram feitos pelo meu povo para varrer praças e carregar pedra. Numa única noite eu os vi abrir as portas da nossa cidade por dentro, e desde então caçam Lúmae vivos e conjuradores fortes, e mais nada.', 'The Tacets were made by my people to sweep squares and carry stone. In a single night I saw them open the gates of our city from the inside, and ever since they have hunted living Lúmae and strong conjurers, and nothing else.'),
          T('Naquele vale tinham descido do poente para lutar ao lado dos Grakh, contra Redom. E tinham passado a um palmo de uma conjuradora sem tocá-la.', 'In that valley they had come down from the west to fight beside the Grakh, against Redom. And they had passed a hand’s breadth from a conjurer without touching her.'),
          T('Por quê?', 'Why?')]; } },

    { id: 'd06', zona: 'campo', fundo: { img: IMG('gup-kronk'), kb: 'in', dim: .38, foco: '50% 55%', clima: null }, capitular: true,
      sons: [{ sfx: 'choro-gup', p: 1, v: .55 }, { voz: 'd06-som', p: 3 }],
      texto: [
        T('Já era quase noite quando ouvi o choro.', 'It was nearly night when I heard the crying.'),
        T('Um Grakh pequeno estava agachado no meio do vale, em cima de um corpo três vezes maior que ele. Chorava como os Grakh choram, para fora, alto, com raiva, e entre um choro e outro dizia a mesma palavra.', 'A small Grakh was crouched in the middle of the valley, over a body three times his size. He was crying the way the Grakh cry, outward, loud, angry, and between one sob and the next he said the same word.'),
        T('— Kronk. Kronk. Kronk.', '— Kronk. Kronk. Kronk.'),
        T('Era o som. Eu o tinha ouvido pela primeira vez saindo de uma cria, numa roda de cem Grakh calados, e o tinha ouvido virar nome na boca de uma mãe que morria.', 'It was the sound. I had heard it for the first time coming out of a newborn, in a ring of a hundred silent Grakh, and I had heard it become a name in the mouth of a dying mother.'),
        T('O corpo estava deitado de lado, virado para os acampamentos, no meio de uma poça que já não aumentava. Atrás da coxa, um corte fundo. Na mão, ainda, o cabo de uma maça.', 'The body lay on its side, turned toward the camps, in the middle of a pool that was no longer spreading. Behind the thigh, a deep cut. In the hand, still, the haft of a mace.'),
        se(denteFicou, T('No pescoço dele, numa corda, um dente de bicho. Eu conhecia aquele dente. Vinte e um anos antes, a mãe dele o pôs num couro diante de mim, e eu disse que ela ficasse com ele.', 'Around his neck, on a cord, an animal’s tooth. I knew that tooth. Twenty-one years before, his mother had set it on a hide in front of me, and I had told her to keep it.')),
        se(dorghAqui, T('A poucos passos, um Grakh de topete preto, com uma cicatriz comprida no rosto e um corte antigo no braço, estava deitado de costas, com três lanças de Redom no peito.', 'A few steps away, a Grakh with a black topknot, a long scar down his face and an old cut on his arm lay on his back, three Redom spears in his chest.')),
        T('Era o maior Grakh que eu já tinha visto, e eu o tinha visto caber nas duas mãos de Hessa.', 'He was the biggest Grakh I had ever seen, and I had seen him fit in Hessa’s two hands.'),
        T('Ajoelhei do outro lado do corpo. O pequeno parou de chorar e mostrou os dentes para mim.', 'I knelt on the other side of the body. The little one stopped crying and bared his teeth at me.'),
      ] },

    // ===================================================== V · O FIO
    { id: 'parte-V', parte: 'V', zona: 'campo', fundo: { img: IMG('veias-noite'), kb: 'in', dim: .65, clima: 'estrelas' },
      cartao: { num: 'V', nome: T('O Fio', 'The Thread'), epigrafe: T('Dumael, dumael, corvethune sæl’orin.', 'Dumael, dumael, corvethune sæl’orin.'), fonte: T('louvor Lúmae, quarto verso', 'Lúmae hymn, fourth verse') } },

    { id: 'e01', zona: 'campo', fundo: { img: IMG('aheryn-ajoelhado'), kb: 'in', dim: .4, foco: '45% 45%', clima: 'estrelas' }, capitular: true, bebe: true,
      texto: [
        T('Encostei dois dedos no pescoço dele. Lá dentro, muito fundo, alguma coisa ainda batia, de longe em longe, como bate numa porta quem já não espera resposta.', 'I put two fingers to his throat. Inside, very deep, something was still beating, now and then, the way someone knocks on a door who no longer expects an answer.'),
        T('Não havia graxa cinza que fechasse aquilo. Não havia tintura nem frio a quem pedir. Havia um fio, e eu sabia onde ele estava.', 'There was no grey grease that would close that. There was no tincture, no cold to ask. There was a thread, and I knew where it was.'),
        T('Na roda, vinte e um anos antes, eu tinha puxado dois fios. Desde então, nenhum.', 'In the ring, twenty-one years before, I had pulled two threads. Since then, none.'),
        se(temPedra, T('{P1} pesava no fundo do embrulho. Tirei-a do pano, olhei para ela, guardei-a de volta. Não era hora para pedras.', '{P1} weighed at the bottom of the bundle. I took it out of its cloth, looked at it, and put it back. It was no time for stones.')),
      ],
      escolha: { id: 'motivo', pergunta: T('O que fez Aheryn ajoelhar de vez:', 'What made Aheryn kneel for good:'), opcoes: [
        { id: 'gup', tom: 'ternura', txt: T('O pequeno, que voltou a chamar o nome.', 'The little one, who began calling the name again.'),
          resultado: [T('O pequeno tinha recomeçado. Kronk. Kronk. Mais baixo, sem raiva, como se chama alguém que está no outro cômodo. Eu nunca consegui resistir a isso, e é tarde para aprender.', 'The little one had started again. Kronk. Kronk. Quieter now, without anger, the way you call someone who is in the next room. I have never been able to resist that, and it is late to learn.')] },
        { id: 'pergunta', tom: 'curiosidade', txt: T('A pergunta: por que o bronze lutou ao lado deles.', 'The question: why the bronze fought beside them.'),
          resultado: [T('Eu queria saber por quê. A única coisa no mundo capaz de me dizer por que o bronze lutou ao lado dos Grakh estava do outro lado do pano. Fui o melhor do meu povo exatamente nesse tipo de curiosidade, e foi ela que nos matou.', 'I wanted to know why. The only thing in the world that could tell me why the bronze had fought beside the Grakh was on the other side of the cloth. I was the best of my people at exactly that kind of curiosity, and it was what killed us.')] },
        { id: 'chega', tom: 'frieza', txt: T('Um século de fuga. Chega.', 'A century of running. Enough.'),
          resultado: [T('Eu estava cansado. De apagar, de remar, de assistir do alto de uma duna. Se puxar aquele fio acendesse em mim tudo o que os de bronze procuram, que viessem. Seria a primeira coisa em um século que eu teria escolhido.', 'I was tired. Of going dark, of rowing, of watching from the top of a dune. If pulling that thread lit in me everything the bronze ones look for, let them come. It would be the first thing in a century I had chosen.')] },
      ] } },

    { id: 'e02', zona: 'campo', dourado: () => true, fundo: { clip: CLIP('veias'), img: IMG('aheryn-acende'), dim: .35, foco: '50% 45%', clima: 'estrelas' },
      sons: [{ voz: 'e02-pano', p: 0 }, { voz: 'e02-luz', p: 2 }],
      texto: [
        T('Há a magia que pede e a magia que não pede. A segunda é enfiar a mão no pano de que o mundo é feito e puxar um fio. Na roda eu tinha puxado dois e voltado. Desta vez o fio não estava aqui. Estava indo embora, e para trazê-lo eu teria de ir atrás.', 'There is the magic that asks and the magic that does not. The second is reaching into the cloth the world is made of and pulling a thread. In the ring I had pulled two and come back. This time the thread was not here. It was leaving, and to bring it back I would have to go after it.'),
        T('Encostei as mãos no peito dele e parei de segurar a luz.', 'I laid my hands on his chest and stopped holding the light down.'),
        T('Ela subiu de uma vez, toda, e o vale ficou de ouro até as dunas.', 'It rose all at once, all of it, and the valley turned gold out to the dunes.'),
        se(marcado, T('Pelo antebraço onde o bronze fechou, nada passou. A luz deu a volta, como sempre.', 'Through the forearm where the bronze had closed, nothing came. The light went around it, as always.')),
        T('Então segui o fio para fora de mim.', 'Then I followed the thread out of myself.'),
      ],
      minijogo: 'fio',
      aoTerminar: (st, r, h) => { h.mudaLuz(12 - st.luz); },
      depois: [] },

    { id: 'e03', zona: 'mesa', classe: 'mesa', fundo: { img: IMG('mesa'), kb: 'in', dim: .22, foco: '50% 45%', clima: null }, capitular: true,
      sons: [{ voz: 'e03-mesa', p: 0 }, { voz: 'e03-borda', p: 3 }],
      texto: [
        T('Do outro lado do pano não havia vale, nem noite, nem corpo. Havia uma mesa.', 'On the other side of the cloth there was no valley, no night, no body. There was a table.'),
        T('Não sei de que era feita. Sei que era a coisa mais antiga que eu já tinha visto, e que tudo o que existe estava espalhado em cima dela em fios de luz finos como cabelo: o deserto, o mar, a Capital Branca, o meu povo morto.', 'I do not know what it was made of. I know it was the oldest thing I had ever seen, and that everything there is lay spread across it in threads of light as fine as hair: the desert, the sea, the White Capital, my dead people.'),
        T('Em volta dela, quatro cadeiras. Nas quatro, quatro figuras sentadas, maiores do que qualquer coisa que tenha corpo.', 'Around it, four chairs. In the four, four figures seated, larger than anything that has a body.'),
        T('Eu tinha chegado perto daquela mesa uma vez, há mais de um século, e foi o que matou o meu povo. Foi por isso que me deram o Título. Não sobrou vivo quem saiba pronunciá-lo, mas na língua dos homens ele quer dizer O que Viu a Borda. Agora eu estava do lado de dentro.', 'I had come close to that table once, more than a century ago, and it was what killed my people. That is why they gave me the Title. No one is left alive who can pronounce it, but in the language of men it means He Who Saw the Edge. Now I was on the inside.'),
      ] },

    { id: 'e04a', zona: 'mesa', classe: 'mesa', fundo: { img: IMG('vontade-aelith'), kb: 'in', dim: .3, foco: '50% 35%', clima: null },
      texto: [
        T('A primeira que reconheci tinha o rosto do meu povo.', 'The first one I recognised had the face of my people.'),
        T('A mesma simetria, as mesmas linhas debaixo da pele da testa, do pescoço, do peito. Mas as linhas dela estavam escuras, translúcidas e apagadas, e eu já as tinha visto assim.', 'The same symmetry, the same lines beneath the skin of the forehead, the throat, the chest. But her lines were dark, translucent and unlit, and I had seen them like that before.'),
        T('Na noite do Apagar, enquanto eu esperava na crista, uma figura assim andou pelas ruas da nossa cidade sem pressa nenhuma, e as luzes se apagavam em volta dela, uma a uma, de dentro para fora. Quem estava perto parava de acender. Pensar deixava de servir. Era a que apagava.', 'On the night of the Putting Out of the Lights, while I waited on the crest, a figure like that walked through the streets of our city in no hurry at all, and the lights went out around her, one by one, from the inside. Whoever was near stopped being able to light. Thinking stopped being of any use. She was the one who put out.'),
        T('Ela estava sentada à mesa, com o rosto de todos os meus mortos. Os fios que saíam das mãos dela desciam até o vale, até cada um dos de bronze que eu tinha seguido por três noites.', 'She sat at the table with the face of all my dead. The threads that came from her hands went down to the valley, to every one of the bronze ones I had followed for three nights.'),
        T('Os de bronze não tinham deixado a conjuradora passar por descuido. Alguém não os tinha deixado tocá-la.', 'The bronze ones had not let the conjurer pass by oversight. Someone had not let them touch her.'),
      ] },

    { id: 'e04b', zona: 'mesa', classe: 'mesa', fundo: { img: IMG('vontade-korath'), kb: 'in', dim: .3, foco: '50% 35%', clima: null },
      texto: [
        T('A segunda cadeira era de um homem entre homem e outra coisa, de pele que lembrava pedra cinzenta.', 'The second chair belonged to a man between a man and something else, with skin like grey stone.'),
        T('Na noite do Apagar, alguém assim lutou nos nossos portões. De armadura, sem pressa, um por um. Nunca golpeava primeiro e nunca recuava, e quando um dos nossos caía de joelhos diante dele, esperava que se levantasse. Daquela crista eu ouvia a armadura dele nas lajes da praça. Era o único, naquela noite, que parecia estar lutando.', 'On the night of the Putting Out, someone like that fought at our gates. In armour, without hurry, one at a time. He never struck first and he never stepped back, and when one of ours fell to his knees before him, he waited for him to stand. From that crest I could hear his armour on the flagstones of the square. He was the only one, that night, who seemed to be fighting.'),
        T('À mesa, estava curvado para a frente, com uma das mãos no peito. Dos dedos dele saíam fios que desciam até o vale, e quase todos estavam cortados. Dois mil, menos uma fila curta.', 'At the table he was bent forward, one hand on his chest. From his fingers came threads that went down to the valley, and nearly all of them were cut. Two thousand, less one short line.'),
      ] },

    { id: 'e04c', zona: 'mesa', classe: 'mesa', fundo: { img: IMG('vontade-thrym'), kb: 'in', dim: .3, foco: '50% 35%', clima: null },
      texto: [
        T('A terceira era enorme, entre Grakh e Aug, maior que as outras duas juntas.', 'The third was enormous, between Grakh and Aug, bigger than the other two together.'),
        T('Na noite do Apagar, o maior de todos entrou pelos portões abertos rindo, com uma horda atrás. Eu me lembrava do riso.', 'On the night of the Putting Out, the biggest of them all came in through the open gates laughing, with a horde behind him. I remembered the laugh.'),
        T('Sentado ali, não ria. Os olhos estavam apagados. Mas, quando olhei para ele, o vale voltou de relance: no escuro do dia comido, uma coisa grande demais para ser Grakh, de pé entre o caído e uma mulher de espada, rindo, coberta de flechas.', 'Sitting there, he did not laugh. His eyes were dark. But when I looked at him, the valley came back in a flash: in the dark of the eaten day, something too big to be a Grakh, standing between the fallen one and a woman with a sword, laughing, covered in arrows.'),
        T('Era a mesma coisa. Tinha vindo naquele dia, e tinha ido embora.', 'It was the same thing. It had come that day, and it had gone.'),
        T('E de dentro dele descia um fio mais grosso que os outros, até o vale, até o peito do Grakh debaixo das minhas mãos.', 'And from inside him a thread thicker than the others went down to the valley, to the chest of the Grakh under my hands.'),
      ] },

    { id: 'e04d', zona: 'mesa', classe: 'mesa', fundo: { img: IMG('vontade-vespera'), kb: 'in', dim: .3, foco: '50% 35%', clima: null },
      texto: [
        T('A quarta tinha escamas que pegavam uma luz que não havia ali, entre Nymae e Meré.', 'The fourth had scales that caught a light that was not there, between Nymae and Meré.'),
        T('Na noite do Apagar, os nossos deixaram entrar uma mulher pela porta pequena, uma que trazia água. Nenhum dos nossos a leu, porque já não havia quem conseguisse ler nada. Naquela noite, a água das fontes ficou amarga.', 'On the night of the Putting Out, our people let a woman in through the small door, one who brought water. None of us read her, because there was no one left who could read anything. That night the water in the fountains turned bitter.'),
        T('Os olhos dela também estavam apagados. Quando olhei, o vale voltou de relance: a figura pequena na crista, com o chicote de água, caindo na lama com a cabeça aberta. A conjuradora.', 'Her eyes were dark too. When I looked, the valley came back in a flash: the small figure on the crest, with the whip of water, falling into the mud with her head split open. The conjurer.'),
        T('Era a mesma mulher da porta pequena. O mesmo rosto.', 'It was the same woman from the small door. The same face.'),
      ] },

    { id: 'e05', zona: 'mesa', classe: 'mesa', fundo: { img: IMG('mesa'), kb: 'out', dim: .22, foco: '50% 45%', clima: null },
      sons: [{ voz: 'e05-vontades', p: 3 }, { voz: 'e05-brasa', p: 4 }],
      texto: [
        T('Entendi de uma vez, como o meu povo entendia as coisas antes de as tabelas queimarem.', 'I understood it all at once, the way my people used to understand things before the tables burned.'),
        T('As figuras da mesa não descem. Mandam. Mandam um pedaço de si, sem lembrança, com uma tarefa só, e o pedaço anda entre nós como gente. A que apagava. O homem dos portões. O que ria. A da porta pequena. Se eu encontrasse aquela mulher num cais, ela não saberia quem eu era, nem o que tinha feito.', 'The figures at the table do not come down. They send. They send a piece of themselves, with no memory, with a single task, and the piece walks among us like a person. The one who put out. The man at the gates. The one who laughed. The one at the small door. If I met that woman on a pier, she would not know who I was, nor what she had done.'),
        T('Os quatro tinham mandado os seus pedaços juntos uma vez, para apagar o meu povo, o único que conseguia olhar para aquela mesa sem enlouquecer. E naquele dia, três deles tinham mandado os seus contra o quarto. O povo do homem da armadura veio ao deserto com os seus melhores, e a Boca Seca os bebeu.', 'The four had sent their pieces together once, to put out my people, the only ones who could look at that table without going mad. And that day, three of them had sent theirs against the fourth. The people of the man in armour came to the desert with their best, and the Dry Mouth drank them.'),
        T('Não sei como chamá-los. O meu povo, nas tabelas que queimaram, os chamava de as Vontades. Lembrei da palavra ali, como se lembra o nome de um parente morto.', 'I do not know what to call them. My people, in the tables that burned, called them the Wills. I remembered the word there, the way you remember the name of a dead relative.'),
        T('A que tinha o rosto do meu povo virou o rosto para mim. Não me viu. Olhou para onde eu estava como se olha para uma brasa caída fora do fogo.', 'The one with the face of my people turned her face toward me. She did not see me. She looked at where I was the way you look at an ember fallen outside the fire.'),
        T('Então o fio, que eu ainda segurava, deu um tranco.', 'Then the thread, which I was still holding, jerked.'),
      ] },

    { id: 'e06', zona: 'campo', fundo: { img: IMG('kronk-respira'), kb: 'in', dim: .38, foco: '50% 50%', clima: 'estrelas' }, capitular: true,
      sons: [{ voz: 'e06-respira', p: 1 }, { sfx: 'kronk-respira', p: 1, v: .6 }],
      texto: [
        T('Voltei para o vale de uma vez, num tranco.', 'I came back to the valley all at once, with a jolt.'),
        T('Debaixo das minhas mãos, o peito do Grakh subiu. Desceu. Subiu.', 'Under my hands, the Grakh’s chest rose. Fell. Rose.'),
        T('O pequeno, que tinha se deitado em cima da barriga dele, subiu e desceu junto.', 'The little one, who had lain down on his belly, rose and fell with it.'),
        T('O pequeno gritou alguma coisa que não era o nome.', 'The little one shouted something that was not the name.'),
        (st) => (punho(st) === 'tocar' ? T('A mão dele, que segurava o cabo da maça, abriu, achou o meu dedo e fechou em volta dele. Da primeira vez, eu tinha conseguido tirar o dedo de volta.', 'His hand, which had been holding the haft of the mace, opened, found my finger and closed around it. The first time, I had managed to take my finger back.')
          : punho(st) === 'naoTocar' ? T('A mão dele, que segurava o cabo da maça, abriu. Da primeira vez eu não a tinha tocado. Desta vez pus o dedo nela, e ela fechou.', 'His hand, which had been holding the haft of the mace, opened. The first time I had not touched it. This time I put my finger in it, and it closed.')
            : T('A mão dele soltou o cabo da maça e ficou aberta na areia, ao lado da minha.', 'His hand let go of the haft of the mace and lay open in the sand, beside mine.')),
        T('Depois disso, não me lembro de mais nada até o amanhecer.', 'After that, I remember nothing until dawn.'),
      ] },

    // ===================================================== VI · A BRASA
    { id: 'parte-VI', parte: 'VI', zona: 'amanhecer', fundo: { img: IMG('amanhecer-vale'), kb: 'in', dim: .62, clima: 'poeira' },
      cartao: { num: 'VI', nome: T('A Brasa', 'The Ember'), epigrafe: T('nós, os perdidos, achamos o caminho', 'we, the lost, have found the way'), fonte: T('louvor Lúmae, segundo verso', 'Lúmae hymn, second verse') } },

    { id: 'f01', zona: 'amanhecer', fundo: { img: IMG('aheryn-poco'), kb: 'in', dim: .4, foco: '45% 45%', clima: 'poeira' }, capitular: true,
      sons: [{ voz: 'f01-zumbido', p: 0 }],
      texto: [
        T('Acordei com a boca cheia de areia e um zumbido baixo no fundo dos ouvidos, que foi embora quando prestei atenção nele e voltou quando parei de prestar.', 'I woke with my mouth full of sand and a low hum at the back of my ears, which went away when I paid attention to it and came back when I stopped.'),
        T('Fui ao poço beber. A água tinha gosto de ovo podre, e na superfície dela havia um velho com o cabelo mais branco do que o meu.', 'I went to the well to drink. The water tasted of rotten eggs, and on its surface there was an old man with hair whiter than mine.'),
        T('Puxei uma mecha para a frente dos olhos. Era o meu.', 'I pulled a lock down in front of my eyes. It was mine.'),
        T('Do outro lado do pano, alguma coisa tinha ficado com a cor dele.', 'On the other side of the cloth, something had kept its colour.'),
        se((st) => st.escolhas.motivo === 'chega', T('Eu tinha ido até lá meio disposto a não voltar. Voltei com o cabelo branco e um zumbido no ouvido. Há trocas piores.', 'I had gone there half willing not to come back. I came back with white hair and a hum in my ears. There are worse trades.')),
        T('Atrás de mim, alguém comia.', 'Behind me, someone was eating.'),
      ] },

    { id: 'f02', zona: 'amanhecer', fundo: { img: IMG('kronk-come'), kb: 'in', dim: .4, foco: '50% 45%', clima: 'poeira' }, capitular: true,
      sons: [{ sfx: 'kronk-grrum', p: 3, v: .7 }],
      texto: [
        T('O Grakh estava sentado de pernas cruzadas no meio do vale, com o corte da coxa amarrado num pedaço de couro, comendo carne seca tirada do alforje de algum morto de Redom. O pequeno dormia no colo dele.', 'The Grakh was sitting cross-legged in the middle of the valley, the cut on his thigh bound with a strip of hide, eating dried meat taken from the pack of some dead Redom soldier. The little one was asleep in his lap.'),
        T('Comia sem parar, com os dois estômagos. Parou quando me viu.', 'He was eating without stopping, with both stomachs. He stopped when he saw me.'),
        T('Olhou para mim de cima a baixo, sem pressa, como a mãe dele olhou para ele no dia em que nasceu.', 'He looked me over from top to bottom, taking his time, the way his mother had looked at him the day he was born.'),
        T('A barriga dele roncou alto. GRRUM. O pequeno acordou, olhou para ele e voltou a dormir.', 'His belly rumbled loudly. GRRUM. The little one woke, looked at him, and went back to sleep.'),
        T('— VELHO FICAR BRANCO.', '— OLD ONE GO WHITE.'),
      ],
      dialogo: { interlocutor: 'Kronk', rodadas: [
        { id: 'k1', opcoes: [
          { id: 'nome', tom: 'ternura', flag: 'disse_nome9', txt: T('“Meu nome é Aheryn.”', '“My name is Aheryn.”'),
            resposta: (st) => respostaNome(st) },
          { id: 'onde', tom: 'curiosidade', txt: T('“Onde você esteve?”', '“Where were you?”'),
            resposta: [T('Ele pensou. Pensar custava a ele, e ele pagava sem reclamar.', 'He thought. Thinking cost him, and he paid without complaint.'),
              T('— KRONK NÃO SABER. LÁ NÃO TER CHEIRO. KRONK CHEIRAR, CHEIRAR, NADA. — Bateu no próprio peito com a mão aberta. — KRONK SER BRASA. FOGO GRANDE, MAIOR QUE TUDO. KRONK DENTRO DO FOGO. FOGO QUENTE, BOM. DEPOIS VELHO PUXAR.', '— KRONK NOT KNOW. THERE NOT HAVE SMELL. KRONK SMELL, SMELL, NOTHING. — He struck his own chest with an open hand. — KRONK BE EMBER. BIG FIRE, BIGGER THAN EVERYTHING. KRONK INSIDE THE FIRE. FIRE HOT, GOOD. AFTER, OLD ONE PULL.'),
              T('— Eu puxei você de volta.', '— I pulled you back.'),
              T('— VELHO PUXAR. — Ele me olhou com alguma coisa parecida com censura. — FOGO ERA BOM.', '— OLD ONE PULL. — He looked at me with something close to reproach. — FIRE WAS GOOD.')] },
          { id: 'comer', tom: 'ironia', txt: T('“Coma. Depois conversamos.”', '“Eat. We will talk afterwards.”'),
            resposta: [T('— KRONK JÁ COMER. — Ele me estendeu um pedaço de carne. Na mão dele, o pedaço parecia pequeno. Na minha, era o almoço de três dias.', '— KRONK ALREADY EAT. — He held out a piece of meat to me. In his hand the piece looked small. In mine, it was lunch for three days.'),
              T('Comemos juntos, calados.', 'We ate together, in silence.')] },
        ] },
        { id: 'k2', antes: (st) => (st.escolhas.k1 === 'onde' ? [T('— VELHO VER O FOGO?', '— OLD ONE SEE THE FIRE?')]
          : [T('Quando acabou a carne, ele bateu no próprio peito com a mão aberta.', 'When the meat was gone, he struck his own chest with an open hand.'),
            T('— KRONK MORRER. KRONK SABER. LÁ NÃO TER CHEIRO, NENHUM. KRONK SER BRASA. FOGO GRANDE, MAIOR QUE TUDO. KRONK DENTRO. — Franziu a testa. — VELHO PUXAR KRONK PARA FORA. VELHO VER O FOGO?', '— KRONK DIE. KRONK KNOW. THERE NOT HAVE SMELL, NONE. KRONK BE EMBER. BIG FIRE, BIGGER THAN EVERYTHING. KRONK INSIDE. — He frowned. — OLD ONE PULL KRONK OUT. OLD ONE SEE THE FIRE?')]), opcoes: [
          { id: 'tudo', tom: 'curiosidade', flag: 'contou_tudo', aviso: T('Kronk vai lembrar disso.', 'Kronk will remember that.'), txt: T('Contar a ele tudo o que viu à mesa.', 'Tell him everything you saw at the table.'),
            resposta: [T('Contei. A mesa, as quatro cadeiras, a que apagava, o homem da armadura, a mulher de escamas, e o maior de todos, que ria, de cujo peito descia um fio grosso até o dele.', 'I told him. The table, the four chairs, the one who put out, the man in armour, the woman with scales, and the biggest of them all, who laughed, from whose chest a thick thread came down to his.'),
              T('Ele ouviu até o fim, mastigando. Quando acabei, apontou para o lugar onde a coisa grande tinha caído na véspera. Ali agora só havia flechas e um resto de luz fraca na areia.', 'He listened to the end, chewing. When I finished, he pointed at the place where the big thing had fallen the day before. Now there was only arrows there and a last of faint light in the sand.'),
              T('— MAIOR?', '— BIGGEST?'), T('— O Maior.', '— The Biggest.'),
              T('— MAIOR SENTAR NA MESA. — Ele pensou nisso. — MAIOR SENTAR. GRAKH LUTAR.', '— BIGGEST SIT AT THE TABLE. — He thought about it. — BIGGEST SIT. GRAKH FIGHT.'),
              T('E não disse mais nada sobre aquilo.', 'And he said nothing more about it.')] },
          { id: 'parte', tom: 'ternura', flag: 'contou_parte', txt: T('Contar só do fogo.', 'Tell him only about the fire.'),
            resposta: [T('— Vi o fogo. Era grande.', '— I saw the fire. It was big.'),
              T('— GRANDE. — Ele concordou, satisfeito por alguém mais ter visto. — KRONK NÃO MENTIR.', '— BIG. — He agreed, pleased that someone else had seen it. — KRONK NOT LIE.')] },
          { id: 'nada', tom: 'frieza', flag: 'nao_contou', aviso: T('Kronk vai lembrar disso.', 'Kronk will remember that.'), txt: T('Não contar nada.', 'Tell him nothing.'),
            resposta: [T('— Não vi nada. Eu estava ocupado puxando você.', '— I saw nothing. I was busy pulling you.'),
              T('Ele me olhou como os Grakh olham para a carne antes de comer, para saber se está boa. Não disse que não acreditava.', 'He looked at me the way the Grakh look at meat before eating it, to see whether it is good. He did not say he did not believe me.')] },
        ] },
        { id: 'k3', se: (st) => st.escolhas.k1 !== 'nome', antes: [T('Ele limpou a boca com as costas da mão e apontou o queixo para mim.', 'He wiped his mouth with the back of his hand and jutted his chin at me.'), T('— VELHO TER NOME?', '— OLD ONE HAVE NAME?')], opcoes: [
          { id: 'nome3', tom: 'ternura', flag: 'disse_nome9', txt: T('“Aheryn.”', '“Aheryn.”'), resposta: (st) => respostaNome(st) },
        ] },
      ] },
      depois: [] },

    { id: 'f03', zona: 'amanhecer', fundo: { img: IMG('ikk-crias'), kb: 'in', dim: .42, foco: '40% 45%', clima: 'poeira' },
      texto: [
        se(dorghAqui, T('Kronk foi até o Grakh de topete e ficou de pé ao lado dele.', 'Kronk went to the Grakh with the topknot and stood beside him.')),
        se(dorghAqui, T('— DORGH. — Disse para mim, apontando. Depois não disse mais nada. Eu nunca tinha visto um Grakh calado diante de um morto.', '— DORGH. — He said it to me, pointing. Then he said nothing more. I had never seen a Grakh silent before one of the dead.')),
        (st) => (ikkGosta(st) ? [T('Ikk veio mancando até ele, apoiada no arco, e deu um soco no ombro dele com toda a força que tinha.', 'Ikk came limping up to him, leaning on her bow, and punched him in the shoulder with all the strength she had.'),
          T('— Kronk morrer, Kronk voltar. Kronk dever comida para Ikk.', '— Kronk die, Kronk come back. Kronk owe food to Ikk.')]
          : [T('Ikk ficou onde estava, atrás do muro, com as crias. Olhou para Kronk de pé e não baixou o arco de todo.', 'Ikk stayed where she was, behind the wall, with the children. She looked at Kronk on his feet and did not lower her bow all the way.')]),
        (st) => (tukk(st) ? (tukkSemBraco(st) ? T('Tukk, o que eu tinha arrastado para fora da linha nas Goelas vinte e um anos antes, agora velho e com o toco do braço amarrado em couro, olhou para Kronk de pé, depois para mim, e disse, sem riso:', 'Tukk, whom I had dragged out of the line at the Gullets twenty-one years before, old now, the stump of his arm bound in leather, looked at Kronk on his feet, then at me, and said, without a laugh:')
          : T('Tukk, o que eu tinha arrastado para fora da linha nas Goelas vinte e um anos antes, agora velho e de dreads grisalhos, olhou para Kronk de pé, depois para mim, e disse, sem riso:', 'Tukk, whom I had dragged out of the line at the Gullets twenty-one years before, old now and grey in his dreadlocks, looked at Kronk on his feet, then at me, and said, without a laugh:'))
          : T('Um dos velhos, de dreads grisalhos e mãos cinzentas de cinza, olhou para Kronk de pé, depois para mim, e disse, sem riso:', 'One of the old ones, grey in his dreadlocks, his hands grey with ash, looked at Kronk on his feet, then at me, and said, without a laugh:')),
        T('— Dia ser comido. Maior nascer.', '— Day be eaten. Biggest be born.'),
        T('Era a segunda vez que eu ouvia aquilo. Na primeira, eu também estava ajoelhado na areia.', 'It was the second time I had heard it. The first time, I had been kneeling in the sand as well.'),
        T('— MAIOR MORRER. — Kronk apontou para o monte de flechas. — KRONK NÃO SER MAIOR. KRONK SER KRONK.', '— BIGGEST DIE. — Kronk pointed at the mound of arrows. — KRONK NOT BE BIGGEST. KRONK BE KRONK.'),
      ] },

    { id: 'f04', zona: 'amanhecer', fundo: { img: IMG('poco-grupo'), kb: 'in', dim: .45, foco: '50% 55%', clima: 'poeira' },
      pensa: [{ id: 'gelo', voz: 'p-gelo', atraso: 14000, luz: 3, tomSeguir: 'ternura', t: T('O frio, onde o hino já funcionou uma vez.', 'The cold, where the hymn worked once before.'),
        mais: [T('No gelo eu sou mais forte. Os Aug me conhecem há cinquenta anos e nunca perguntaram o que eu sou. E foi lá que vivi mais tempo sem ser achado.', 'On the ice I am stronger. The Aug have known me for fifty years and never asked what I am. And it was there that I lived longest without being found.')] }],
      texto: [
        T('Eram poucos. Ikk, que não andava sem apoio. Seis velhos. Vinte e poucas crias. Kronk, e o pequeno que dormia encostado nele. Era o que restava da Pira.', 'They were few. Ikk, who could not walk without support. Six old ones. Twenty-odd children. Kronk, and the little one who slept leaning against him. That was what was left of the Pyre.'),
        T('— Redom voltar — disse Ikk. — Todo ano voltar.', '— Redom come back — said Ikk. — Every year come back.'),
        T('Ela tinha razão. A fila curta que saiu do vale chegaria às Goelas, das Goelas a notícia chegaria à Capital, e a Capital mandaria outra coluna, porque é o que Redom faz quando perde.', 'She was right. The short line that left the valley would reach the Gullets, from the Gullets the news would reach the Capital, and the Capital would send another column, because that is what Redom does when it loses.'),
      ],
      dialogo: { interlocutor: 'Ikk', rodadas: [
        { id: 'n1', antes: [T('— Ir para onde? — Ikk perguntou para mim, como se eu soubesse.', '— Go where? — Ikk asked me, as if I would know.')], opcoes: [
          { id: 'norte', tom: 'curiosidade', txt: T('“Para o norte. Para os Aug.”', '“North. To the Aug.”'),
            resposta: [T('— Aug. — O velho riu. — Velhos contar: quando a areia ficar ruim, Grakh subir para o norte. Parente esperar lá. Antes, subir pelo meio. Agora o meio ser de Redom. Quem subir pela beira do poente, Frígia matar.', '— Aug. — The old one laughed. — Old ones tell: when the sand go bad, Grakh go up north. Kin wait there. Before, go up through the middle. Now the middle be Redom’s. Who go up by the western edge, Frígia kill.')] },
          { id: 'costume', tom: 'ternura', txt: T('“O que os velhos faziam quando a areia ficava ruim?”', '“What did the old ones do when the sand went bad?”'),
            resposta: [T('— Subir para o norte — disse o velho. — Aug ser parente. Antes, subir pelo meio. Agora o meio ser de Redom. Quem subir pela beira do poente, Frígia matar.', '— Go up north — said the old one. — Aug be kin. Before, go up through the middle. Now the middle be Redom’s. Who go up by the western edge, Frígia kill.')] },
        ] },
        { id: 'n2', antes: [T('— NORTE LONGE — disse Kronk. — FRÍGIA MATAR. IKK NÃO ANDAR.', '— NORTH FAR — said Kronk. — FRÍGIA KILL. IKK NOT WALK.')], opcoes: [
          { id: 'baixo', tom: 'curiosidade', txt: T('“Há um caminho por baixo.”', '“There is a way underneath.”'),
            resposta: [T('— A menos de um dia daqui há uma cidade do meu povo, onde as torres zumbem. Embaixo dela correm galerias que passam por baixo de Frígia e saem no gelo, perto de onde vivem os Aug.', '— Less than a day from here there is a city of my people, where the towers hum. Under it run galleries that pass beneath Frígia and come out on the ice, near where the Aug live.'),
              T('— Ninguém andar lá — disse o velho.', '— Nobody walk there — said the old one.'),
              T('— Ninguém anda lá desde que o meu povo morreu. Por isso é o caminho.', '— Nobody has walked there since my people died. That is why it is the way.')] },
          { id: 'atalho', tom: 'ironia', txt: T('“Conheço um atalho. Vocês não vão gostar dele.”', '“I know a shortcut. You will not like it.”'),
            resposta: [T('— Há uma cidade do meu povo a menos de um dia daqui. As torres dela zumbem, e embaixo dela há galerias que passam por baixo de Frígia e saem no gelo, perto dos Aug. Ninguém anda lá desde que o meu povo morreu.', '— There is a city of my people less than a day from here. Its towers hum, and under it there are galleries that pass beneath Frígia and come out on the ice, near the Aug. Nobody has walked there since my people died.'),
              T('— Ikk não gostar — disse Ikk.', '— Ikk not like — said Ikk.'),
              T('— Eu avisei.', '— I warned you.')] },
        ] },
      ] },
      depois: [T('Ikk olhou para as crias. Olhou para o vale.', 'Ikk looked at the children. She looked at the valley.'), T('— Redom voltar — disse outra vez.', '— Redom come back — she said again.'), T('Era o sim dela.', 'It was her yes.')] },

    { id: 'f05', zona: 'deserto', fundo: { img: IMG('poente-tacets'), kb: 'in', dim: .4, foco: '70% 50%', clima: 'estrelas' }, capitular: true,
      sons: [{ s: 'assets/audio/tacet_passos.mp3', p: 1, v: .4 }, { sfx: 'compasso-quatro', p: 2, v: .6 }, { voz: 'f05-quatro', p: 2 }, { voz: 'f05-direcao', p: -1 }],
      texto: [
        T('Na última noite antes da partida, encostei a testa na areia por costume.', 'On the last night before we left, I put my forehead to the sand out of habit.'),
        T('Do poente, muito longe, vinha o compasso. Poucos, desta vez. Um, dois, três. Um, dois, três.', 'From the west, very far off, came the count. Few, this time. One, two, three. One, two, three.'),
        T('Depois quebrou para quatro.', 'Then it broke into four.'),
        T('Levantei a cabeça. Eu estava escuro da testa aos dedos e não tinha pensado em nada que acendesse.', 'I raised my head. I was dark from forehead to fingers and had thought of nothing that would light me.'),
        T('Do outro lado do fogo, o Grakh dormia de boca aberta, com o pequeno em cima da barriga. Debaixo da pele dele, no escuro, não havia luz nenhuma que eu pudesse ver.', 'On the other side of the fire, the Grakh was sleeping with his mouth open, the little one on top of his belly. Under his skin, in the dark, there was no light at all that I could see.'),
        T('O compasso andava na direção dele.', 'The count was walking toward him.'),
      ] },

    { id: 'f06', zona: 'amanhecer', fundo: { img: IMG('partida'), kb: 'out', dim: .42, foco: '50% 55%', clima: 'poeira' }, capitular: true,
      texto: [
        T('Partimos com o sol. Kronk levava Ikk nas costas e o pequeno no ombro, e não reclamou de nenhum dos dois.', 'We left with the sun. Kronk carried Ikk on his back and the little one on his shoulder, and complained about neither.'),
        T('As crias iam em fila atrás dele, imitando o andar dele. Uma delas imitava o meu.', 'The children went in a line behind him, copying his walk. One of them was copying mine.'),
      ],
      escolha: { id: 'caminho', pergunta: T('No caminho do norte:', 'On the road north:'), opcoes: [
        { id: 'apagar', tom: 'frieza', luz: ate(5), txt: T('Apagar a luz, como sempre.', 'Put out the light, as always.'),
          resultado: [T('Apaguei, linha por linha. Para os de bronze já não fazia diferença, porque agora tinham outro rastro para seguir. Fazia diferença para mim.', 'I put it out, line by line. To the bronze ones it no longer made any difference, because now they had another trail to follow. It made a difference to me.')] },
        { id: 'acesa', tom: 'ternura', luz: 30, txt: T('Deixar acesa. Já não é a mim que eles procuram.', 'Leave it lit. I am no longer the one they are looking for.'),
          resultado: [T('Deixei acesa. As crias olhavam para os meus pulsos e depois umas para as outras. À noite, sentavam perto de mim por causa do frio. Diziam que era por causa do frio.', 'I left it lit. The children looked at my wrists and then at each other. At night they sat close to me because of the cold. They said it was because of the cold.')] },
        { id: 'diario', se: temDiario, tom: 'curiosidade', luz: 6, txt: T('Escrever a décima terceira página do diário.', 'Write the thirteenth page of the diary.'),
          resultado: [T('Escrevi de pé, com a pouca luz que eu tinha:', 'I wrote it standing up, with what little light I had:'),
            T('“Décima terceira página. Vi a mesa. Eram quatro, como diziam as tabelas, e uma delas tem o rosto do meu povo. O Grakh que ajudei a nascer morreu ontem e almoçou hoje. Os de bronze, agora, seguem ele. Vamos para o norte. Pela primeira vez em um século, não vou sozinho.”', '“Thirteenth page. I saw the table. There were four, as the tables said, and one of them has the face of my people. The Grakh I helped to be born died yesterday and ate lunch today. The bronze ones follow him now. We are going north. For the first time in a century, I am not going alone.”')] },
      ] },
    },

    { id: 'f07', zona: 'amanhecer', fundo: { img: IMG('zumbido-longe'), kb: 'in', dim: .4, foco: '50% 45%', clima: 'poeira' },
      sons: [{ voz: 'f07-zumbido', p: 0 }, { voz: 'f07-cidade', p: 1 }, { sfx: 'zumbido-torres', p: 1, v: .5 }],
      texto: [
        T('No fundo dos ouvidos, o zumbido ia e vinha.', 'At the back of my ears, the hum came and went.'),
        T('Lá na frente, a menos de um dia, havia uma cidade inteira que fazia o mesmo som.', 'Up ahead, less than a day away, there was a whole city that made the same sound.'),
      ],
      fim: true },
  ],

  // ---------------------------------------------------------------- o que este capítulo deixa para o Cap. X
  estadoFinal: (st) => ({
    luz: Math.round(st.luz), turvo: st.turvo, bebidos: st.bebidos || 0, tom: st.tom, escolhas: st.escolhas,
    barco: st.escolhas.barco || null, odre: st.escolhas.odre || null, motivo: st.escolhas.motivo || null,
    kronkSabe: st.f.contou_tudo ? 'tudo' : st.f.contou_parte ? 'fogo' : st.f.nao_contou ? 'nada' : null,
    disseNome: !!st.f.disse_nome9, recadoHessa: !!(st.f.disse_nome9 && recado(st)),
    ikkViuLuz: !!st.f.ikk_luz, deuAgua: !!st.f.deu_agua, gelo: { kaimana: !!st.f.gelo_kaimana, oyelu: !!st.f.gelo_oyelu },
    navioViu: !!st.f.navio_viu, madrinhaRumor: !!st.f.madrinha_rumor, tentouDescer: !!st.f.tentou_descer,
    viu: { bronze: !!st.f.viu_bronze, conjuradora: !!st.f.viu_conjuradora, grande: !!st.f.viu_grande },
    tacetsCacamKronk: true, cabeloBranco: true, zumbido: true, dorghMorto: true, ikkViva: true,
    jogos: st.jogos,
  }),

  pontos: (st) => {
    const cp = st.jogos.compasso || {}, cm = st.jogos.campo || {}, fi = st.jogos.fio || {};
    const pC = Math.max(0, Math.round((cp.certos || 0) * 1600 + (cp.vistos ? 0 : 2400) - (cp.vistos || 0) * 600 + Math.max(0, 70 - (cp.pico || 70)) * 20));
    const pM = Math.max(0, Math.round((cm.lidas || 0) * 600 + (cm.certas || 0) * 1800 - (cm.erros || 0) * 500));
    const pF = Math.max(3000, Math.round(20000 - (fi.derrotas || 0) * 2500 - (fi.bronze || 0) * 300 + Math.min(2000, (fi.perfeitas || 0) * 60)));
    const partes = [['compasso', pC], ['campo', pM], ['fio', pF]];
    return { total: partes.reduce((a, [, v]) => a + v, 0), partes };
  },

  resumo: (st, lang) => {
    const t = (pt) => (lang === 'en' && window.LIVRO_EN[pt] != null ? window.LIVRO_EN[pt] : pt);
    const luz = Math.round(st.luz);
    const frase = luz >= 40 ? t(T('Aheryn foi para o norte aceso. Os de bronze não o procuram mais. Procuram o Grakh que ele trouxe de volta.', 'Aheryn went north lit. The bronze ones no longer look for him. They look for the Grakh he brought back.'))
      : t(T('Aheryn foi para o norte escuro, por um século de costume. Desta vez, não era ele que os de bronze seguiam.', 'Aheryn went north dark, out of a century of habit. This time, he was not the one the bronze ones were following.'));
    const n = voltaram(st);
    const revela = {
      img: IMG('laura-cartao'),
      olho: t(T('A mulher de espada que o Maior quis alcançar', 'The woman with the sword the Biggest tried to reach')),
      nome: 'Laura D’Orrose',
      titulo: t(T('a Lâmina, General-Rainha de Redom', 'the Blade, General-Queen of Redom')),
      texto: n != null ? (lang === 'en' ? `She came back to the Gullets with ${n} of two thousand. The Capital gave that day a name: When the Dry Mouth Drank Two Thousand.` : `Voltou às Goelas com ${n} de dois mil. A Capital deu um nome àquele dia: Quando a Boca Seca Bebeu Dois Mil.`)
        : t(T('Voltou às Goelas com menos de cem de dois mil. A Capital deu um nome àquele dia: Quando a Boca Seca Bebeu Dois Mil.', 'She came back to the Gullets with fewer than a hundred of two thousand. The Capital gave that day a name: When the Dry Mouth Drank Two Thousand.')),
      link: t(T('Capítulo VIII · Laura, a Lâmina', 'Chapter VIII · Laura, the Blade')),
    };
    const notas = [];
    notas.push(t(T('Os de bronze: agora seguem o Kronk. Ninguém vê a luz dele. Eles sentem.', 'The bronze ones: they follow Kronk now. No one sees his light. They feel it.')));
    if (st.f.disse_nome9 && recado(st)) notas.push(t(T('Hessa: o recado dela chegou a você, vinte e um anos depois, pela boca de quem ela criou.', 'Hessa: her message reached you, twenty-one years later, through the mouth of the one she raised.')));
    else if (st.f.disse_nome9) notas.push(t(T('Kronk sabe o seu nome. Hessa o disse uma vez, quando ele era pequeno.', 'Kronk knows your name. Hessa said it once, when he was small.')));
    notas.push(st.f.contou_tudo ? t(T('Kronk sabe da mesa, e de quem estava sentado nela.', 'Kronk knows about the table, and who sat at it.'))
      : st.f.contou_parte ? t(T('Kronk sabe que você também viu o fogo.', 'Kronk knows you saw the fire too.'))
        : st.f.nao_contou ? t(T('Kronk não sabe o que você viu. Não disse que acredita.', 'Kronk does not know what you saw. He did not say he believes you.')) : t(T('Kronk ainda não perguntou o que você viu.', 'Kronk has not yet asked what you saw.')));
    if (st.f.ikk_luz) notas.push(t(T('Ikk viu a luz e lembrou da história dos velhos.', 'Ikk saw the light and remembered the old ones’ story.')));
    if (st.f.gelo_kaimana) notas.push(t(T('Kaimana ganhou o gelo mesmo sem ouro para pagar.', 'Kaimana got the ice even without gold to pay for it.')));
    if (st.f.gelo_oyelu) notas.push(t(T('Oyelu tocou o gelo duas vezes. Não cobrou a carne.', 'Oyelu touched the ice twice. She did not charge for the meat.')));
    notas.push({ vender: t(T('O barco: vendido a Oyelu pela metade do que valia.', 'The boat: sold to Oyelu for half its worth.')), afundar: t(T('O barco: no fundo da Baía da Maré.', 'The boat: at the bottom of Tide Bay.')), amarrar: t(T('O barco: amarrado no terceiro cais, esperando por você.', 'The boat: tied to the third pier, waiting for you.')) }[st.escolhas.barco] || '');
    if (st.f.navio_viu) notas.push(t(T('Em Redom, os marinheiros falam de uma lanterna de afogado.', 'In Redom, the sailors talk about a drowned man’s lantern.')));
    if (st.f.tentou_descer) notas.push(t(T('Você deu três passos na direção da Pira antes da batalha.', 'You took three steps toward the Pyre before the battle.')));
    notas.push(t(T('O preço: o cabelo mais branco, e um zumbido que vai e vem.', 'The price: whiter hair, and a hum that comes and goes.')));
    const PERFIL = {
      ironia: T('Irônico até à mesa: viu as Vontades e ainda guardou uma piada para depois.', 'Wry even at the table: he saw the Wills and still kept a joke for later.'),
      ternura: T('Mais perto do que pretendia: desceu ao vale por um choro, e saiu dele com um bando de crias imitando o seu andar.', 'Closer than he meant to be: he went down into the valley for a cry, and came out of it with a pack of children copying his walk.'),
      frieza: T('Contido: fez o que era preciso, pelo tempo que era preciso. No fim, foi ele que desceu.', 'Contained: he did what was needed, for as long as it was needed. In the end, he was the one who went down.'),
      curiosidade: T('Ainda perguntando: atravessou o pano para saber por quê, e voltou sabendo.', 'Still asking: he crossed the cloth to find out why, and came back knowing.'),
    };
    const MOTIVO = { gup: T('O pequeno que chamava o nome', 'The little one calling the name'), pergunta: T('A pergunta', 'The question'), chega: T('Um século de fuga', 'A century of running') };
    const BARCO = { vender: T('Vendeu a Oyelu', 'Sold it to Oyelu'), afundar: T('Afundou', 'Sank it'), amarrar: T('Deixou amarrado', 'Left it tied up') };
    const ODRE = { vinho: T('Vinho de cacto', 'Cactus wine'), agua: T('Só água', 'Only water') };
    const KRONK = { tudo: T('Contou tudo', 'Told him everything'), parte: T('Contou só do fogo', 'Told him only about the fire'), nada: T('Não contou nada', 'Told him nothing') };
    const IKK = { maos: T('Mostrou as mãos vazias', 'Showed empty hands'), lingua: T('Falou na língua dela', 'Spoke her language'), luz: T('Mostrou a luz', 'Showed the light') };
    const CRISTA = { descer: T('Deu três passos para descer', 'Took three steps down'), ficar: T('Ficou e olhou', 'Stayed and watched') };
    const CAMINHO = { apagar: T('Apagou a luz', 'Put out the light'), acesa: T('Deixou acesa', 'Left it lit'), diario: T('Escreveu a décima terceira página', 'Wrote the thirteenth page') };
    const linhas = [];
    const add = (id, mapa, q) => { if (st.escolhas[id] && mapa[st.escolhas[id]]) linhas.push({ id, opcao: st.escolhas[id], q: t(q), a: t(mapa[st.escolhas[id]]) }); };
    add('motivo', MOTIVO, T('O que fez Aheryn puxar o fio', 'What made Aheryn pull the thread'));
    add('barco', BARCO, T('O barco de vinte e um anos', 'The boat of twenty-one years'));
    add('odre', ODRE, T('O que levou no odre', 'What he carried in the skin'));
    add('crista', CRISTA, T('Antes da batalha, na crista', 'Before the battle, on the crest'));
    add('ikk1', IKK, T('Diante do arco de Ikk', 'Facing Ikk’s bow'));
    add('k2', KRONK, T('O que contou ao Kronk sobre a mesa', 'What he told Kronk about the table'));
    add('caminho', CAMINHO, T('No caminho do norte', 'On the road north'));
    return { frase, revela, notas: notas.filter(Boolean), perfil: t(PERFIL[tomDom(st)]), linhas };
  },
};

// os textos com o nome da pedra do Cap. I ({P1}) são resolvidos na hora, já no idioma da leitura
window.LIVRO.subst = (s, st, tr) => {
  if (s.indexOf('{P1}') < 0) return s;
  const pd = st.c1 && st.c1.pedra, par = pd && nomePedra[pd.motivo];
  return s.replace(/\{P1\}/g, par ? tr(par[1]) : tr(T('A pedra', 'The stone')));
};
// para a extração do texto completo (o recado de Hessa e a resposta ao nome)
window.LIVRO._respostaNome = respostaNome; window.LIVRO._recado = RECADO;
