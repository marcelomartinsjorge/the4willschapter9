/* ==========================================================================
   AS QUATRO VONTADES · CAPÍTULO IX · AHERYN — O OUTRO LADO (roteiro interativo)
   --------------------------------------------------------------------------
   Cada texto vem em par: T('português', 'english'). O inglês é o original do
   jogo (é a língua da dublagem); o português é a tradução e é a chave.
   Aheryn narra no PRETÉRITO (único POV assim). Travessão só em diálogo.
   Grakh falam no infinitivo, em caixa normal. Kronk: falas e barriga em CAPS.
   O narrador do Aheryn diz "as Vontades"; ninguém mais diz deus, jogo, peça,
   tabuleiro ou vontade. O jogador nunca ouve os nomes dos deuses.
   Linha do tempo: dia −6 (o mar) · −5 (os Atracadouros) · −3 a 0 (o compasso)
   · 0 (a Boca Seca bebe; o campo; o outro lado, à noite) · +1 (a brasa) · +2 (a partida).
   O Aheryn chama os Tacets de Tacets (só os outros dizem "homens de bronze").
   A Luz não é interruptor: sobe com o pensar e o lembrar; apaga com meditação.
   Estado lido: aqv_estado.cap1 (pedra, marca de bronze, diário), cap5 (Luz final,
   Hessa, despedida, dente, punho), cap6 (Ikk, Dorgh), cap8 (rota, sobreviventes).
   Toda variável tem valor padrão: o capítulo funciona sem os anteriores.
   ========================================================================== */
window.LIVRO_EN = window.LIVRO_EN || {};
const T = (pt, en) => { if (en != null) window.LIVRO_EN[pt] = en; return pt; };
const se = (cond, t) => ({ se: cond, t });
// v4.0 · Kaimana: o que ela acha dele, somado das seis conversas do barco. O jogador não vê número, só o que ela faz.
// próxima (4 ou mais): ergue a onda e volta · amiga (1 a 3): ergue a onda · distante (0 ou menos): ninguém vem
const KAI = { kMoeda: { mao: 1, fique: -1 }, kGelo: { mao: 1, pequeno: 1 }, kLuz: { sol: 1, sim: 1 }, kRede: { buraco: 1, culpa: -1 }, kMadrinha: { medo: 1, historia: -1 }, kVolta: { quero: 1, moedas: 1, nao: -1 } };
const kai = (st) => Object.entries(KAI).reduce((n, [k, v]) => n + (v[st.escolhas[k]] || 0), 0);
const ANOS9 = [['01', .3, '0% 60%', null], ['03', .2, '20% 45%', 'estrelas'], ['07', .2, '30% 50%', 'estrelas'], ['12', .25, '20% 55%', null], ['16', .2, '20% 55%', null], ['21', .15, '20% 60%', 'estrelas']];   // arquivo, escurecimento, foco, clima
const besta = (st) => st.escolhas.navio === 'ficar' && st.escolhas.besta;
const usouMagia = (st) => !!besta(st) && (st.escolhas.besta === 'magia' || kai(st) < 1);
const veioOnda = (st) => !!besta(st) && !usouMagia(st);
const despediu = (st) => veioOnda(st) && kai(st) >= 4;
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
    reacao: T('Estava. Do tamanho da porta de um castelo, sentado na areia, com farelo de carne no queixo.', 'He was. The size of a castle door, sitting in the sand, with crumbs of meat on his chin.') },
  confianca: { aheryn: T('— ELE ESTÁ GRANDE, AHERYN. COMEU BEM ENQUANTO TEVE.', '— HE IS BIG, AHERYN. HE ATE WELL WHILE THERE WAS FOOD.'), velho: T('— ELE ESTÁ GRANDE, VELHO. COMEU BEM ENQUANTO TEVE.', '— HE IS BIG, OLD MAN. HE ATE WELL WHILE THERE WAS FOOD.'),
    reacao: T('Enquanto teve. Olhei o vale em volta e o que sobrou da Pira: pouquíssimos Grakh.', 'While there was food. I looked around the valley and at what was left of the Pyre: very few Grakh.') },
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
    : [T('— AHERYN. — Ele experimentou o som, mastigando. — SOM ESTRANHO.', '— AHERYN. — He tried the sound, chewing. — STRANGE SOUND.'), T('Deu de ombros e voltou à carne.', 'He shrugged and went back to the meat.')];
  return [T('Ele parou de mastigar.', 'He stopped chewing.'),
    sabeNome(st)
      ? T('— AHERYN. — Disse sílaba por sílaba, como Hessa. — HESSA MORRER. ANTES, FALAR COMPRIDO PARA AHERYN. KRONK GUARDAR O SOM. IGUAL GUARDAR CHEIRO.', '— AHERYN. — He said it syllable by syllable, the way Hessa did. — HESSA DIE. BEFORE, SPEAK LONG FOR AHERYN. KRONK KEEP THE SOUND. SAME AS KEEP SMELL.')
      : T('— AHERYN. — Não conhecia o som. Olhou o meu cabelo branco, depois os meus pulsos. — VELHO. VELHO DA LUZ. HESSA FALAR DE VELHO DA LUZ PRO KRONK PEQUENO. HESSA MORRER, FALAR COMPRIDO PARA VELHO. KRONK GUARDAR O SOM. IGUAL GUARDAR CHEIRO.', '— AHERYN. — He did not know the sound. He looked at my white hair, then at my wrists. — OLD ONE. OLD ONE OF THE LIGHT. HESSA TELL OF OLD ONE OF THE LIGHT TO KRONK SMALL. HESSA DIE, SPEAK LONG FOR OLD ONE. KRONK KEEP THE SOUND. SAME AS KEEP SMELL.'),
    T('Fechou os olhos, e da boca dele saiu, na língua inteira dos homens, com a voz grossa dele e as pausas de outra pessoa:', 'He closed his eyes, and out of his mouth came, in the full language of men, in his thick voice and with someone else’s pauses:'),
    r[0],
    T('Abriu os olhos para ver se tinha dito certo.', 'He opened his eyes to see whether he had said it right.'),
    r[1]]; };
// o velho do Pira (Cap. VI): Tukk, se o Aheryn o tirou vivo da linha no Cap. V; senão Rruk, que o Aheryn não conhece
const tukk = (st) => ['inteiro', 'sem_braco'].includes(c5(st).tukk) || c6(st).velho === 'tukk';
const tukkSemBraco = (st) => c5(st).tukk === 'sem_braco';
const velhoNome = (st) => (tukk(st) ? 'Tukk' : 'Rruk');
// v3.6 · herança do Cap. V (Prompt Mestre v8, passo 1e)
const shaaViva = (st) => !!c5(st).shaaViva;                                   // Shaa sobreviveu ao parto (e morreu depois, no VI, sem o Aheryn saber)
const maeOlhou = (st) => shaaViva(st) || c5(st).parto === 'dois';            // só nessas rotas a mãe olhou a cria de cima a baixo
const estalouV = (st) => !!c5(st).estalou;                                    // no V ele estalou a língua para o menino: as crianças dizem o nome dele assim
const jogouV = (st) => !!c5(st).veio;
const pedraMao = (st) => st.escolhas.pedra === 'mao';
// a pedra do Cap. I: o nome que o jogador deu ({P1}); sem efeito e sem pista neste capítulo
const nomePedra = {
  valer: [T('a Pedra da Borda', 'the Edge Stone'), T('A Pedra da Borda', 'The Edge Stone')],
  gelunah: [T('o Olho de Gelunah', 'Gelunah’s Eye'), T('O Olho de Gelunah', 'Gelunah’s Eye')],
  misterio: [T('a pedra', 'the stone'), T('A pedra', 'The stone')],
  cor: [T('a pedra azul', 'the blue stone'), T('A pedra azul', 'The blue stone')],
};
// atalhos deste capítulo
const sobrio = (st) => (st.turvo || 0) <= 1;
// o perfil final: um tom só quando ele tem vantagem clara; empate ou diferença pequena vira perfil misto; quase nada marcado fica aberto
const ORDEM_TOM = ['ironia', 'ternura', 'frieza', 'curiosidade'];
const tomDom = (st) => {
  const t = ORDEM_TOM.map((k) => [k, (st.tom || {})[k] || 0]).sort((a, b) => b[1] - a[1]);
  const total = t.reduce((s, x) => s + x[1], 0);
  if (total < 3 || !t[0][1]) return 'aberto';
  if (t[0][1] - t[2][1] <= 1 && t[2][1] > 0) return 'varios';
  if (t[0][1] - t[1][1] <= 1 && t[1][1] > 0) return [t[0][0], t[1][0]].sort((a, b) => ORDEM_TOM.indexOf(a) - ORDEM_TOM.indexOf(b)).join('+');
  return t[0][0];
};

window.LIVRO_UI = {
  pt: { regioes: ['nada', 'dedos', 'pulsos', 'pescoço', 'peito', 'rosto'], travaQuieta: 'A cabeça está quieta demais para isso.', travaAcesa: 'A luz não deixa calar.', acenderA: 'Acender',
    persona: { quieto: 'O Aheryn que você fez: quieto. Desceu ao vale de cabeça calada, e só acendeu quando precisou.', medido: 'O Aheryn que você fez: medido. Gastou a luz no que valia, e guardou o resto.', aceso: 'O Aheryn que você fez: aceso. Depois de vinte e um anos de mar, não aprendeu a se apagar de novo.' },
    parte: 'Parte', prologo: 'Vinte e um anos', prox: 'Próxima', fim: 'Encerrar o capítulo', voltar: '← Voltar', ouvir: 'Ouvir Aheryn', cena: '▶ Ver a cena', oque: 'O que Aheryn faz?', escolheu: 'Você escolheu:', resp: 'Responder a', silencio: 'não dizer nada', silencioR: 'Silêncio', momento: 'Momento de jogo',
    luz: 'Luz', luzTitle: 'A Luz do Aheryn: sobe quando ele pensa, sente e lembra; desce quando ele bebe e se cala',
    cantilBeber: 'Beber um gole (tecla B): a Luz desce, o mundo turva', cantilAqui: 'Aqui não é hora de beber', cantilVazio: 'O odre está vazio',
    mg: { compasso: 'O compasso', campo: 'Ler o campo', fio: 'Por trás da existência' },
    verbo: { pensamento: 'Pensamento', olhar: 'Olhar', unico: 'Momento único' },
    verboDe: { compasso: 'pensamento', campo: 'olhar', fio: 'unico' },
    dica: {
      compasso: 'Dos dois lados vem um som. Os Tacets andam três passos e fazem um silêncio. O eco não faz silêncio. Segure para ouvir e toque no lado deles. Quando os olhos de um deles brilharem, solte.',
      campo: 'Toque no que brilha para ler os mortos. O sol dá poucos olhares. Depois dele, só a sua luz.',
      fio: 'Cinco momentos, um depois do outro. Cada um diz o que pede antes de começar.',
    },
    gesto: { compasso: 'Segure para ouvir', campo: 'Toque no que brilha', fio: 'Segure a brasa' },
    gestoSub: { compasso: 'três passos e um silêncio são eles', campo: 'o sol está baixando', fio: 'mantenha a luz na faixa' },
    segure: 'segure', teclaSeg: 'ou segure espaço', comecar: 'Toque para começar',
    abBeber: 'Beba', abBeberSub: 'toque no odre ou aperte B', abLuzC1: 'A Luz com que Aheryn deixou o deserto', abLuz: 'A Luz de Aheryn',
    abAcender: 'Mais um ano', abAcenderSub: 'no mar não há quem veja',
    odreTut: 'O odre', odreTutSub: 'aqui dá para beber · B',
    coverEye: 'As Quatro Vontades · Livro I · Capítulo IX', coverLede: 'Vinte e um anos no mar. Seis dias antes de a Boca Seca beber dois mil.', coverGo: 'Voltar à areia', coverCont: 'Continuar de onde parei', coverRestart: 'Começar do início', coverHint: 'Use fones para uma experiência melhor. Leia com atenção, no seu tempo. Avance deslizando a tela ou com as teclas →, Espaço ou Enter.', coverHintToque: 'Use fones para uma experiência melhor. Leia com atenção, no seu tempo. Avance deslizando a tela.', somA: 'Som', recomecarA: 'Recomeçar o capítulo', fecharA: 'Fechar', odreA: 'Odre',
    confirm: 'Recomeçar o capítulo? Suas escolhas serão apagadas.', capN: 'Capítulo IX', fimCap: 'Fim do Capítulo IX', ficou: 'O que o outro lado deixou', suas: 'O que você escolheu', reler: 'Reler e escolher diferente', mesmo: (p) => `${p}% dos leitores fizeram o mesmo`,
    perfilT: 'O Aheryn que você moldou',
    pontos: 'Pontuação do capítulo', jornada: 'Jornada (Capítulos I a IX)', posicao: (p, n) => `${p}º de ${n} leitores`, semCap1: 'Jogue os capítulos anteriores neste navegador para somar a jornada.',
    pts: { compasso: 'O compasso', campo: 'O campo', fio: 'Por trás da existência', antes: 'Capítulos I a VIII' },
  },
  en: { regioes: ['nothing', 'fingertips', 'wrists', 'neck', 'chest', 'face'], travaQuieta: 'My head is too quiet for that.', travaAcesa: 'The light won’t let me be silent.', acenderA: 'Light it',
    persona: { quieto: 'The Aheryn you made: quiet. He went down into the valley dark, and lit only when he had to.', medido: 'The Aheryn you made: measured. He spent the light on what was worth it, and kept the rest.', aceso: 'The Aheryn you made: lit. After twenty-one years at sea, he never learned to go dark again.' },
    parte: 'Part', prologo: 'Twenty-one years', prox: 'Next', fim: 'Close the chapter', voltar: '← Back', ouvir: 'Listen to Aheryn', cena: '▶ Watch the scene', oque: 'What does Aheryn do?', escolheu: 'You chose:', resp: 'Answer', silencio: 'say nothing', silencioR: 'Silence', momento: 'Moment of play',
    luz: 'Light', luzTitle: 'Aheryn’s Light: it rises when he thinks, feels and remembers; it falls when he drinks and goes silent',
    cantilBeber: 'Take a swallow (B key): the Light falls, the world blurs', cantilAqui: 'This is no time to drink', cantilVazio: 'The skin is empty',
    mg: { compasso: 'The count', campo: 'Read the field', fio: 'Behind existence' },
    verbo: { pensamento: 'Thought', olhar: 'Look', unico: 'One of a kind' },
    verboDe: { compasso: 'pensamento', campo: 'olhar', fio: 'unico' },
    dica: {
      compasso: 'A sound comes from both sides. The Tacets take three steps and leave a silence. The echo leaves none. Hold to listen, and tap their side. When the eyes of one of them glint, let go.',
      campo: 'Touch what glows to read the dead. The sun gives you few looks. After that, only your own light.',
      fio: 'Five moments, one after the other. Each one says what it asks before it begins.',
    },
    gesto: { compasso: 'Hold to listen', campo: 'Touch what glows', fio: 'Hold the ember' },
    gestoSub: { compasso: 'three steps and a silence is them', campo: 'the sun is going down', fio: 'keep the light in the band' },
    segure: 'hold', teclaSeg: 'or hold space', comecar: 'Tap to begin',
    abBeber: 'Drink', abBeberSub: 'tap the skin or press B', abLuzC1: 'The Light Aheryn carried out of the desert', abLuz: 'Aheryn’s Light',
    abAcender: 'One more year', abAcenderSub: 'at sea there is no one to see',
    odreTut: 'The skin', odreTutSub: 'you can drink here · B',
    coverEye: 'The Four Wills · Book I · Chapter IX', coverLede: 'Twenty-one years at sea. Six days before the Dry Mouth drank two thousand.', coverGo: 'Back to the sand', coverCont: 'Continue where I left off', coverRestart: 'Start from the beginning', coverHint: 'Wear headphones for a better experience. Read closely, at your own pace. Move on by swiping, or with the →, Space or Enter keys.', coverHintToque: 'Wear headphones for a better experience. Read closely, at your own pace. Swipe to move on.', somA: 'Sound', recomecarA: 'Restart the chapter', fecharA: 'Close', odreA: 'Wineskin',
    confirm: 'Restart the chapter? Your choices will be erased.', capN: 'Chapter IX', fimCap: 'End of Chapter IX', ficou: 'What the other side left', suas: 'What you chose', reler: 'Read again and choose differently', mesmo: (p) => `${p}% of readers did the same`,
    perfilT: 'The Aheryn you shaped',
    pontos: 'Chapter score', jornada: 'Journey (Chapters I to IX)', posicao: (p, n) => `#${p} of ${n} readers`, semCap1: 'Play the earlier chapters in this browser to add up the journey.',
    pts: { compasso: 'The count', campo: 'The field', fio: 'Behind existence', antes: 'Chapters I to VIII' },
  },
};

window.LIVRO = {
  id: 'cap09',
  chaveEstado: 'cap9',
  titulo: 'Aheryn',
  subtitulo: 'O Outro Lado',
  subtituloEn: 'The Other Side',
  intertitulo: T('Vinte e um anos depois do dia comido.\nSeis dias antes de a Boca Seca beber dois mil.', 'Twenty-one years after the eaten day.\nSix days before the Dry Mouth drank two thousand.'),
  tituloPag: 'Aheryn, o Outro Lado · As Quatro Vontades',
  tituloPagEn: 'Aheryn, the Other Side · The Four Wills',
  capa: IMG('capa'),
  luzInicial: 40,
  cantil: 4,
  odreSo: (st) => st.escolhas.odre === 'vinho',   // o odre só aparece no topo se Aheryn levou vinho dos Atracadouros
  limiteSobrio: 1,
  proximo: { titulo: 'Capítulo X', tituloEn: 'Chapter X', url: 'https://marcelomartinsjorge.github.io/the4willschapter10/' },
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
    // v3.6 · o temperamento do Aheryn continua do V: metade de cada tom, arredondada para baixo (o IX pesa mais)
    st.tom = {}; if (k5 && k5.tom) Object.entries(k5.tom).forEach(([k, v]) => { const n = Math.floor((+v || 0) / 2); if (n > 0) st.tom[k] = n; });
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
    T('Outro gole. Os Tacets ficaram mais longe, e o chão, mais mudo.', 'Another swallow. The Tacets got farther away, and the ground quieter.'),
    T('Mais um. Eu tinha passado vinte e um anos sem isso e me lembrava de tudo, menos de por que tinha parado.', 'One more. I had gone twenty-one years without it and I remembered everything, except why I had stopped.'),
    T('O último. O odre ficou leve, e eu também.', 'The last. The skin went light, and so did I.'),
  ],

  // ---------------------------------------------------------------- os jogos (textos ficam aqui para a tradução)
  jogos: {
    compasso: {
      voz: [T('Para saber por onde iam, eu tinha de ouvir. Para ouvir, tinha de me concentrar, e a luz vinha junto.', 'To know where they were going, I had to listen. To listen, I had to focus, and the light came with it.'),
        T('Na fila, um deles virava o rosto para trás, às vezes. Antes, os olhos dele brilhavam.', 'In the line, one of them sometimes turned its face back. Before it did, its eyes glinted.'),
        T('Agora era as duas coisas, e a noite toda.', 'Now it was both things, and all night long.')],
      esq: T('Esquerda', 'Left'), dir: T('Direita', 'Right'),
      certo: T('O compasso continuou à frente.', 'The count went on ahead.'),
      errado: T('Era só o eco. Voltei pelo meu rastro.', 'It was only the echo. I went back along my own tracks.'),
      visto: [T('Um deles virou o rosto para trás, e eu estava aceso.', 'One of them turned its face back, and I was lit.'), T('O compasso quebrou para quatro. Esvaziei a cabeça e me deitei na areia até ele voltar ao três.', 'The count broke into four. I emptied my mind and lay in the sand until it went back to three.')],
      tentar: T('Levantar e seguir', 'Get up and follow'),
      pararam: T('Os passos pararam.', 'The steps stopped.'),
    },
    campo: {
      pontos: [
        { id: 'bronze', lembra: T('O Tacet desmontado tinha caído de frente para a crista de Redom, ainda com o braço estendido para ela.', 'The Tacet taken apart had fallen facing Redom’s crest, its arm still reaching toward it.'), x: 26, y: 71, w: 30, h: 20, rotulo: T('Um Tacet, desmontado', 'A Tacet, taken apart'), pista: 'frente',
          texto: T('Tinham-no desmontado a martelo, junta por junta, pelos pontos fracos que os nossos engenheiros nunca imaginaram que alguém fosse procurar. Caíra de frente para a crista onde estivera Redom, ainda com o braço estendido para ela.', 'They had taken it apart with hammers, joint by joint, at the weak points our engineers never imagined anyone would look for. It had fallen facing the crest where Redom had stood, its arm still reaching toward it.') },
        { id: 'escudo', lembra: T('O escudo de Redom estava dobrado ao meio e tinha a marca do punho de um Tacet no metal.', 'The Redom shield was folded in half and bore the mark of a Tacet’s fist in the metal.'), x: 33, y: 46, w: 18, h: 13, rotulo: T('Um soldado de Redom', 'A Redom soldier'), pista: 'frente',
          texto: T('O escudo dele estava dobrado ao meio, e o braço junto, com a marca do punho de um Tacet no metal. Uma maça Grakh racha um escudo; dobrá-lo assim pede o peso de um Tacet, e eu conheço esse peso, porque os vi carregar colunas inteiras na minha cidade.', 'His shield was folded in half, and the arm with it, with the mark of a Tacet’s fist in the metal. A Grakh mace cracks a shield; folding one like that takes the weight of a Tacet, and I know that weight, because I saw them carry whole columns in my city.') },
        { id: 'grakh', lembra: T('O Tacet caído junto do Grakh estava de costas para ele, sem sangue Grakh no punho.', 'The Tacet fallen beside the Grakh had its back to him, with no Grakh blood on its fist.'), x: 67, y: 73, w: 18, h: 17, rotulo: T('Um Grakh morto', 'A dead Grakh'), pista: 'lado',
          texto: T('Este morrera de espada, um corte reto, de quem aprendeu esgrima em Redom. Perto dele caíra um Tacet, de costas para ele, sem sangue Grakh nenhum no punho de pedra. Um Tacet não dá as costas àquilo que veio destruir.', 'This one had died by the sword, a straight cut, from someone who learned fencing in Redom. Near him a Tacet had fallen, its back to him, with no Grakh blood at all on its stone fist. A Tacet does not turn its back on what it came to destroy.') },
        { id: 'rastro', lembra: T('As pegadas dos Tacets passavam pelos acampamentos da Pira sem desviar um passo para eles.', 'The Tacets’ footprints went past the Pyre’s camps without turning a step toward them.'), x: 59, y: 39, w: 10, h: 8, rotulo: T('As pegadas dos Tacets', 'The Tacets’ footprints'), pista: 'lado',
          texto: T('As pegadas vinham do poente em linha reta até onde a linha de Redom tinha estado, e passavam pelos acampamentos da Pira sem desviar um passo para eles.', 'The footprints came from the west in a straight line to where Redom’s line had been, and went past the Pyre’s camps without turning a step toward them.') },
        { id: 'tendas', lembra: T('As tendas da Pira estavam de pé, e nenhuma pegada de Tacet chegava até elas.', 'The Pyre’s tents were standing, and no Tacet footprint came near them.'), x: 92, y: 30, w: 14, h: 24, rotulo: T('Os acampamentos da Pira', 'The Pyre’s camps'), pista: 'lado',
          texto: T('As tendas continuavam de pé, e nenhuma pegada de Tacet chegava até elas. O que tinha caído ali caíra de flecha e de espada, que são armas de homens.', 'The tents were still standing, and no Tacet footprint came anywhere near them. What had fallen there had fallen to arrows and swords, which are the weapons of men.') },
        { id: 'conjuradora', lembra: T('As pegadas dos Tacets passavam a um palmo da conjuradora, dos dois lados, e nenhuma pisou nela.', 'The Tacets’ footprints passed a hand’s breadth from the conjurer, on both sides, and not one stepped on her.'), x: 47, y: 27, w: 14, h: 10, rotulo: T('Onde a conjuradora caiu', 'Where the conjurer fell'), pista: 'palmo',
          texto: T('Onde ela tinha caído havia lama salgada, uma roupa vazia e um resto de luz que se apagava na areia enquanto eu olhava. As pegadas dos Tacets passavam a um palmo dali, de um lado e do outro, e nenhuma tinha pisado nela.', 'Where she had fallen there was salted mud, an empty garment and a last of light going out in the sand as I watched. The Tacets’ footprints passed a hand’s breadth away, on one side and the other, and not one had stepped on her.') },
        { id: 'maior', lembra: T('O monte de flechas se desfazia em luz, e aquilo não dizia nada sobre os Tacets.', 'The mound of arrows was coming apart in light, and that said nothing about the Tacets.'), x: 78, y: 47, w: 21, h: 19, rotulo: T('O monte de flechas', 'The mound of arrows'), pista: null,
          texto: T('Eram centenas de flechas fincadas num monte que já não tinha forma. Por baixo delas, o mesmo resto de luz da lama da conjuradora ia desfazendo o que sobrava, e eu nunca tinha visto carne se desfazer assim.', 'There were hundreds of arrows stuck in a mound that no longer had a shape. Beneath them, the same last of light as in the conjurer’s mud was undoing whatever remained, and I had never seen flesh come apart like that.') },
        { id: 'martelo', lembra: T('O martelo era de Redom, de aço bem forjado, e tinha pó de bronze na face.', 'The hammer was Redom’s, well-forged steel, and it had bronze dust on its face.'), x: 9, y: 31, w: 9, h: 19, rotulo: T('Um martelo de guerra', 'A war hammer'), pista: 'frente',
          texto: T('Um martelo de Redom, de aço bem forjado, com pó de bronze na face. Alguém em Redom tinha aprendido depressa onde um Tacet quebra. Nós, que os fizemos, nunca quisemos saber.', 'A Redom hammer, well-forged steel, with bronze dust on its face. Someone in Redom had learned quickly where a Tacet breaks. We, who made them, never wanted to know.') },
      ],
      sol: T('A luz do sol', 'The sunlight'), tua: T('A minha luz', 'My own light'), dica: T('O sol ainda me dava alguns olhares.', 'The sun would still give me a few looks.'), basta: T('Já vi o bastante', 'I have seen enough'), acender: T('Acender a minha luz e olhar mais', 'Light my own light and look further'), onde: T('A minha luz alcança pouco. Escolhi para onde levá-la.', 'My light does not reach far. I chose where to take it.'), esfria: T('Enquanto eu lia, a areia esfriava.', 'While I read, the sand was going cold.'), esfria2: T('Já era quase noite.', 'It was nearly night.'), antes: [T('Juntei o que tinha visto.', 'I put together what I had seen.'), T('Faltava quem erguia a água.', 'There was still the one who had raised the water.')],
      perguntas: [
        { id: 'lado', pergunta: T('Os Tacets…', 'The Tacets…'), certa: 'grakh',
          opcoes: [{ id: 'grakh', t: T('lutaram ao lado dos Grakh, contra Redom.', 'fought beside the Grakh, against Redom.') },
            { id: 'contra', t: T('vieram matar os Grakh, e Redom os deteve.', 'came to kill the Grakh, and Redom stopped them.') },
            { id: 'passaram', t: T('passaram pelo vale sem lutar com ninguém.', 'passed through the valley without fighting anyone.') }],
          errada: T('Olhei outra vez para o que tinha lido. Não era isso. Os mortos de Redom diziam outra coisa.', 'I looked again at what I had read. It was not that. Redom’s dead said something else.'),
          provas: ['frente', 'lado'], porque: T('O que eu tinha visto que mostrava isso?', 'What had I seen that showed it?') },
        { id: 'palmo', pergunta: T('E a conjuradora…', 'And the conjurer…'), certa: 'deixaram',
          opcoes: [{ id: 'deixaram', t: T('os Tacets passaram por ela e não a tocaram.', 'the Tacets passed her and did not touch her.') },
            { id: 'naoViram', t: T('os Tacets não a viram.', 'the Tacets did not see her.') },
            { id: 'comandava', t: T('ela comandava os Tacets.', 'she commanded the Tacets.') }],
          errada: (id) => (id === 'comandava' ? T('Nenhum conjurador comanda os Tacets. Nem nós comandávamos, no fim.', 'No conjurer commands the Tacets. Not even we did, in the end.')
            : T('Os Tacets veem tudo o que acende. Ela acendia como uma fogueira.', 'The Tacets see everything that lights. She lit up like a bonfire.')),
          provas: ['palmo'], porque: T('E o que mostrava isso?', 'And what showed it?') },
      ],
      fim: T('O sol tocou as dunas.', 'The sun touched the dunes.'),
      naoSei: T('Não sei dizer', 'I cannot say'),
      provaFraca: T('Aquilo era verdade, mas não dizia nada sobre isso.', 'That was true, but it said nothing about this.'),
      semProva: T('Eu não tinha olhado para o que provava isso. Era o que o vale parecia, e só.', 'I had not looked at what proved it. It was what the valley seemed, nothing more.'),
      palpite: T('Fiquei com o que o vale parecia, sem ter como provar.', 'I kept to what the valley seemed, with no way to prove it.'),
      seguir: T('Seguir', 'Go on'),
    },
    fio: {
      fases: [
        { id: 'puxar', titulo: T('Segure a brasa', 'Hold the ember'), sub: T('segurar faz o anel crescer · mantenha-o entre os outros dois', 'holding makes the ring grow · keep it between the other two'),
          voz: T('A brasa dele estava indo embora. Se eu puxasse demais, ela se desfazia. De menos, ela ia.', 'His ember was leaving. If I pulled too hard, it would come apart. Too little, and it would go.') },
        { id: 'hino', titulo: T('Continue o verso', 'Continue the verse'), sub: T('repita os sinais na ordem · pule o de bronze', 'repeat the signs in order · skip the bronze one'),
          voz: T('Uma música veio do outro lado, na minha memória. A música que nossos bardos fizeram para mim. Cada verso dela era um sinal que eu tinha que continuar.', 'A song came from the other side, in my memory. The song our bards made for me. Every verse of it was a sign I had to keep going on.') },
        { id: 'ceder', titulo: T('Segure e solte no choro', 'Hold, and let go on the cry'), sub: T('solte quando o anel fechar', 'let go when the ring closes'),
          voz: T('A brasa não aguentava ser puxada sem parar. Era preciso ceder, no tempo certo, e o pequeno lá fora marcava o tempo chorando.', 'The ember could not bear being pulled without rest. I had to give, at the right time, and the little one outside kept the time with his crying.') },
        { id: 'mesa', titulo: T('Siga o fio', 'Follow the thread'), sub: T('toque em quem o segura · segurar acende o caminho e gasta a brasa', 'touch the one who holds it · holding lights the way and spends the ember'),
          voz: T('Então eu vi a mesa, e a brasa estava em cima dela.', 'Then I saw the table, and the ember lay upon it.') },
        { id: 'pulso', titulo: T('Puxe-o de volta', 'Pull him back'), sub: T('segure para puxar · solte antes de o anel vermelho fechar', 'hold to pull · let go before the red ring closes'),
          voz: T('Do outro lado, alguma coisa grande respondeu.', 'On the other side, something big answered.') },
      ],
      ouve: T('Escute o verso', 'Listen to the verse'), continua: T('Agora você', 'Now you'), cedo: T('cedo demais', 'too soon'), solte: T('solte no choro', 'let go on the cry'), segure: T('segure antes do choro', 'hold before the cry'), solta5: T('solte antes que ele puxe', 'let go before it pulls'), final: T('segure, e solte quando o anel fechar', 'hold, and let go when the ring closes'),
      nomes: [T('a de rosto Lúmae', 'the one with a Lúmae face'), T('o de armadura', 'the one in armour'), T('o maior de todos', 'the biggest of them'), T('a de escamas', 'the one with scales')],
      rodadas: [{ dono: 0, pede: T('Um fio desce até os Tacets. De quem é?', 'One thread runs down to the Tacets. Whose is it?') },
        { dono: 3, pede: T('Um fio, apagado, desce até a lama do vale.', 'One thread, gone dark, runs down to the mud of the valley.'), lampejo: 'lampejo-madrinha', som: 'lampejo-agua', txt: (st) => (rota8(st) === 'A' ? T('Na crista, um soldado de Redom descia a espada na Nymae do chicote de água, e ela caía na lama.', 'On the crest, a soldier of Redom brought his sword down on the Nymae with the whip of water, and she fell into the mud.') : T('No fundo do poço seco, um soldado de Redom descia a espada na Nymae do chicote de água, e ela caía na lama.', 'At the bottom of the dry well, a soldier of Redom brought his sword down on the Nymae with the whip of water, and she fell into the mud.')) },
        { dono: 2, pede: T('E o mais grosso desce até a brasa do Kronk.', 'And the thickest runs down to Kronk’s ember.'), lampejo: 'lampejo-maior', som: 'lampejo-riso', txt: T('No escuro do eclipse, uma criatura grande demais para ser Grakh ria, coberta de flechas.', 'In the dark of the eclipse, a creature too big to be a Grakh was laughing, covered in arrows.') }],
      progT: T('a brasa', 'the ember'), tensaoT: T('o que resta dela', 'what is left of it'),
      falha: [T('A brasa escorregou das minhas mãos.', 'The ember slipped out of my hands.'), T('Lá fora, o pequeno ainda chamava o nome.', 'Outside, the little one was still calling the name.')],
      tentar: T('Buscar a brasa outra vez', 'Reach for the ember again'),
      grrum: T('GRRUM', 'GRRUM'),
    },
  },

  paginas: [
    // ===================================================== ABERTURA · OS VINTE E UM ANOS
    // A Luz que o leitor trouxe do Cap. V aparece no topo e SOBE, ano a ano, até 70. No mar não há quem veja,
    // e o Aheryn deixa os pensamentos soltos: a luz não é um interruptor, vem com o pensar.
    // v4.2: cada toque é um ano e troca a imagem de fundo (ano-01 … ano-21)
    { id: 'a00', zona: 'mar', fundo: (st) => { const a = ANOS9[(st.ab || 0) - 1]; return a ? { img: IMG('ano-' + a[0]), kb: 'in', dim: a[1], foco: a[2], lado: 'dir', clima: a[3] } : { img: IMG('mar-noite-barco'), kb: 'in', dim: .45, foco: '62% 55%', lado: 'dir', clima: 'estrelas' }; }, capitular: true,
      sons: [{ voz: 'a00-areia', p: 0 }],
      texto: [
        T('Levei os Tacets pela areia até onde ela acaba em água. Eles param onde o fundo some. Eu não parei.', 'I led the Tacets across the sand to where it ends in water. They stop where the bottom falls away. I did not stop.'),
        (st) => ({
          quieto: T('Cheguei à água com a luz quase toda guardada, como sempre, e só o bastante dela para que me seguissem até lá.', 'I reached the water with almost all of the light put away, as always, and only enough of it for them to follow me there.'),
          medido: T('Cheguei à água pela metade aceso, o suficiente para que me seguissem e nada além disso.', 'I reached the water half lit, enough for them to follow and nothing more.'),
          aceso: T('Cheguei à água aceso da testa às mãos, com os Tacets tão perto que eu ouvia a areia entrar nas juntas deles.', 'I reached the water lit from forehead to hands, with the Tacets so close behind that I could hear the sand getting into their joints.'),
        }[persona5(st)]),
        T('Troquei o último pote de graxa cinza por um barco de quilha rachada e remei até a costa virar uma linha.', 'I traded my last pot of grey grease for a boat with a cracked keel and rowed until the coast was a line.'),
        T('No mar não há quem veja. Levei anos para acreditar nisso.', 'At sea there is no one to see. It took me years to believe it.'),
        T('O mar é um bom esconderijo. Até hoje me pergunto por que não tentei viver nele antes.', 'The sea is a good hiding place. To this day I wonder why I never tried living on it before.'),
      ],
      abertura: {
        modo: 'acender', alvo: 70, imgs: ANOS9.map((a) => IMG('ano-' + a[0])),
        anos: [
          { t: T('O primeiro ano. Os Tacets ficaram uma semana na beira, de frente para o barco. Nunca entendi como pensam, nem se pensam: o meu povo os fez sem imaginação, só com o dever de obedecer. Não sei a quem obedeciam naquela praia, nem o que decidiram sozinhos, mas na segunda semana voltaram pelo caminho por onde tínhamos vindo. Deixei os pensamentos soltos por um instante, e um dedo acendeu. Nada aconteceu.', 'The first year. The Tacets stood a week at the edge, facing the boat. I never understood how they think, or whether they think: my people made them without imagination, with nothing but the duty to obey. I do not know whom they were obeying on that beach, or what they decided on their own, but in the second week they went back the way we had come. I let my thoughts loose for a moment, and one finger lit. Nothing happened.') },
          { t: T('O terceiro ano. Uma Meré subiu ao lado do barco para ver o que brilhava. As Merés, como os Verthane, estão entre os povos que eu menos conheci. Tive vontade de estudá-la, de conversar com ela, e mesmo assim fiquei a noite toda imóvel. Ela também.', 'The third year. A Meré came up beside the boat to see what was shining. The Merés, like the Verthane, are among the peoples I have known least. I wanted to study her, to talk to her, and even so I stayed still all night. So did she.') },
          { t: T('O sétimo ano. Deixei a cabeça trabalhar do anoitecer ao amanhecer, e a luz ficou acesa a noite inteira, a primeira noite assim desde a minha partida da Pira. Nada aconteceu.', 'The seventh year. I let my head work from dusk to dawn, and the light stayed on the whole night, the first night like that since I left the Pyre. Nothing happened.') },
          { t: T('O décimo segundo ano. Uma tempestade me jogou de volta na costa. Passei dias escuro, deitado no barco, até a maré me levar de volta para o meio do mar.', 'The twelfth year. A storm threw me back onto the coast. I spent days dark, lying in the boat, until the tide carried me back out to the open sea.'), apaga: 14 },
          { t: T('O décimo sexto ano. Passou o primeiro navio de Redom, longe, de vela vermelha. Eu não esperava ver um deles naquela parte do mundo, que era dos Queimados e do povo da Orla. Só de pensar nisso as mãos acenderam, mas o navio estava longe demais para notar uma luz pequena num barco pequeno.', 'The sixteenth year. The first Redom ship went by, far off, under a red sail. I had not expected to see one of theirs in that part of the world, which belonged to the Burned and to the Shore folk. Just thinking about it lit my hands, but the ship was too far away to notice a small light on a small boat.') },
          { t: T('O vigésimo primeiro ano. A mesma paisagem, a mesma solidão. Os pensamentos vinham como as ondas, sem controle, e com eles as perguntas velhas: por que eu me recuso a morrer, se é para viver assim? Eu brilhava como um farol no meio do mar.', 'The twenty-first year. The same view, the same solitude. Thoughts came like the waves, beyond control, and with them the old questions: why do I refuse to die, if this is how I live? I shone like a lighthouse in the middle of the sea.') },
        ],
        fecho: T('Na última noite do vigésimo primeiro ano, ela ainda estava acesa quando o sol saiu.', 'On the last night of the twenty-first year, it was still lit when the sun came up.'),
      } },

    // ===================================================== I · O SAL
    { id: 'parte-I', parte: 'I', zona: 'mar', fundo: { img: IMG('mar-dia'), kb: 'in', dim: .62, clima: null },
      cartao: { num: 'I', nome: T('O Sal', 'The Salt'), epigrafe: T('Quem mora na água não deixa pegada.', 'Whoever lives in the water leaves no footprint.'), fonte: T('ditado das Merés', 'saying of the Merés') } },

    { id: 'a01', zona: 'mar', fundo: { lado: 'dir', img: IMG('barco-amanhecer'), kb: 'in', dim: .42, foco: '40% 55%', clima: null }, capitular: true,
      sons: [{ voz: 'a01-barco', p: 0 }],
      pensa: [{ id: 'anos', voz: 'p-anos', atraso: 9000, luz: 3, tomSeguir: 'curiosidade', t: T('Vinte e um anos.', 'Twenty-one years.'),
        mais: [T('Fazia vinte e um anos que, no meio de uma tarde, o dia tinha sido comido, como dizem os Grakh, e uma criança tinha nascido logo depois, com as minhas mãos em cima dela.', 'It had been twenty-one years since, in the middle of an afternoon, the day was eaten, as the Grakh say, and a child was born soon after, with my hands on him.'),
          T('Um Grakh de vinte e um anos é um guerreiro feito.', 'A Grakh of twenty-one is a grown warrior.')] }],
      texto: [
        T('Lúmae não dormem. Ficamos quietos de olhos abertos, descansando a cabeça, sem pensar em nada. Ainda digo ficamos. Gosto de pensar que talvez eu não seja o último.', 'Lúmae do not sleep. We lie still with our eyes open, resting the mind, thinking of nothing. I still say we. I like to think I may not be the last.'),
        T('Foi assim que o sol me acordou, se é que se pode dizer isso. A luz dele no meu rosto trouxe de volta os pensamentos, eles acenderam a minha, e com ela me lembrei da linha de pesca amarrada no dedão do pé.', 'That is how the sun woke me, if it can be called that. Its light on my face brought back my thoughts, they lit my own, and with it I remembered the fishing line tied to my big toe.'),
        T('Os que vivem do mar dão nome aos barcos. O meu nunca teve. Talvez fosse hora de batizá-lo. Ou de sair do mar.', 'Those who live off the sea name their boats. Mine never had one. Perhaps it was time to name it. Or to leave the sea.'),
        T('Vinte e um anos de mar ensinam pouco, mas ensinam bem. Água parada de manhã quer dizer vento à tarde. O peixe que pula está fugindo de outro. E as Merés, quando querem alguma coisa, sobem pela popa, onde o barco é mais baixo.', 'Twenty-one years at sea teach little, but they teach it well. Still water in the morning means wind in the afternoon. A fish that jumps is running from another. And the Merés, when they want something, come up over the stern, where the boat sits lowest.'),
        T('Naquela manhã subiu uma pela popa. A mesma de dezoito anos antes.', 'That morning one came up over the stern. The same one as eighteen years before.'),
      ],
      escolha: { id: 'manha', pergunta: T('Antes de se virar para a popa:', 'Before turning to the stern:'), opcoes: [
        { id: 'apagar', tom: 'frieza', luz: -10, txt: T('Acalmar a cabeça até o rosto apagar.', 'Quiet my mind until my face goes dark.'),
          resultado: [T('Respirei devagar e soltei os pensamentos um a um, por um costume quase tão velho quanto o sal do mar. O rosto apagou. As mãos ficaram acesas. Para uma Meré, as mãos bastam.', 'I breathed slowly and let my thoughts go one by one, from a habit almost as old as the salt of the sea. My face went dark. The hands stayed lit. For a Meré, the hands are enough.')] },
        { id: 'deixar', tom: 'ternura', luz: 2, txt: T('Deixar aceso. Ela gosta.', 'Leave it lit. She likes it.'),
          resultado: [T('E eu gostava que alguém gostasse.', 'And I liked that someone did.')] },
        { id: 'linha', tom: 'ironia', txt: T('Recolher a linha primeiro. Não vou deixar o peixe sofrendo.', 'Pull in the line first. I will not leave the fish suffering.'),
          resultado: [T('Recolhi a linha. Não havia peixe nela. Havia uma Meré esperando, com os braços cruzados na borda, e, para minha surpresa, eu não me assustei.', 'I pulled in the line. There was no fish on it. There was a Meré waiting, her arms crossed on the gunwale, and, to my surprise, I was not startled.')] },
      ] } },

    { id: 'a02', zona: 'mar', fundo: { img: IMG('kaimana'), kb: 'in', dim: .4, foco: '70% 45%', clima: null }, capitular: true,
      sons: [{ sfx: 'moedas', p: 1, v: .6 }],
      texto: [
        T('Kaimana tinha os braços cruzados na borda e o resto do corpo dentro da água, onde ela é mais bonita do que qualquer coisa em terra e sabe disso. Trazia moedas na boca.', 'Kaimana had her arms crossed on the gunwale and the rest of her in the water, where she is more beautiful than anything on land and knows it. She had coins in her mouth.'),
        T('Cuspiu-as na tábua. Quatro, com a espada de Redom de um lado e o rosto de alguém do outro. Na primavera anterior eram trinta.', 'She spat them onto the plank. Four, with Redom’s sword on one side and someone’s face on the other. The spring before, there had been thirty.'),
        T('Era o nosso trato havia dezoito anos. Ela me trazia o que afundava com os navios, e eu pagava com gelo, que não existe na água morna da costa.', 'It had been our bargain for eighteen years. She brought me what went down with the ships, and I paid in ice, which does not exist in the warm water of the coast.'),
        T('Desde que os barcos da Orla e os navios de Redom pararam de se caçar, nenhum dos dois afunda mais. Bom para Redom, que manda nestas águas. Ruim para mim, que pago a água dos Queimados com o que o mar engole.', 'Since the Shore’s boats and Redom’s ships stopped hunting each other, neither of them sinks anymore. Good for Redom, which rules these waters. Bad for me, who pays the Burned for water with whatever the sea swallows.'),
        T('Naquela manhã ela ficou com uma quinta moeda entre os dedos.', 'That morning she kept a fifth coin between her fingers.'),
      ],
      dialogo: { interlocutor: 'Kaimana', rodadas: [
        { id: 'kMoeda', sfx: 'moeda-ar', antes: [T('— Espada ou rosto? — Jogou a moeda para cima e a pegou no ar. — Se acertar, é sua.', '— Sword or face? — She tossed the coin and caught it in the air. — Guess right and it’s yours.')], opcoes: [
          { id: 'espada', tom: 'curiosidade', txt: T('“Espada.”', '“Sword.”'),
            resposta: [T('— Perdeu.', '— You lose.'),
              T('“Você não me mostrou.”', '“You did not show me.”'),
              T('— Tem muita coisa que eu ainda não te mostrei, velhote. — E guardou a moeda na bochecha.', '— There’s a lot I haven’t shown you yet, old man. — And she tucked the coin into her cheek.')] },
          { id: 'mao', tom: 'ternura', sfx: 'kaimana-ri', aviso: T('Kaimana riu.', 'Kaimana laughed.'), txt: T('Segurar o pulso dela antes que feche a mão.', 'Catch her wrist before she closes her hand.'),
            resposta: [T('Rosto. Ela olhou para a minha mão no pulso dela, depois para mim.', 'Face. She looked at my hand on her wrist, then at me.'),
              T('— Mhm, alguém ficando audacioso? Eu gosto. — E deixou a moeda cair na minha palma.', '— Mhm, someone getting bold? I like it. — And she let the coin drop into my palm.')] },
          { id: 'fique', tom: 'frieza', aviso: T('Kaimana olhou para o mar.', 'Kaimana looked out to sea.'), txt: T('“Fique com ela. Não tenho cabeça para isso hoje.”', '“Keep it. I have no head for this today.”'),
            resposta: [T('— Que homem aborrecido você é de manhã. — E guardou a moeda na bochecha.', '— What a dull man you are in the mornings. — And she tucked the coin into her cheek.')] },
        ] },
        { id: 'kGelo', antes: [T('— Agora o meu gelo.', '— Now my ice.')], opcoes: [
          { id: 'mao', tom: 'ternura', sfx: 'gelo-nasce', flag: 'gelo_kaimana', aviso: T('Kaimana não desviou os olhos.', 'Kaimana did not look away.'), txt: T('Fazer o gelo na mão dela, e não na minha.', 'Make the ice in her hand instead of mine.'),
            resposta: [T('Pus a minha mão em cima da dela e pedi o frio. O gelo nasceu entre as duas. Ela ficou olhando direto nos meus olhos o tempo inteiro, um olhar provocante.', 'I laid my hand on hers and asked for the cold. The ice was born between the two. She looked straight into my eyes the whole time, a teasing look.'),
              T('Fui eu quem desviou primeiro.', 'I was the first to look away.')] },
          { id: 'pequeno', tom: 'ironia', sfx: 'gelo-nasce', sfx2: 'kaimana-ri', flag: 'gelo_kaimana', aviso: T('Kaimana riu.', 'Kaimana laughed.'), txt: T('“Quatro moedas, gelo pequeno.”', '“Four coins, small ice.”'),
            resposta: [T('— O tamanho não importa, velhote. O que importa é quão frio é o gelo, a sensação que ele dá. Se é que você me entende.', '— Size doesn’t matter, old man. What matters is how cold the ice is, the feeling it gives. If you know what I mean.'),
              T('Entendi. Fiz o gelo mais frio que consegui, e ela o pegou rindo.', 'I did. I made the coldest ice I could, and she took it laughing.')] },
          { id: 'faz', tom: 'frieza', sfx: 'gelo-nasce', flag: 'gelo_kaimana', txt: T('Fazer o gelo e entregar.', 'Make the ice and hand it over.'),
            resposta: [T('Ela esperou que eu dissesse alguma coisa. Como eu não disse, encostou o gelo no pescoço, fechou os olhos, soltou um suspiro e desceu.', 'She waited for me to say something. Since I did not, she held the ice to her neck, closed her eyes, let out a sigh, and went under.')] },
        ] },
      ] },
      depois: [
        (st) => (st.escolhas.kGelo === 'faz' ? T('Achei que a visita tinha acabado.', 'I thought the visit was over.')
          : T('Depois ela desceu com o gelo, e achei que a visita tinha acabado.', 'Then she went under with the ice, and I thought the visit was over.')),
      ] },

    { id: 'a02b', zona: 'mar', fundo: { img: IMG('kaimana-perto'), kb: 'in', dim: .34, foco: '36% 35%', lado: 'dir', clima: null },
      aoEntrar: (st, h) => h.mudaLuz(8),   // a luz dele sobe sozinha quando ela chega perto
      texto: [
        T('Ela subiu do outro lado do barco, de mãos vazias. Ergueu-se nos braços até o rosto ficar a um palmo do meu, pingando em mim, e passou um dedo molhado na linha do meu pulso. A luz foi atrás do dedo.', 'She came up on the other side of the boat, empty-handed. She pushed herself up on her arms until her face was a hand’s breadth from mine, dripping on me, and ran a wet finger along the line on my wrist. The light followed the finger.'),
      ],
      dialogo: { interlocutor: 'Kaimana', rodadas: [
        { id: 'kLuz', antes: [T('— Isso é por minha causa?', '— Is that because of me?')], opcoes: [
          { id: 'sol', tom: 'ironia', sfx: 'kaimana-ri', aviso: T('Kaimana riu.', 'Kaimana laughed.'), txt: T('“É o sol.”', '“It is the sun.”'),
            resposta: [T('— O sol está atrás de você.', '— The sun is behind you.'),
              T('Olhei para trás, e estava mesmo.', 'I looked behind me, and so it was.')] },
          { id: 'sim', tom: 'ternura', aviso: T('Kaimana gostou da resposta.', 'Kaimana liked the answer.'), txt: T('“É.”', '“It is.”'),
            resposta: [T('Ela olhou para a minha boca, depois para mim.', 'She looked at my mouth, then at me.'),
              T('— Foi uma pergunta retórica, bobinho. Eu já sabia.', '— It was a rhetorical question, silly. I already knew.')] },
          { id: 'apagar', tom: 'frieza', trai: { luz: 4 }, txt: T('Tentar apagar.', 'Try to put it out.'),
            resposta: [T('— Apagou a mão e acendeu o pescoço. Continue. Quero ver até onde vai.', '— You put out the hand and lit the neck. Go on. I want to see how far it goes.'),
              T('Desisti quando chegou às orelhas.', 'I gave up when it reached my ears.')] },
        ] },
        { id: 'kRede', antes: [T('Ela soltou o meu pulso e examinou as próprias unhas.', 'She let go of my wrist and examined her own nails.'), T('— Um navio de Redom jogou uma rede em mim.', '— A Redom ship threw a net on me.')], opcoes: [
          { id: 'como', tom: 'curiosidade', txt: T('“Uma rede? O que aconteceu?”', '“A net? What happened?”'),
            resposta: [T('— Eu estava embaixo do casco, ouvindo os homens e suas histórias. Mentem mal, mas me deixaram curiosa. Quando subi para ouvir melhor, veio a rede.', '— I was under the hull, listening to the men and their stories. They lie badly, but they made me curious. When I came up to hear better, down came the net.')] },
          { id: 'buraco', tom: 'ironia', sfx: 'kaimana-ri', aviso: T('Kaimana riu.', 'Kaimana laughed.'), txt: T('“E como ficou a rede?”, perguntei com ironia.', '“And how is the net?” I asked, dryly.'),
            resposta: [T('— Com um buraco do meu tamanho. — Abriu os braços. — Do meu tamanho, velhote. Olhe direito.', '— It has a hole my size. — She spread her arms. — My size, old man. Look properly.'),
              T('Olhei. Ela deixou.', 'I looked. She let me.')] },
          { id: 'culpa', tom: 'frieza', aviso: T('Kaimana olhou para o mar.', 'Kaimana looked out to sea.'), txt: T('“É por minha causa. Você não devia mais vir aqui.”', '“It is because of me. You should not come here any more.”'),
            resposta: [T('— Você acha que eu venho porque você deixa?', '— You think I come because you let me?'),
              T('Fiquei sem resposta, e ela continuou como se eu não tivesse dito nada.', 'I had no answer, and she went on as if I had said nothing.')] },
        ] },
      ] },
      depois: [
        T('— Gritavam para me pegarem viva. Um deles viu a gente conversando, e agora querem saber do velho que brilha.', '— They were shouting to take me alive. One of them saw us talking, and now they want to know about the old man who glows.'),
        T('— E o que você disse? — perguntei.', '— And what did you tell them? — I asked.'),
        T('— Nada. — Ela sorriu com malícia. — Eles não me pegaram.', '— Nothing. — She gave me a wicked smile. — They didn’t catch me.'),
      ] },

    { id: 'a02c', zona: 'mar', fundo: { img: IMG('kaimana-perto'), kb: 'in', dim: .42, foco: '36% 35%', lado: 'dir', clima: null },
      texto: [
        T('Então o sorriso sumiu. Ela olhou para a água, de um lado do barco e do outro, e baixou a voz, como se baixa num templo.', 'Then the smile went away. She looked at the water, on one side of the boat and the other, and lowered her voice, the way one does in a temple.'),
      ],
      dialogo: { interlocutor: 'Kaimana', rodadas: [
        { id: 'kMadrinha', antes: [T('— A Madrinha subiu. Quando ela passa, a água para.', '— The Godmother has come up. When she passes, the water stops.')], opcoes: [
          { id: 'modo', tom: 'curiosidade', txt: T('“É modo de dizer?”', '“Is that a manner of speaking?”'),
            resposta: [T('— Não. — E esperou eu parar de sorrir.', '— No. — And she waited for me to stop smiling.'),
              T('Parei.', 'I stopped.')] },
          { id: 'medo', tom: 'ternura', txt: T('“Você está com medo dela.”', '“You are afraid of her.”'),
            resposta: [T('— Eu não tenho medo de nada, bobinho. Tenho dó de quem tem dívidas com ela. Ou de quem não tem moedas.', '— I’m not afraid of anything, silly. I pity those who owe her. Or those who have no coins.')] },
          { id: 'historia', tom: 'ironia', aviso: T('Kaimana olhou para o mar.', 'Kaimana looked out to sea.'), txt: T('“Isso é história de marinheiro.”', '“That is a sailor’s tale.”'),
            resposta: [T('— Marinheiro conta para qualquer um. Eu contei para você.', '— Sailors tell anybody. I told you.'),
              T('Pedi desculpas. Ela me fez pedir duas vezes.', 'I apologised. She made me do it twice.')] },
        ] },
        { id: 'kVolta', antes: [T('O sorriso voltou. Ela tirou uma moeda de baixo da água, jogou-a para cima e a pegou de novo, com destreza.', 'The smile came back. She took a coin from under the water, tossed it up and caught it again, deftly.'), T('— Quer que eu volte na lua nova?', '— Do you want me back at the new moon?')], opcoes: [
          { id: 'quero', tom: 'ternura', aviso: T('Kaimana gostou de ouvir.', 'Kaimana liked hearing it.'), txt: T('“Quero.”', '“I do.”'),
            resposta: [T('— Olhe só. Ele sabe admitir que gosta de mim.', '— Look at that. He can admit he likes me.')] },
          { id: 'moedas', tom: 'ironia', sfx: 'kaimana-ri', aviso: T('Kaimana riu.', 'Kaimana laughed.'), txt: T('“Se trouxer mais moedas.”', '“If you bring more coins.”'),
            resposta: [T('— É só por isso? — Ela jogou um pouco de água em mim. — Tudo bem, velhote. Eu sempre trago. Mas, como sempre, você vai ter de merecer.', '— Is that all it’s about? — She splashed some water at me. — Fine, old man. I always bring them. But, as always, you’ll have to earn them.')] },
          { id: 'nao', tom: 'frieza', aviso: T('Kaimana olhou para o mar.', 'Kaimana looked out to sea.'), txt: T('“É perigoso. Não volte.”', '“It is dangerous. Do not come back.”'),
            resposta: [T('Ela tirou os braços da borda.', 'She took her arms off the gunwale.'),
              T('— Você diz isso a todo mundo, ou só quando gosta da pessoa?', '— Do you say that to everyone, or only when you like them?'),
              T('Demorei demais para responder.', 'I took too long to answer.'),
              T('— Foi o que eu pensei.', '— That’s what I thought.')] },
        ] },
      ] } },

    { id: 'a02d', zona: 'mar', fundo: { img: IMG('kaimana'), kb: 'in', dim: .4, foco: '70% 45%', clima: null },
      sons: [{ sfx: 'moeda-ar', p: 0, se: (st) => kai(st) >= 1 }],
      texto: [
        (st) => (kai(st) >= 1
          ? [T('— Espada, eu volto. Rosto, você vem me procurar. — Jogou a moeda, pegou-a no ar, olhou e sorriu.', '— Sword, I come back. Face, you come looking for me. — She tossed the coin, caught it in the air, looked, and smiled.'),
            T('— E então? O que deu? — perguntei.', '— Well? Which is it? — I asked.'),
            T('— Conto na próxima vez que você me vir. — Ela beijou a mão fechada. — Até lá, velhote.', '— I’ll tell you the next time you see me. — She kissed her closed hand. — Until then, old man.'),
            T('E mergulhou. A cauda bateu na água uma última vez e me molhou inteiro, de propósito.', 'And she dived. Her tail slapped the water one last time and soaked me through, on purpose.')]
          : [T('— Boa pescaria, velhote.', '— Good fishing, old man.'),
            T('— Kaimana — chamei.', '— Kaimana — I called.'),
            T('Ela já estava de costas. Ergueu a mão sem se virar e mergulhou.', 'She already had her back to me. She raised a hand without turning, and dived.')]),
        T('Pesei as moedas na mão. Davam para quatro dias de água e um pouco de carne. Carne. Eu andava cansado de escamar peixe, e do gosto dele, que era sempre o mesmo.', 'I weighed the coins in my hand. They would do for four days of water and a little meat. Meat. I was getting tired of scaling fish, and of the taste of it, which was always the same.'),
      ] },

    { id: 'a03', zona: 'mar', fundo: { img: IMG('navio-redom'), kb: 'in', dim: .45, foco: '58% 45%', clima: null },
      texto: [
        T('À tarde passou um navio de Redom, mais perto do que qualquer outro tinha passado. Era a quinta vela vermelha daquela semana. Quando cheguei ao mar, não se via nenhuma.', 'In the afternoon a Redom ship went by, closer than any had come before. It was the fifth red sail that week. When I first came to the sea, there were none to be seen.'),
        T('Os homens no convés cantavam. Não ouvi a letra. Vi os remos subirem todos ao mesmo tempo e lembrei de uma coisa que tinha pensado no deserto, num tempo em que eu era mais feliz: nada vivo anda no mesmo passo se não houver alguém gritando com ele.', 'The men on deck were singing. I could not hear the words. I saw the oars rise all at the same moment and remembered something I had thought in the desert, at a time when I was happier: nothing alive moves in step unless someone is shouting at it.'),
      ],
      escolha: { id: 'navio', pergunta: T('Com o navio tão perto:', 'With the ship so close:'), opcoes: [
        { id: 'deitar', cenaViva: 'vela', fundo: { img: IMG('mar-dia'), kb: 'in', dim: .4, foco: '50% 50%', clima: null }, tom: 'frieza', luz: ate(8), txt: T('Meditar fundo, apagar o que der e deitar no fundo do barco.', 'Meditate deep, put out whatever I can and lie in the bottom of the boat.'),
          resultado: [T('Apaguei da testa para baixo, uma linha de cada vez, como fiz todos os dias durante um século antes do mar. Deitado, ouvi o navio passar pelo casco, o canto, e depois só a água. Quando me levantei, o mar continuava do mesmo tamanho, e eu me sentia menor.', 'I put it out from the forehead down, one line at a time, as I did every day for a century before the sea. Lying there, I heard the ship pass through the hull, the singing, and then only the water. When I got up, the sea was the same size as before, and I felt smaller.')] },
        { id: 'ficar', tom: 'ironia', luz: 3, flag: 'navio_viu', aviso: T('Redom viu o barco.', 'Redom saw the boat.'), txt: T('Ficar sentado, aceso, e deixar que olhem.', 'Stay sitting, lit, and let them look.'),
          resultado: [T('Um homem no convés me apontou para outro, e o outro me olhou com atenção, me medindo.', 'A man on deck pointed me out to another, and the other looked at me closely, sizing me up.')] },
      ] } },

    // só para quem ficou aceso diante do navio
    { id: 'a03b', se: (st) => st.escolhas.navio === 'ficar', zona: 'mar', estado: 'alerta', fundo: { img: IMG('navio-besta'), kb: 'in', dim: .42, foco: '55% 35%', clima: null },
      texto: [
        T('O que me media ergueu uma besta e mirou em mim.', 'The one sizing me up raised a crossbow and aimed it at me.'),
        T('— Que porra é você? O que um velho que brilha está fazendo sozinho num barco desses, no meio do mar?', '— What the hell are you? What is a glowing old man doing alone in a tub like that, out in the middle of the sea?'),
        T('— É ele — disse o outro. — O velho da mulher-peixe. Querem vivo na Capital.', '— It’s him — said the other one. — The fish-woman’s old man. The Capital wants him alive.'),
        T('— Vivo não quer dizer inteiro.', '— Alive doesn’t mean whole.'),
      ],
      dialogo: { interlocutor: 'Redom', rodadas: [
        { id: 'besta', pergunta: T('Com a besta apontada para mim:', 'With the crossbow pointed at me:'), opcoes: [
          { id: 'perdido', tom: 'ironia', txt: T('“Sou só um velho perdido.”', '“I am just a lost old man.”'),
            resposta: [T('Ele baixou a besta da minha cara para o meu joelho.', 'He lowered the crossbow from my face to my knee.')] },
          { id: 'atire', tom: 'frieza', txt: T('“Atire e acabe logo com isso.”', '“Shoot and be done with it.”'),
            resposta: [T('Ele apertou os olhos, sem saber se eu falava sério. Eu também não sabia.', 'He narrowed his eyes, unsure whether I meant it. I was not sure either.')] },
          { id: 'magia', tom: 'curiosidade', luz: 10, sfx: 'gelo-nasce', txt: T('Pedir o frio ao mar.', 'Ask the sea for the cold.'),
            resposta: [T('Pus a mão na água.', 'I put my hand in the water.')] },
        ] },
      ] },
    },

    // v4.0 · a onda das Merés: só para quem não usou magia e tem a Kaimana do lado dele
    { id: 'a03w', se: veioOnda, zona: 'mar', estado: 'alerta', fundo: () => ({ img: IMG(matchMedia('(max-width: 820px) and (orientation: portrait)').matches ? 'kaimana-onda-cel' : 'kaimana-onda'), kb: 'in', dim: .28, foco: '40% 30%', lado: 'dir', clima: null }),
      sons: [{ sfx: 'onda', p: 0, v: .9 }],
      texto: [
        T('O dedo dele já estava no gatilho quando o mar subiu. Cresceu num lugar só, debaixo do navio, e levou o casco para cima até os remos baterem no ar.', 'His finger was already on the trigger when the sea rose. It swelled in one place only, under the ship, and lifted the hull until the oars were beating at the air.'),
        se(despediu, T('Na água clara, embaixo de tudo aquilo, vi Kaimana. Atrás dela vinham outras, que eu nunca tinha visto. Uma Meré sozinha mal entorna um balde. Ali eram cinco.', 'In the clear water, beneath all that, I saw Kaimana. Behind her came others I had never seen. A Meré alone can barely tip a bucket. There were five of them.')),
        T('A seta passou longe. O navio desceu de lado, com homens caindo dele, e a mesma água empurrou o meu barco para o outro lado, muitos remos de distância.', 'The bolt went wide. The ship came down on its side, men falling from it, and the same water pushed my boat the other way, many oars’ lengths off.'),
        se((st) => !despediu(st), T('Na espuma vi uma cauda, depois outras. Chamei por Kaimana até ficar rouco.', 'In the foam I saw a tail, then others. I called for Kaimana until I was hoarse.')),
        T('Era sinal de que o mar estava deixando de ser grande o bastante.', 'It was a sign that the sea was no longer big enough.'),
      ] },

    // com magia: por escolha, ou porque ninguém veio
    { id: 'a03m', se: usouMagia, zona: 'mar', estado: 'alerta', fundo: { img: IMG('navio-besta'), kb: 'in', dim: .5, foco: '55% 35%', clima: null },
      aoEntrar: (st, h) => { st.f.conjurador_visto = true; h.mudaLuz(st.escolhas.besta === 'magia' ? 6 : 14); },
      sons: [{ sfx: 'gelo-nasce', p: 0, v: .9, se: (st) => st.escolhas.besta === 'magia' }],
      texto: [
        se((st) => st.escolhas.besta !== 'magia', T('A seta atravessou a tábua entre os meus joelhos, e a água começou a entrar. Ele já armava a segunda. Olhei em volta. Só havia mar.', 'The bolt went through the plank between my knees, and water began to come in. He was already loading the second. I looked around. There was only sea.')),
        (st) => (st.escolhas.besta === 'magia' ? T('Pedi o frio, muito mais do que cabe num punho. O gelo subiu pelos remos e prendeu todos no mesmo lugar. O homem largou a besta para puxar um remo, e o remo não veio.', 'I asked for the cold, far more than fits in a fist. The ice climbed the oars and held them all where they were. The man dropped the crossbow to pull at an oar, and the oar did not come.')
          : T('Pus a mão na água e pedi o frio, muito mais do que cabe num punho. O gelo subiu pelos remos e prendeu todos no mesmo lugar. O homem largou a besta para puxar um remo, e o remo não veio.', 'I put my hand in the water and asked for the cold, far more than fits in a fist. The ice climbed the oars and held them all where they were. The man dropped the crossbow to pull at an oar, and the oar did not come.')),
        T('— Conjurador! — gritou alguém. Eu já estava remando, aceso da testa às mãos.', '— Conjurer! — someone shouted. I was already rowing, lit from forehead to hands.'),
        T('Era sinal de que o mar estava deixando de ser grande o bastante.', 'It was a sign that the sea was no longer big enough.'),
      ] },

    // a despedida: só para quem é próximo dela e foi salvo pela onda
    { id: 'a03c', se: despediu, zona: 'mar', fundo: { img: IMG('kaimana-despedida'), kb: 'in', dim: .3, foco: '62% 45%', clima: null },
      texto: [
        T('Kaimana subiu pela popa, sem fôlego, e se debruçou no barco.', 'Kaimana came up over the stern, out of breath, and leaned into the boat.'),
        T('— Fazia tempo que eu não fazia isso. Uau. Que divertido! — Ela ria e tossia ao mesmo tempo. — As minhas irmãs vão querer gelo por essa, velhote. Muito gelo.', '— I hadn’t done that in ages. Wow. That was fun! — She was laughing and coughing at once. — My sisters will want ice for that one, old man. A lot of ice.'),
      ],
      dialogo: { interlocutor: 'Kaimana', rodadas: [
        { id: 'kAdeus', opcoes: [
          { id: 'obrigado', tom: 'ternura', txt: T('“Obrigado.”', '“Thank you.”'),
            resposta: [T('— Só isso? Eu virei um navio.', '— That’s all? I tipped over a ship.'),
              T('“Muito obrigado.”', '“Thank you very much.”'),
              T('— Melhorou.', '— Better.')] },
          { id: 'horrivel', tom: 'ironia', sfx: 'kaimana-ri', txt: T('“Você está horrível.”', '“You look terrible.”'),
            resposta: [T('— Mentiroso. — E ajeitou o cabelo mesmo assim.', '— Liar. — And she fixed her hair all the same.')] },
          { id: 'fique', tom: 'ternura', txt: T('“Fique mais um pouco.”', '“Stay a little longer.”'),
            resposta: [T('Ela ficou. O sol andou um bom pedaço, e nenhum de nós achou muito mais o que dizer.', 'She stayed. The sun went a good way across, and neither of us found much more to say.')] },
        ] },
      ] },
      depois: [
        T('— Viram nós dois. Vou ter de sumir por um tempo. — Virou o rosto para mim. — E você também.', '— They saw us both. I’ll have to disappear for a while. — She turned her face to me. — So will you.'),
      ] },

    { id: 'a03d', se: despediu, zona: 'mar', fundo: { img: IMG('kaimana-despedida'), kb: 'in', dim: .3, foco: '62% 45%', clima: null },
      sons: [{ voz: 'a03d-mao', p: 1 }, { fn: () => window.__marcaMao && window.__marcaMao(), p: 1 }],
      texto: [
        T('Antes de ir, pôs a mão aberta no meu peito.', 'Before she left, she laid her open hand on my chest.'),
        T('Quando a tirou, a luz continuou ali, no formato dos dedos dela.', 'When she took it away, the light stayed there, in the shape of her fingers.'),
        T('Depois me mostrou a moeda que tinha levado na mão fechada. Espada.', 'Then she showed me the coin she had carried off in her closed hand. Sword.'),
        T('— Que pena, velhote. — Não parecia ter pena nenhuma. — Vou ter de voltar.', '— What a pity, old man. — She did not look sorry at all. — I’ll have to come back.'),
        T('— Na lua nova — eu disse.', '— At the new moon — I said.'),
        T('— Na lua nova. — E mergulhou. A marca no meu peito só apagou de noite.', '— At the new moon. — And she dived. The mark on my chest did not go out until night.'),
      ] },

    // ===================================================== II · OURO MOLHADO
    { id: 'parte-II', parte: 'II', zona: 'porto', fundo: { img: IMG('atracadouros'), kb: 'in', dim: .62, clima: 'poeira' },
      cartao: { num: 'II', nome: T('Ouro Molhado', 'Wet Gold'), epigrafe: T('O sol come quem não paga.', 'The sun eats whoever does not pay.'), fonte: T('prece dos Queimados', 'prayer of the Burned') } },

    { id: 'b01', aoEntrar: (st, h) => { if (st.escolhas.navio === 'ficar' && st.luz < 62) h.mudaLuz(62 - st.luz); },   // v3.8: o navio ainda anda na cabeça, e a luz sobe (sem isto, com a Luz abaixo de 60, as três opções ficavam travadas)
      zona: 'porto', fundo: { img: IMG('atracadouros'), kb: 'in', dim: .42, foco: '55% 50%', clima: 'poeira' }, capitular: true,
      sons: [{ voz: 'b01-atracadouros', p: 0 }],
      texto: [
        T('Os Atracadouros da Maré ficam onde o mar entra no deserto e desiste. Meia dúzia de cais de pedra preta, barcos puxados para a areia e, atrás de tudo, os Picos de Cinza soltando fumaça para um céu que nunca chove.', 'The Tide Moorings sit where the sea comes into the desert and gives up. Half a dozen piers of black stone, boats dragged up onto the sand and, behind it all, the Ash Peaks breathing smoke into a sky that never rains.'),
        T('Eu vinha a cada lua nova trocar ouro por água. Os Queimados nunca me perguntaram de onde vinha um ouro sempre molhado, e me deram o nome que dão às coisas que não entendem e pagam bem: Ouro Molhado.', 'I came every new moon to trade gold for water. The Burned never asked me where a gold that was always wet came from, and they gave me the name they give to things they do not understand that pay well: Wet Gold.'),
        (st) => (st.escolhas.navio === 'ficar'
          ? T('Antes de encostar, tentei fazer o que fazia sempre. A cabeça não deixou: o navio e a besta ainda andavam nela.', 'Before coming alongside, I tried to do what I always did. My head would not let me: the ship and the crossbow were still going round in it.')
          : T('Antes de encostar, fiz o que fazia sempre.', 'Before coming alongside, I did what I always did.')),
      ],
      escolha: { id: 'cais', pergunta: T('Antes de pisar no cais:', 'Before stepping onto the pier:'), opcoes: [
        { id: 'apagar', tom: 'frieza', luz: ate(6), riscavel: true, se: (st) => st.escolhas.navio !== 'ficar', motivo: T('a cabeça agitada demais para o transe', 'my head too stirred up for the trance'), txt: T('Meditar fundo: calar os pensamentos e apagar todas as linhas.', 'Meditate deep: silence my thoughts and put out every line.'),
          resultado: [T('Respirei fundo e entrei no transe de costume, sem dificuldade. Apaguei da testa aos dedos. Sem luz, sou um velho de pele clara demais para o sol do deserto, e é só isso que os Queimados veem.', 'I breathed deep and went into my usual trance without difficulty. I went dark from forehead to fingers. Without the light I am an old man with skin too pale for the desert sun, and that is all the Burned see.')] },
        { id: 'pulsos', tom: 'curiosidade', luz: ate(32), riscavel: true, se: (st) => st.escolhas.navio !== 'ficar', motivo: T('a cabeça agitada demais para o transe', 'my head too stirred up for the trance'), txt: T('Meditar só o bastante para apagar o rosto e manter a cabeça afiada. Os pulsos ficam debaixo do pano.', 'Meditate just enough to put out my face and keep my mind sharp. The wrists stay under the cloth.'),
          resultado: [T('Apaguei o rosto e o pescoço. Nos pulsos, debaixo do pano, ficou um resto aceso.', 'I put out my face and neck. At the wrists, under the cloth, a little stayed lit.')] },
        { id: 'aceso', luzMin: 60, tom: 'ironia', flag: 'desceu_aceso', aviso: T('Oyelu viu a luz.', 'Oyelu saw the light.'), txt: T('Descer aceso. Estou cansado demais, por dentro, para fingir ser o que não sou.', 'Go ashore lit. I am too tired, inside, to pretend to be what I am not.'),
          resultado: [T('Desci aceso. Dois meninos que remendavam rede pararam de remendar. Uma mulher puxou o filho pelo braço. Ninguém correu. Os Queimados já viram muita coisa estranha sair do mar.', 'I went ashore lit. Two boys mending a net stopped mending. A woman pulled her son away by the arm. No one ran. The Burned have seen plenty of strange things come out of the sea.')] },
      ] } },

    { id: 'b02', zona: 'porto', fundo: { img: IMG('oyelu'), kb: 'in', dim: .4, foco: '30% 40%', lado: 'dir', clima: 'poeira' }, capitular: true,
      texto: [
        T('Oyelu vende água e carne na ponta do último cais. É velha, tem os braços riscados de cicatrizes de brasa do pulso ao ombro, uma para cada inimigo cujo sangue deu ao sol, e me cobra o dobro do que cobra dos outros desde o primeiro ano.', 'Oyelu sells water and meat at the end of the last pier. She is old, her arms are scored with brand scars from wrist to shoulder, one for each enemy whose blood she has given to the sun, and she has charged me double what she charges anyone else since the first year.'),
        T('Nunca reclamei, e ela nunca deixou de cobrar. Em vinte anos, foi o mais perto que cheguei de ter uma conhecida.', 'I never complained, and she never stopped charging. In twenty years, it was the closest I came to having an acquaintance.'),
        // v3.6 · P58: quem o conhece há vinte anos devolve o temperamento (só com um tom claro)
        se((st) => tomDom(st) === 'ironia', T('— Vinte anos, e ainda acha graça de tudo.', '— Twenty years, and you still find everything funny.')),
        se((st) => tomDom(st) === 'ternura', T('— Vinte anos, e ainda dá o que ninguém pediu.', '— Twenty years, and you still give what nobody asked for.')),
        se((st) => tomDom(st) === 'frieza', T('— Vinte anos, e nunca sorriu pra mim.', '— Twenty years, and you never once smiled at me.')),
        se((st) => tomDom(st) === 'curiosidade', T('— Vinte anos, e ainda pergunta o que não é da sua conta.', '— Twenty years, and you still ask what is none of your business.')),
        se((st) => !!st.f.desceu_aceso, T('Ela jogou um pano por cima dos meus braços acesos, e só depois olhou para o meu rosto.', 'She threw a cloth over my lit arms, and only then looked at my face.')),
        se((st) => !!st.f.navio_viu, T('— Ouro Molhado. Os de Redom falam de um fantasma no mar. — Ela cuspiu de lado. — Falam com medo. Gosto disso.', '— Wet Gold. The Redom men talk about a ghost out at sea. — She spat to one side. — They talk about it scared. I like that.')),
      ],
      dialogo: { interlocutor: 'Oyelu', rodadas: [
        { id: 'oyelu1', antes: [T('— Quatro moedas? Isso é água para quatro dias, e carne para dois. O ouro anda pouco, Ouro Molhado.', '— Four coins? That is water for four days, and meat for two. The gold is running thin, Wet Gold.')], opcoes: [
          { id: 'pagar', tom: 'frieza', txt: T('Pagar o que ela pede.', 'Pay what she asks.'),
            resposta: [T('Pus as moedas na tábua. Ela mordeu uma, por costume, e empurrou na minha direção dois odres de água e um pedaço de carne seca embrulhado em folha.', 'I put the coins on the plank. She bit one, out of habit, and pushed two skins of water and a piece of dried meat wrapped in a leaf toward me.')] },
          { id: 'barganhar', tom: 'ironia', txt: T('“Na lua passada, o mesmo valia seis dias.”', '“Last moon, the same bought six days.”'),
            resposta: [T('— Na lua passada a coluna de Redom ainda não tinha passado pela Garganta para beber as nossas fontes. — Ela empurrou dois odres e a carne. — Agora a água custa o que custa.', '— Last moon Redom’s column had not yet come through the Gorge to drink our springs. — She pushed two skins and the meat toward me. — Now water costs what it costs.')] },
          { id: 'gelo', tom: 'ternura', luz: 4, flag: 'gelo_oyelu', sfx: 'gelo-nasce', riscavel: true, se: (st) => st.escolhas.cais !== 'apagar', motivo: T('apagado demais para pedir o frio', 'too dark inside to ask for the cold'), aviso: T('Oyelu encostou o gelo na nuca e fechou os olhos.', 'Oyelu pressed the ice to the back of her neck and closed her eyes.'), txt: T('Fazer gelo num pote, debaixo da tábua, e oferecer junto.', 'Make ice in a pot, under the plank, and offer it as well.'),
            resposta: [T('Pedi o frio à água do odre, e ele veio de má vontade, porque ali tudo é fogo. Ela tocou o gelo com a ponta do dedo e tirou o dedo depressa, depois tocou outra vez. Não cobrou a carne.', 'I asked the water in the skin for cold, and it came grudgingly, because everything there is fire. She touched the ice with a fingertip and pulled it back quickly, then touched it again. She did not charge for the meat.')] },
        ] },
        { id: 'oyelu2', antes: [T('— A coluna de Redom passou faz quatro dias. Dois mil, dos fortes. Beberam a fonte de Kesh até a lama e não pediram. — Ela pôs mais um odre na tábua. — Hoje não cobro o dobro.', '— Redom’s column came through four days ago. Two thousand, strong ones. They drank Kesh’s spring down to the mud and did not ask. — She set one more skin on the plank. — Today I do not charge double.'), T('“Por que hoje?”', '“Why today?”'), T('— O dobro era pelo silêncio. Com dois mil deles na areia, não garanto mais.', '— The double was for silence. With two thousand of them on the sand, I cannot promise it any more.'), T('Virou o braço e pôs o dedo numa cicatriz perto do pulso.', 'She turned her arm and put her finger on a scar near the wrist.'), T('— Este viu a sua mão acesa debaixo do pano. Redom dá ouro por gente que acende. Ele já tinha enchido o odre para a viagem.', '— This one saw your hand lit under the cloth. Redom gives gold for people who light up. He had already filled his skin for the journey.')], opcoes: [
          { id: 'roubo', tom: 'ironia', txt: T('“E eu achando que você me roubava.”', '“And I thought you were robbing me.”'),
            resposta: [T('— Roubava também.', '— I was doing that too.')] },
          { id: 'contou', tom: 'curiosidade', txt: T('“Por que nunca me contou?”', '“Why did you never tell me?”'),
            resposta: [T('— Você nunca perguntou por que era o dobro.', '— You never asked why it was double.')] },
          { id: 'valia', tom: 'ternura', txt: T('“Eu não valia um homem.”', '“I was not worth a man.”'),
            resposta: [T('— Aquele valia pouco. Punha areia no peso. — Ela puxou a manga por cima da cicatriz.', '— That one was not worth much. He put sand in the scales. — She pulled her sleeve down over the scar.')] },
        ] },
        { id: 'oyelu3', antes: [T('— Outra coisa. Uns garimpeiros viram homens de bronze nas dunas do poente. Centenas. Andam sem parar e sem beber.', '— One more thing. Some prospectors saw men of bronze in the western dunes. Hundreds. They walk without stopping and without drinking.'),
          T('Ela esperou o freguês do lado se afastar antes de continuar.', 'She waited for the customer beside us to move off before she went on.'),
          T('— Disseram que não parecem vivos. Que são feitos de pedra mesmo. Não é armadura.', '— They said they do not look alive. That they are made of stone, truly. It is not armour.')], opcoes: [
          { id: 'lado', tom: 'curiosidade', trai: { luz: 6 }, txt: T('“Para que lado eles andam?”', '“Which way are they walking?”'),
            resposta: [T('— Para o sul. Para onde foi Redom. — Ela me olhou com mais atenção do que eu gosto. — Ouro Molhado, você ficou branco. Mais branco.', '— South. Where Redom went. — She looked at me more closely than I like. — Wet Gold, you have gone white. Whiter.')] },
          { id: 'bebe', tom: 'ironia', trai: { luz: 6 }, txt: T('“Bronze que não bebe. O deserto não deve incomodá-los.”', '“Bronze that does not drink. The desert must not bother them.”'),
            resposta: [T('— Nunca ouvi falar de coisa assim. — Disse, pensativa, e completou: — Quem não bebe não compra.', '— I never heard of such a thing. — She said it thoughtfully, and added: — Whoever does not drink does not buy.')] },
          { id: 'cala', silencio: true, tom: 'frieza', trai: { luz: 6 },
            resposta: [T('Ela olhou para longe, como se procurasse os homens de bronze, e não disse mais nada.', 'She looked into the distance, as if searching for the men of bronze, and said nothing more.')] },
        ] },
      ] },
      depois: [T('Juntei os odres e a carne. Oyelu já gritava o preço da água para outro.', 'I gathered the skins and the meat. Oyelu was already shouting the price of water at someone else.'), T('Os Tacets não andam aos centos por nada. A última vez que vi tantos juntos foi na noite em que nos traíram.', 'The Tacets do not walk by the hundred for nothing. The last time I saw so many together was the night they betrayed us.')] },

    { id: 'b03', zona: 'porto', fundo: { img: IMG('barco-cais'), kb: 'in', dim: .45, foco: '50% 60%', clima: 'poeira' },
      sons: [{ voz: 'b03-esperar', p: 3 }],
      texto: [
        T('Voltei ao barco com a água, a carne e os Tacets na cabeça.', 'I went back to the boat with the water, the meat and the Tacets on my mind.'),
        T('Podia remar de volta. O mar ainda era largo, e os Tacets não entram nele; disso eu tinha prova de sobra.', 'I could row back out. The sea was still wide, and the Tacets do not go into it; of that I had proof enough.'),
        T('Mas o mar se enchia de velas vermelhas, o ouro ficava raro, e em algum lugar ao sul havia centenas de Tacets andando para onde tinham ido dois mil homens de Redom, e, entre uns e outros, o que restava da Pira.', 'But the sea was filling up with red sails, the gold was getting scarce, and somewhere to the south there were hundreds of Tacets walking toward where two thousand Redom men had gone, and, between the one and the other, whatever was left of the Pyre.'),
        T('Eu tinha saído do deserto para tirar os Tacets do caminho dos Grakh. Se eles tinham voltado ao caminho, o que eu fiz no mar todo esse tempo foi garantir a minha sobrevivência, e mais nada.', 'I had left the desert to take the Tacets out of the Grakh’s way. If they were back in the way, then what I had done at sea all that time was keep myself alive, and nothing more.'),
      ],
      escolha: { id: 'barco', pergunta: T('O barco:', 'The boat:'), opcoes: [
        { id: 'vender', tom: 'ironia', txt: T('Vendê-lo a Oyelu.', 'Sell it to Oyelu.'),
          resultado: [T('Oyelu pagou pelo barco a metade do que valia e me olhou como se tivesse sido roubada. Foi uma das melhores negociantes que conheci. Eu sempre fui péssimo nisso.', 'Oyelu paid half of what the boat was worth and looked at me as if she had been robbed. She was one of the best traders I ever knew. I was always terrible at it.')] },
        { id: 'afundar', tom: 'frieza', txt: T('Abrir a quilha e deixá-lo afundar.', 'Open the keel and let it sink.'),
          resultado: [T('Abri a quilha rachada com o calcanhar e empurrei o barco para a água funda. Ele afundou sem pressa, como tudo o que me pertenceu. Mais uma casa que eu não vou ver de novo.', 'I opened the cracked keel with my heel and pushed the boat out into deep water. It sank without hurry, like everything that ever belonged to me. One more home I will not see again.')] },
        // só dá para pagar a guarda com a quinta moeda, a que ele ganhou da Kaimana
        { id: 'amarrar', tom: 'ternura', flag: 'barco_guardado', riscavel: true, se: (st) => st.escolhas.kMoeda === 'mao' || st.escolhas.kaimana1 === 'preco', motivo: T('não sobrou moeda', 'no coin left'), txt: T('Amarrá-lo no cais e pagar a Oyelu para guardá-lo.', 'Tie it to the pier and pay Oyelu to keep it.'),
          resultado: [T('Paguei a Oyelu com a última moeda, a que ganhei da Kaimana, para guardar o barco até eu voltar.', 'I paid Oyelu with my last coin, the one I won from Kaimana, to keep the boat until I came back.'),
            T('— E se não voltar?', '— And if you do not?'), T('— Então o barco é seu.', '— Then the boat is yours.'),
            T('Ela guardou a moeda. Nenhum de nós achou que eu fosse voltar. Notei que ela sorria.', 'She put the coin away. Neither of us thought I would come back. I noticed she was smiling.')] },
      ] } },

    { id: 'b04', zona: 'porto', fundo: { img: IMG('estrada-picos'), kb: 'in', dim: .45, foco: '50% 50%', clima: 'areia' },
      texto: [T('Antes que eu fosse, Oyelu me estendeu um odre vazio de couro de cabra e esperou que eu dissesse com o que enchê-lo.', 'Before I left, Oyelu held out an empty goatskin and waited for me to say what to fill it with.')],
      escolha: { id: 'odre', pergunta: T('No odre:', 'In the skin:'), opcoes: [
        { id: 'vinho', tom: 'ironia', aoEscolher: (st) => { st.cantil = 4; }, txt: T('Vinho de cacto.', 'Cactus wine.'),
          resultado: [T('— Vinho de cacto, então. — Ela encheu e me olhou por cima do odre. — Ouro Molhado bebe?', '— Cactus wine, then. — She filled it and looked at me over the skin. — Wet Gold drinks?'),
            T('— Talvez mais do que água.', '— Maybe more than water.'),
            T('Ela pendurou o odre no meu ombro sem dizer mais nada.', 'She hung the skin on my shoulder without another word.')] },
        { id: 'agua', tom: 'frieza', luz: 2, aoEscolher: (st) => { st.cantil = 0; }, txt: T('Água.', 'Water.'),
          resultado: [T('Ela encheu de água até a boca e amarrou com dois nós.', 'She filled it with water to the brim and tied it with two knots.'), T('— Um você abre na ida — disse, e foi atender outro.', '— One you open on the way out — she said, and went to serve someone else.')] },
      ] } },

    { id: 'b05', zona: 'deserto', fundo: { img: IMG('estrada-picos'), kb: 'out', dim: .5, foco: '50% 50%', clima: 'areia' },
      texto: [
        T('Fui para o poente a pé, do mesmo modo que tinha chegado ao mar: com os pés na areia, que é das poucas coisas que amei no deserto.', 'I went west on foot, the same way I had come to the sea: with my feet in the sand, which is one of the few things I loved in the desert.'),
        se(temPedra, T('{P1} ia no fundo do embrulho, no mesmo pano de sempre.', '{P1} rode at the bottom of the bundle, in the same old cloth.')),
      ],
      // v3.6 · P105: o ato narrado vira escolha (só para quem tem a pedra do Cap. I). Sem efeito mágico: o briefing fecha que a pedra não reage no IX.
      escolha: { id: 'pedra', se: temPedra, pergunta: T('A pedra:', 'The stone:'), opcoes: [
        { id: 'pano', tom: 'frieza', txt: T('Tocar {P1} por cima do pano.', 'Touch {P1} through the cloth.'),
          resultado: [T('Continuava ali. Saí mais tranquilo do que uma pedra justifica.', 'It was still there. I left easier in my mind than a stone gives cause for.')] },
        { id: 'mao', tom: 'ternura', txt: T('Levar {P1} na mão.', 'Carry {P1} in my hand.'),
          resultado: [T('Passei-a de uma mão para a outra até o sol baixar, e depois a guardei no bolso, sem o pano.', 'I passed it from one hand to the other until the sun was low, and then put it in my pocket, without the cloth.')] },
      ] } },

    // ===================================================== III · O COMPASSO
    // O compasso de três dos Tacets: três passos e um silêncio. Quebrar para quatro é o silêncio virar passo: ataque.
    { id: 'parte-III', parte: 'III', zona: 'deserto', fundo: { img: IMG('dunas-noite'), kb: 'in', dim: .62, clima: 'estrelas' },
      cartao: { num: 'III', nome: T('O Compasso', 'The Count'), epigrafe: T('Os servos andam no compasso de três, três passos e um repouso, a medida mais estável que os nossos engenheiros acharam.', 'The servants walk in a count of three, three steps and a rest, the steadiest measure our engineers ever found.'), fonte: T('inscrição numa porta das Cidades-Espelho', 'inscription on a door of the Mirror Cities') } },

    { id: 'c01', zona: 'deserto', fundo: { img: IMG('coluna-tacets'), kb: 'in', dim: .4, foco: '60% 50%', clima: 'estrelas' }, capitular: true, bebe: true,
      sons: [{ s: 'assets/audio/tacet_passos.mp3', p: 3, v: .45 }, { voz: 'c01-pensar', p: -1 }],
      texto: [
        T('Andei dois dias para o poente sem ouvir nada além do vento, que soprava forte de todos os lados e fazia todo caminho parecer o mesmo.', 'I walked west for two days hearing nothing but the wind, which blew hard from every side and made every path look the same.'),
        T('Na segunda noite, no meio do vento, veio uma coisa diferente. Achei o compasso.', 'On the second night, in the middle of the wind, something different came. I found the count.'),
        T('Ouvir assim é a concentração do meu povo. Fecham-se os olhos e ouve-se com o corpo inteiro. No deserto é mais difícil: a areia e o vento fazem o corpo inteiro sentir uma coisa só.', 'Listening like that is the focus of my people. You close your eyes and listen with your whole body. In the desert it is harder: the sand and the wind make the whole body feel only one thing.'),
        T('Um, dois, três, e um silêncio. Um, dois, três, e um silêncio. Centenas de pés de pedra e bronze, tão juntos que soavam como um só, muito longe, indo para o sul.', 'One, two, three, and a silence. One, two, three, and a silence. Hundreds of feet of stone and bronze, so close together they sounded like one, very far away, going south.'),
        T('Subi a duna seguinte e os vi. Uma fila sem fim, brilhando fraco sob as estrelas, andando sem pressa e sem parar. Eu nunca tinha visto tantos fora da Cidade-Espelho.', 'I climbed the next dune and saw them. An endless line, glinting faintly under the stars, walking without hurry and without stopping. I had never seen so many outside the Mirror City.'),
        T('Para segui-los sem ser visto, eu teria de ouvi-los. E para ouvi-los, teria de me concentrar, deixar a cabeça bem acesa. A luz viria junto.', 'To follow them unseen, I would have to hear them. And to hear them, I would have to focus, keep my mind fully lit. The light would come with it.'),
      ],
      minijogo: 'compasso',
      depois: (st) => { const r = st.jogos.compasso || {};
        return [r.vistos ? T('Uma vez um deles virou o rosto para trás e me achou aceso. O compasso quebrou para quatro, e eu me deitei na areia, esvaziando a cabeça, até ele voltar ao três.', 'Once one of them turned its face back and found me lit. The count broke into four, and I lay in the sand, emptying my mind, until it went back to three.')
            : T('Segui-os noite após noite, sempre a uma duna de distância, e nenhum deles virou o rosto para mim.', 'I followed them night after night, always a dune behind, and not one of them turned its face toward me.'),
          (r.errados || 0) >= 2 ? T('Perdi-os em duas bifurcações e só os achei pelas pegadas, antes que o vento as apagasse.', 'I lost them at two forks and found them again only by their footprints, before the wind could wipe them out.') : null].filter(Boolean); } },

    { id: 'c02', zona: 'deserto', fundo: { img: IMG('crista-vale'), kb: 'in', dim: .42, foco: '55% 55%', clima: 'poeira' }, capitular: true, bebe: true,
      pensa: [{ id: 'kronk', voz: 'p-kronk', atraso: 11000, luz: 3, tomSeguir: 'ternura', t: T('Em algum lugar ali embaixo.', 'Somewhere down there.'),
        mais: [T('Em algum lugar daqueles acampamentos havia um Grakh de vinte e um anos com o nome do primeiro som que fez, como todos eles. Mas aquele me importava: foi a minha magia que deixou que ele fizesse esse primeiro som. Agora ele estava entre dois mil homens de Redom e algumas centenas de Tacets, e eu, numa duna.', 'Somewhere in those camps there was a Grakh of twenty-one, named for the first sound he ever made, like all of them. But that one mattered to me: it was my magic that let him make that first sound. Now he was between two thousand Redom men and a few hundred Tacets, and I was on a dune.')] }],
      texto: [
        T('Numa manhã, os Tacets pararam numa depressão entre as dunas, todos ao mesmo tempo, e ficaram de pé, imóveis, virados para o nascente.', 'One morning the Tacets stopped in a hollow between the dunes, all at the same moment, and stood there, motionless, facing east.'),
        T('Do alto da duna eu vi para onde olhavam. Adiante havia um poço com acampamentos em volta, pequenos e espalhados. O que restava da Pira. Do outro lado, vinda do rumo das Goelas, uma coluna de poeira longa e reta, de gente que marchava no passo de dois, esquerda e direita, sem repouso, que é como os homens marcham. Era Redom.', 'From the top of the dune I saw what they were looking at. Ahead there was a well with camps around it, small and scattered. Whatever was left of the Pyre. On the far side, coming from the direction of the Gullets, a long straight column of dust, of people marching in a count of two, left and right, with no rest, which is how men march. It was Redom.'),
        T('Eram os dois mil de que Oyelu tinha falado, e eu acreditei, daquela distância, que fossem mesmo dos fortes.', 'These were the two thousand Oyelu had spoken of, and even from that distance I believed they were strong ones.'),
        T('Os Tacets esperavam alguma coisa que eu não sabia o que era.', 'The Tacets were waiting for something I could not name.'),
      ],
      escolha: { id: 'crista', pergunta: T('Da crista:', 'From the crest:'), opcoes: [
        { id: 'descer', tom: 'ternura', flag: 'tentou_descer', txt: T('Descer até a Pira e avisá-los.', 'Go down to the Pyre and warn them.'),
          resultado: [T('Desci meia duna. Para que me ouvissem eu teria de chegar perto, e para chegar perto, de dia, entre dois exércitos e centenas de olhos de pedra, teria de ser outra coisa que não um Lúmae.', 'I went halfway down the dune. For them to hear me I would have to get close, and to get close, by day, between two armies and hundreds of stone eyes, I would have to be something other than a Lúmae.'),
            T('Voltei para a crista. Foi a meia duna mais comprida que já desci.', 'I went back to the crest. It was the longest half a dune I have ever gone down.')] },
        { id: 'ficar', tom: 'frieza', txt: T('Ficar e olhar.', 'Stay and watch.'),
          resultado: [T('É o que eu sei fazer melhor: estar longe e ver.', 'It is what I do best: be far away and see.')] },
      ] } },

    // ===================================================== IV · A BOCA SECA BEBE
    { id: 'parte-IV', parte: 'IV', zona: 'batalha', fundo: { img: IMG('batalha-longe'), kb: 'in', dim: .62, clima: 'poeira' },
      cartao: { num: 'IV', nome: T('A Boca Seca Bebe', 'The Dry Mouth Drinks'), epigrafe: T('E a esse dia a Capital deu o nome de Quando a Boca Seca Bebeu Dois Mil.', 'And to that day the Capital gave the name When the Dry Mouth Drank Two Thousand.'), fonte: T('crônicas da Capital Branca', 'chronicles of the White Capital') } },

    { id: 'd01', zona: 'batalha', fundo: { img: IMG('batalha-longe'), kb: 'in', dim: .38, foco: '50% 55%', clima: 'poeira' }, capitular: true, bebe: true,
      sons: [{ voz: 'd01-longe', p: 0 }, { sfx: 'guerra-comeca', p: 1, v: .35 }],
      texto: [
        T('Assisti de longe. Eu já tinha feito isso uma vez.', 'I watched from far away. I had done that once before.'),
        (st) => (rota8(st) === 'A'
          ? T('A água veio antes de qualquer carga. A do poço maior se ergueu toda de uma vez, passou da altura das dunas e foi pelo vale até a crista onde Redom estava formado.', 'The water came before any charge. The water of the largest well rose all at once, climbed past the height of the dunes and went down the valley to the crest where Redom stood in formation.')
          : T('Redom desceu a crista em carga, e a água veio no meio dela. A do poço maior se ergueu toda de uma vez, passou da altura das dunas e engoliu metade da carga.', 'Redom came down the crest in a charge, and the water came in the middle of it. The water of the largest well rose all at once, climbed past the height of the dunes and swallowed half the charge.')),
        T('Água não sobe contra o próprio peso. Alguém estava conjurando, pedindo a ela, e não pedia com cortesia.', 'Water does not rise against its own weight. Someone was conjuring, asking it, and not asking politely.'),
        T('Os Tacets se moveram então, todos de uma vez, e o compasso que eu tinha seguido pelas dunas quebrou para quatro. O silêncio entre os passos virou passo. Era o ataque.', 'Then the Tacets moved, all at once, and the count I had followed across the dunes broke into four. The silence between the steps became a step. It was the attack.'),
      ],
      escolha: { id: 'olhar', pergunta: T('De tão longe, Aheryn olha para:', 'From so far off, Aheryn watches:'), opcoes: [
        { id: 'bronze', tom: 'curiosidade', flag: 'viu_bronze', txt: T('Os Tacets.', 'The Tacets.'),
          resultado: [T('Desceram a duna contra a linha de Redom sem desviar um passo. Passaram ao lado dos acampamentos da Pira sem se virar para eles. E a linha de Redom, que dali era um risco escuro na areia, começou a se dobrar.', 'They went down the dune against Redom’s line without turning a step aside. They passed beside the Pyre’s camps without turning toward them. And Redom’s line, which from there was a dark stroke on the sand, began to bend.')] },
        { id: 'agua', tom: 'curiosidade', flag: 'viu_conjuradora', riscavel: true, se: sobrio, motivo: T('os olhos turvos de vinho', 'my eyes blurred with wine'), txt: T('A água.', 'The water.'),
          // na rota B do Cap. VIII ela luta e morre no fundo do poço seco
          resultado: (st) => (rota8(st) === 'A' ? [T('No alto da crista, onde a água tinha batido, uma figura pequena girava os braços, e a água girava com ela, em cordas, em chicotes, derrubando a gente de Redom aos dez. Em mais de um século, eu não tinha visto conjuradora com tanto domínio da concentração.', 'At the top of the crest, where the water had struck, a small figure was swinging her arms, and the water swung with her, in ropes, in whips, knocking down Redom’s people ten at a time. In more than a century, I had not seen a conjurer with such command of focus.'),
            T('E os Tacets passavam por ela, a um palmo, e não a tocavam.', 'And the Tacets passed her, a hand’s breadth away, and did not touch her.')]
            : [T('Dentro do poço que tinha secado, uma figura pequena girava os braços, e a água girava com ela, em cordas, em chicotes, derrubando a gente de Redom aos dez. Em mais de um século, eu não tinha visto conjuradora com tanto domínio da concentração.', 'Down in the well that had run dry, a small figure was swinging her arms, and the water swung with her, in ropes, in whips, knocking down Redom’s people ten at a time. In more than a century, I had not seen a conjurer with such command of focus.'),
              T('E os Tacets contornavam a boca do poço, a um palmo, e não desciam até ela.', 'And the Tacets went around the mouth of the well, a hand’s breadth away, and did not go down to her.')]) },
        { id: 'grakh', tom: 'ternura', flag: 'viu_grande', txt: T('Os Grakh.', 'The Grakh.'),
          resultado: [T('Os Grakh subiram a duna atrás dos Tacets, entrando pelos buracos que eles abriam. Na frente ia o maior deles, e mesmo dali se via que os outros abriam caminho para ele. Lá no meio da linha de Redom, um ponto parou de lutar com os outros e foi na direção dele.', 'The Grakh came up the dune behind the Tacets, pouring through the holes they made. At the front went the biggest of them, and even from there you could see the others making way for him. Out in the middle of Redom’s line, one point stopped fighting the others and went toward him.')] },
      ] } },

    // O eclipse do Maior NÃO é natural (é obra de quem desce): nenhum aviso antes, e o Aheryn é pego desprevenido.
    { id: 'd02', zona: 'eclipse', classe: 'eclipse', estado: 'alerta', fundo: { img: IMG('batalha-longe'), kb: 'in', dim: .4, foco: '50% 45%', clima: 'cinza' }, capitular: true, bebe: true,
      sons: [{ sfx: 'eclipse-cai', p: 1, v: .6 }, { fundo: { img: IMG('eclipse-longe'), kb: 'in', dim: .12, foco: '50% 40%', clima: 'cinza' }, classe: 've-eclipse', p: 3 }, { sfx: 'sol-volta', p: -1, v: .5 }],
      trai: { luz: 10, atraso: 6500, texto: [T('No escuro, a minha luz subiu sozinha até o pescoço, como sobe quando tenho medo e a cabeça dispara. Respirei fundo, devagar, até ela descer.', 'In the dark my light rose on its own up to the neck, the way it rises when I am afraid and my mind races. I breathed deep, slowly, until it went down.')] },
      texto: [
        T('No meio da tarde, a luz ficou rala.', 'In the middle of the afternoon, the light grew thin.'),
        T('Olhei para cima, e o dia estava virando noite num eclipse.', 'I looked up, and the day was turning to night in an eclipse.'),
        T('Eu não estava pronto. Não tinha havido noites sem lua, nem sinal nenhum no céu. No último eclipse que vi, uma criança Grakh nasceu logo depois, debaixo das minhas mãos.', 'I was not ready. There had been no moonless nights, no sign at all in the sky. At the last eclipse I saw, a Grakh child was born soon after, under my hands.'),
        T('Lá embaixo, no escuro, alguma coisa apareceu entre os Grakh. Eu não a tinha visto chegar. Daquela distância só vi que era grande demais para ser um deles, e que tudo em volta parou para olhar.', 'Down below, in the dark, something appeared among the Grakh. I had not seen it arrive. From that distance I saw only that it was too big to be one of them, and that everything around it stopped to look.'),
        T('Depois o sol voltou pela borda, e aquela criatura enorme estava caindo aos poucos, coberta por centenas de flechas.', 'Then the sun came back around the edge, and that enormous creature was falling bit by bit, covered by hundreds of arrows.'),
      ] },

    { id: 'd03', zona: 'deserto', fundo: { img: IMG('vale-tarde'), kb: 'in', dim: .45, foco: '50% 55%', clima: 'poeira' },
      sons: [{ cena: 'apagar', voz: 'd03-crista', depois: 'd03-crista-b', p: 2 }, { voz: 'd03-desci', p: 3 }],
      texto: [
        T('Quando a batalha acabou, a água não se ergueu mais. Quem a conjurava tinha caído. Uma fila curta de soldados saiu do vale a pé, para o lado das Goelas, carregando outros nos poucos cavalos que sobravam. Daquela distância eu não podia contá-los. Eram menos de cem.', 'When the battle ended, the water did not rise again. Whoever had conjured it had fallen. A short line of soldiers left the valley on foot, toward the Gullets, carrying others on the few horses that were left. From that distance I could not count them. They were fewer than a hundred.'),
        T('Esperei o tempo de os Tacets esfriarem. Eu precisava ter certeza de que nenhum, meio quebrado, ia se levantar quando eu chegasse perto. Quando me levantei da crista, o sol já estava baixo.', 'I waited long enough for the Tacets to cool. I had to be sure that none of them, half broken, would get up when I came near. When I rose from the crest, the sun was already low.'),
        T('Eu já tinha esperado assim uma vez, uma noite inteira, enquanto as luzes da minha cidade se apagavam de dentro para fora. Daquela vez, quando desci, só sobravam os Tacets entre os mortos. Desta vez, não sobrava nenhum de pé.', 'I had waited like that once before, a whole night long, while the lights of my city went out from the inside. That time, when I went down, only the Tacets were left among the dead. This time, not one of them was left standing.'),
        T('Desci.', 'I went down.'),
      ] },

    { id: 'd04', zona: 'campo', fundo: { img: IMG('ikk'), kb: 'in', dim: .4, foco: '35% 40%', lado: 'dir', clima: 'poeira' }, capitular: true,
      texto: [
        T('No vale, o único som era o das moscas, que chegam antes de qualquer um.', 'In the valley the only sound was the flies, which arrive before anyone.'),
        T('Perto dos acampamentos, atrás de um muro de pedras empilhadas às pressas, uma jovem Grakh me esperava de joelhos, com o arco armado e a flecha puxada. Atrás dela, encolhidos, alguns Grakh mais velhos e um bando de crias.', 'Near the camps, behind a wall of stones piled in a hurry, a young Grakh woman was waiting for me on her knees, bow bent and arrow drawn. Behind her, huddled, a few older Grakh and a pack of children.'),
        T('A flecha apontava para o meu peito. A mão que a segurava tremia. Ela estava ferida.', 'The arrow was pointed at my chest. The hand that held it was shaking. She was wounded.'),
      ],
      dialogo: { interlocutor: 'Ikk', rodadas: [
        { id: 'ikk1', antes: [T('— Velho humano parar. Velho dar mais passo, Ikk furar velho.', '— Old human stop. Old one take more step, Ikk pierce old one.')], opcoes: [
          { id: 'maos', tom: 'frieza', txt: T('Abrir as mãos e mostrar que estão vazias.', 'Open my hands and show they are empty.'),
            resposta: [T('Ela olhou as minhas mãos vazias e não baixou o arco.', 'She looked at my empty hands and did not lower the bow.'), T('— Mão vazia matar também.', '— Empty hand kill too.')] },
          { id: 'lingua', tom: 'ternura', se: (st) => st.escolhas.odre !== 'vinho', txt: T('“Eu trazer água. Ikk beber.”', '“I bring water. Ikk drink.”'),
            resposta: [T('Ela piscou. Um velho de pele clara falando do jeito dela devia ser a última coisa que esperava ver depois daquele dia. Baixou a flecha um palmo.', 'She blinked. A pale old man talking the way she did must have been the last thing she expected to see after that day. She lowered the arrow a hand’s breadth.')] },
          { id: 'luz', tom: 'curiosidade', luz: 6, flag: 'ikk_luz', aviso: T('Ikk viu a luz.', 'Ikk saw the light.'), txt: T('Puxar o pano do pulso e lembrar dos dias entre os Grakh.', 'Pull the cloth back from my wrist and remember my days among the Grakh.'),
            resposta: [T('Lembrei da roda e de Hessa, e a luz saiu do pulso e subiu pelo braço. Ikk baixou o arco até o chão.', 'I remembered the ring and Hessa, and the light came out of my wrist and climbed my arm. Ikk lowered the bow to the ground.'),
              T('— Velho da luz. — Disse para os de trás, depois para mim. — Velhos contar. Humano da luz fazer Kronk nascer.', '— Old one of the light. — She said it to the ones behind her, then to me. — Old ones tell. Human of the light make Kronk be born.'),
              T('Pelo jeito eu tinha mais um título, agora entre os Grakh. Entre os poucos que tinham sobrado.', 'It seemed I had one more title, now among the Grakh. Among the few who were left.')] },
        ] },
        { id: 'ikk2', antes: (st) => [st.escolhas.ikk1 === 'lingua' ? T('— Água onde?', '— Water where?') : st.escolhas.ikk1 === 'luz' ? T('— Velho chegar tarde.', '— Old one come late.') : T('— Velho querer o quê?', '— Old one want what?')], opcoes: [
          { id: 'agua', tom: 'ternura', flag: 'deu_agua', aviso: T('Ikk bebeu olhando para mim.', 'Ikk drank looking at me.'), txt: (st) => (st.escolhas.odre === 'vinho' ? T('Dar a ela a água que me restava.', 'Give her what water I had left.') : T('Dar a ela o odre de água.', 'Give her the skin of water.')),
            resposta: [T('Ela bebeu metade depressa demais, soluçou, e passou o resto para trás, para as crias, sem tirar os olhos de mim.', 'She drank half too fast, hiccupped, and passed the rest back to the children, without taking her eyes off me.')] },
          { id: 'perguntar', tom: 'curiosidade', txt: (st) => (st.escolhas.ikk1 === 'lingua' ? T('“A água é para depois. O que aconteceu aqui?”', '“The water can wait. What happened here?”') : T('“O que aconteceu aqui?”', '“What happened here?”')),
            resposta: [T('— Redom vir. Pedra vir. Água vir. Maior vir. — Ela apontou o vale com a ponta da flecha. — Todo mundo morrer. Ikk ter medo.', '— Redom come. Stone come. Water come. Biggest come. — She pointed at the valley with the arrowhead. — Everyone die. Ikk have fear.')] },
          { id: 'cala', silencio: true, tom: 'frieza',
            resposta: [T('Ela esperou um pouco, e contou do mesmo jeito.', 'She waited a little, and told me anyway.'),
              T('— Redom vir. Pedra vir. Água vir. Maior vir. — Ela apontou o vale com a ponta da flecha. — Todo mundo morrer. Ikk ter medo.', '— Redom come. Stone come. Water come. Biggest come. — She pointed at the valley with the arrowhead. — Everyone die. Ikk have fear.')] },
        ] },
      ] },
      depois: [T('Ikk não me deixou chegar perto das crias. Deixou que eu fosse ao vale.', 'Ikk would not let me near the children. She let me go into the valley.')] },

    { id: 'd05', zona: 'campo', fundo: { img: IMG('campo'), kb: 'in', dim: .4, foco: '50% 55%', clima: 'poeira' },
      texto: [
        T('O sol baixava. Eu tinha a luz dele até ele tocar as dunas e, depois disso, só a minha, que eu não queria acender ali.', 'The sun was going down. I had its light until it touched the dunes, and after that only my own, which I did not want to light there.'),
        T('Fui ler os mortos. Um corpo diz pouco. Mil corpos, deitados como caíram, dizem para onde cada um estava virado, e quem era inimigo de quem.', 'I went to read the dead. One body says little. A thousand bodies, lying as they fell, say which way each one was facing, and who was whose enemy.'),
      ],
      minijogo: 'campo',
      sonsDepois: [{ voz: 'd05-porque', p: -1 }],
      depois: (st) => { const r = st.jogos.campo || {};
        return [r.certas >= 2 ? T('Os Tacets tinham lutado do lado dos Grakh.', 'The Tacets had fought on the Grakh’s side.') : T('Levei mais tempo do que devia, mas cheguei lá. Os Tacets tinham lutado do lado dos Grakh.', 'It took me longer than it should have, but I got there. The Tacets had fought on the Grakh’s side.'),
          T('Os Tacets foram feitos pelo meu povo para o trabalho pesado. Numa única noite eu os vi nos trair, todos de uma vez, e desde então me caçam.', 'The Tacets were made by my people for heavy labour. In a single night I saw them betray us, all at once, and ever since they have hunted me.'),
          T('Naquele vale tinham descido do poente para lutar ao lado dos Grakh, contra Redom. E tinham passado a um palmo de uma conjuradora sem tocá-la.', 'In that valley they had come down from the west to fight beside the Grakh, against Redom. And they had passed a hand’s breadth from a conjurer without touching her.'),
          T('Por quê? Eu achava que eles caçavam toda magia forte que encontrassem.', 'Why? I had thought they hunted every strong magic they came across.')]; } },

    { id: 'd06', zona: 'campo', fundo: { img: IMG('gup-kronk'), kb: 'in', dim: .38, foco: '50% 55%', clima: null }, capitular: true,
      sons: [{ sfx: 'choro-gup', p: 1, v: .55 }, { voz: 'd06-som', p: 3, se: (st) => !shaaViva(st) }, { voz: 'd06-som-viva', p: 3, se: shaaViva }],
      texto: [
        T('Já era quase noite quando ouvi o choro.', 'It was nearly night when I heard the crying.'),
        T('Um Grakh pequeno estava agachado no meio do vale, em cima de um corpo muitas vezes maior que ele. Chorava como os Grakh choram, para fora, alto, com raiva, e entre um choro e outro dizia a mesma palavra.', 'A small Grakh was crouched in the middle of the valley, over a body many times his size. He was crying the way the Grakh cry, outward, loud, angry, and between one sob and the next he said the same word.'),
        T('— Kronk. Kronk. Kronk.', '— Kronk. Kronk. Kronk.'),
        (st) => (shaaViva(st) ? T('Era o som. Eu o tinha ouvido pela primeira vez saindo de uma cria, numa roda de cem Grakh calados, e o tinha ouvido virar nome na boca da mãe dele. Era o Grakh que eu tinha salvado.', 'It was the sound. I had heard it for the first time coming out of a newborn, in a ring of a hundred silent Grakh, and I had heard it become a name in his mother’s mouth. It was the Grakh I had saved.')
          : T('Era o som. Eu o tinha ouvido pela primeira vez saindo de uma cria, numa roda de cem Grakh calados, e o tinha ouvido virar nome na boca de uma mãe que morria. Era o Grakh que eu tinha salvado.', 'It was the sound. I had heard it for the first time coming out of a newborn, in a ring of a hundred silent Grakh, and I had heard it become a name in the mouth of a dying mother. It was the Grakh I had saved.')),   // v3.6: com a Shaa viva no V, ela não morria quando disse o nome (gravação d06-som-viva)
        T('Ele estava caído de lado, com o rosto para as tendas, e a areia em volta tinha escurecido e já não escurecia mais. Tinha um corte fundo atrás da coxa, e a mão ainda fechada no cabo de uma maça.', 'He had fallen on his side, his face toward the tents, and the sand around him had darkened and was darkening no more. There was a deep cut behind his thigh, and his hand was still closed on the haft of a mace.'),
        se(denteFicou, T('No pescoço dele, preso numa corda, havia um dente que eu conhecia. Muito tempo antes, a mãe dele o pôs num couro diante de mim, e eu disse que ela ficasse com ele.', 'Around his neck, tied on a cord, was a tooth I knew. Long before, his mother had set it on a hide in front of me, and I had told her to keep it.')),
        se(dorghAqui, T('A poucos passos, de costas, com duas lanças de Redom no peito, estava um Grakh de moicano preto, cicatriz comprida no rosto e o braço marcado por um golpe que tinha fechado havia muito.', 'A few steps away, on his back, with two Redom spears in his chest, lay a Grakh with a black mohawk, a long scar down his face and an arm marked by a blow that had closed long ago.')),
        T('Era o maior Grakh que eu já tinha visto, e eu o tinha visto caber nas duas mãos de Hessa.', 'He was the biggest Grakh I had ever seen, and I had seen him fit in Hessa’s two hands.'),
        T('Ajoelhei do outro lado do corpo. O pequeno parou de chorar e mostrou os dentes para mim.', 'I knelt on the other side of the body. The little one stopped crying and bared his teeth at me.'),
      ],
      // v3.6 · regra 15: o Gup mostra os dentes. O estalo da língua é o nome que o Aheryn ganhou no V (as crianças da Pira o chamam assim, VI k3a).
      escolha: { id: 'gup', pergunta: T('O pequeno mostra os dentes:', 'The little one bares his teeth:'), opcoes: [
        { id: 'estalar', tom: 'ternura', se: estalouV, flag: 'gup_estalo', aviso: T('O pequeno guardou o som.', 'The little one kept the sound.'), txt: T('Estalar a língua para ele.', 'Click my tongue at him.'),
          resultado: [T('Estalei a língua, duas vezes, baixo. O pequeno fechou a boca. Ficou me olhando, e depois estalou a língua de volta, uma vez só, como quem confere.', 'I clicked my tongue, twice, softly. The little one closed his mouth. He kept looking at me, and then clicked his tongue back, just once, as if checking.')] },
        { id: 'maos', tom: 'frieza', txt: T('Mostrar as mãos abertas.', 'Show my open hands.'),
          resultado: [T('Ele não fechou a boca, mas também não pulou em mim.', 'He did not close his mouth, but he did not jump at me either.')] },
        { id: 'quieto', silencio: true, tom: 'curiosidade', txt: T('Ficar quieto e esperar.', 'Stay still and wait.'),
          resultado: [T('Ele rosnou mais um pouco e voltou a chorar, sem tirar os olhos de mim.', 'He growled a little longer and went back to crying, without taking his eyes off me.')] },
      ] } },

    // ===================================================== V · POR TRÁS DA EXISTÊNCIA
    { id: 'parte-V', parte: 'V', zona: 'campo', fundo: { img: IMG('veias-noite'), kb: 'in', dim: .65, clima: 'estrelas' },
      cartao: { num: 'V', nome: T('Por Trás da Existência', 'Behind Existence'), epigrafe: T('Dumael, dumael, corvethune sæl’orin.', 'Dumael, dumael, corvethune sæl’orin.'), fonte: T('louvor Lúmae, quarto verso', 'Lúmae hymn, fourth verse') } },

    { id: 'e01', zona: 'campo', fundo: { lado: 'dir', img: IMG('aheryn-ajoelhado'), kb: 'in', dim: .4, foco: '45% 45%', clima: 'estrelas' }, capitular: true, bebe: true,
      texto: [
        T('Encostei dois dedos no pescoço do Kronk. Lá dentro, muito fundo, alguma coisa ainda batia, de longe em longe, como o último espasmo de um peixe já pescado.', 'I put two fingers to Kronk’s throat. Inside, very deep, something was still beating, now and then, like the last twitch of a fish already caught.'),
        // quanto ele demorou lendo o campo (jogos.campo.tempo): 0 cedo, 1 normal, 2 tarde
        se((st) => (st.jogos.campo || {}).tempo === 0, T('A pele ainda estava quente.', 'The skin was still warm.')),
        se((st) => (st.jogos.campo || {}).tempo === 2, T('A pele já tinha esfriado, como a areia.', 'The skin had already gone cold, like the sand.')),
        T('O pequeno tinha recomeçado. Kronk. Kronk. Mais baixo, sem raiva, como quem bate numa porta onde já não mora ninguém.', 'The little one had started again. Kronk. Kronk. Quieter, without anger, like someone knocking at a door where no one lives any more.'),
        T('Ali eu vi um propósito: uma chance de deixar a minha existência vazia um pouco menos vazia.', 'There I saw a purpose: a chance to make my empty existence a little less empty.'),
        se((st) => temPedra(st) && pedraMao(st), T('{P1} estava solta no meu bolso desde o caminho. Olhei para ela e a guardei no pano. Não era hora para pedras.', '{P1} had been loose in my pocket since the road. I looked at it and put it back in the cloth. It was no time for stones.')),
        se((st) => temPedra(st) && !pedraMao(st), T('{P1} pesava no fundo do embrulho. Tirei-a do pano, olhei para ela, guardei-a de volta. Não era hora para pedras.', '{P1} weighed at the bottom of the bundle. I took it out of its cloth, looked at it, and put it back. It was no time for stones.')),
      ],
      escolha: { id: 'motivo', pergunta: T('O que mais pesou para Aheryn:', 'What weighed most for Aheryn:'), opcoes: [
        { id: 'pergunta', tom: 'curiosidade', txt: T('A pergunta: por que os Tacets lutaram ao lado dos Grakh.', 'The question: why the Tacets fought beside the Grakh.'),
          resultado: [T('Eu queria saber por quê. A única coisa no mundo capaz de me dizer por que os Tacets lutaram ao lado dos Grakh estava do outro lado da existência. Fui o melhor do meu povo exatamente nesse tipo de curiosidade, e foi ela que nos matou.', 'I wanted to know why. The only thing in the world that could tell me why the Tacets had fought beside the Grakh was on the other side of existence. I was the best of my people at exactly that kind of curiosity, and it was what killed us.')] },
        { id: 'afeto', tom: 'ternura', se: (st) => ['confianca', 'respeito'].includes(hessaFaixa(st)), txt: T('Afeição por Hessa, pelos Grakh, pelo Kronk.', 'Affection for Hessa, for the Grakh, for Kronk.'),
          resultado: [T('Eu tinha vivido entre eles. Tinha visto Hessa erguer aquele corpo nas duas mãos quando ele cabia nelas, e tinha saído do deserto para que os Tacets não chegassem até a Pira. Hessa tinha cumprido a parte dela. Ele estava grande. Eu não ia deixá-lo morrer no meio de um vale por falta de tentativa. Por falta de coragem. Chega.', 'I had lived among them. I had seen Hessa lift that body in her two hands when it fitted in them, and I had left the desert so the Tacets would not reach the Pyre. Hessa had kept her part. He had grown big. I was not going to let him die in the middle of a valley for want of trying. For want of courage. Enough.')] },
        { id: 'chega', tom: 'frieza', txt: T('Um século de fuga. Chega.', 'A century of running. Enough.'),
          resultado: [T('Eu estava cansado. De apagar, de remar, de fugir, de assistir do alto de uma duna. Se usar a magia proibida, a mais forte de todas, acendesse em mim tudo o que os Tacets procuram, que viessem. E se eu não voltasse do outro lado da existência, não me importava.', 'I was tired. Of going dark, of rowing, of running, of watching from the top of a dune. If using the forbidden magic, the strongest of all, lit in me everything the Tacets look for, let them come. And if I did not come back from the other side of existence, I did not care.')] },
      ] } },

    { id: 'e02', zona: 'campo', dourado: () => true, fundo: { clip: CLIP('veias'), img: IMG('aheryn-acende'), dim: .35, foco: '50% 45%', clima: 'estrelas' },
      sons: [{ voz: 'e02-pano', p: 0 }, { voz: 'e02-luz', p: 2 }],
      texto: [
        T('Há a magia que pede e a magia que não pede. A segunda vem da concentração: do mundo que só existe dentro da cabeça, atravessa-se a própria existência até o que está por trás dela, o que dá forma ao mundo das coisas. Eu iria buscar o Kronk do outro lado.', 'There is the magic that asks and the magic that does not. The second comes from focus: from the world that exists only inside the mind, you cross existence itself to what lies behind it, what gives shape to the world of things. I would go and fetch Kronk from the other side.'),
        T('Encostei as mãos no peito dele e deixei a cabeça trabalhar, como se tivesse descansado cem anos para aquela tarefa.', 'I laid my hands on his chest and let my mind work, as if I had rested a hundred years for that one task.'),
        T('A luz subiu de uma vez, toda, e o vale ficou de ouro até as dunas.', 'The light rose all at once, all of it, and the valley turned gold out to the dunes.'),
        se(marcado, T('No antebraço, onde um dia a mão de um Tacet tinha fechado, a pele continuou lisa e fria. A luz deu a volta por ali, como sempre.', 'On my forearm, where a Tacet’s hand had once closed, the skin stayed smooth and cold. The light went around it, as always.')),
        T('Então segui o pensamento para dentro e, ao mesmo tempo, para fora de mim. Para o outro lado.', 'Then I followed the thought inward and, at the same time, out of myself. To the other side.'),
      ],
      minijogo: 'fio',
      aoTerminar: (st, r, h) => { h.mudaLuz(12 - st.luz); },
      depois: [] },

    { id: 'e03', zona: 'mesa', classe: 'mesa', fundo: { video: VID('mesa'), img: IMG('mesa-figuras'), kb: 'in', dim: .22, foco: '50% 45%', clima: null }, capitular: true,
      sons: [{ voz: 'e03-mesa', p: 0 }, { voz: 'e03-borda', p: 3 }],
      texto: [
        T('Do outro lado da existência não havia vale, nem noite, nem corpo. Havia uma mesa.', 'On the other side of existence there was no valley, no night, no body. There was a table.'),
        T('Feita de não sei o quê. De poder, de intenção, de vontade. Sei que era a coisa mais antiga que eu já tinha visto, e que tudo o que existe estava espalhado em cima dela em fios de luz finos como cabelo: o deserto, o mar, o gelo, o meu povo morto.', 'Made of I do not know what. Of power, of intent, of will. I know it was the oldest thing I had ever seen, and that everything there is lay spread across it in threads of light as fine as hair: the desert, the sea, the ice, my dead people.'),
        T('Em volta dela, quatro cadeiras. Nas quatro, quatro figuras sentadas, maiores do que qualquer coisa que tenha corpo. Duas brilhavam mais que o sol, como se fossem a própria força da existência.', 'Around it, four chairs. In the four, four figures seated, larger than anything that has a body. Two of them shone brighter than the sun, as if they were the very force of existence.'),
        T('Eu tinha chegado perto daquela mesa uma vez, há mais de um século, e foi o que matou o meu povo. Foi por isso que me deram o Título. Não sobrou vivo quem saiba pronunciá-lo, mas na língua dos homens ele quer dizer O que Viu a Verdade. Agora eu estava ali outra vez.', 'I had come close to that table once, more than a century ago, and it was what killed my people. That is why they gave me the Title. No one is left alive who can pronounce it, but in the language of men it means He Who Saw the Truth. Now I was there again.'),
      ] },

    { id: 'e04a', zona: 'mesa', classe: 'mesa', fundo: { img: IMG('vontade-aelith'), kb: 'in', dx: '24%', dim: .3, foco: '50% 35%', clima: null },
      // v3.6 · P53 à mesa: um pensamento por cadeira (gravações p-tacets, p-golpes, p-dia)
      pensa: [{ id: 'tacets', voz: 'p-tacets', atraso: 10000, luz: 3, tomSeguir: 'curiosidade', t: T('Fomos nós que fizemos os Tacets.', 'We were the ones who made the Tacets.'),
        mais: [T('E nunca nos questionamos a quem eles obedeceriam se não houvesse mais Lúmae.', 'And we never asked ourselves whom they would obey if there were no more Lúmae.')] }],
      texto: [
        T('A primeira que reconheci tinha o rosto do meu povo.', 'The first one I recognised had the face of my people.'),
        T('A mesma simetria, as mesmas linhas debaixo da pele da testa, do pescoço, do peito. Mas as linhas dela estavam escuras, translúcidas e apagadas, e eu já as tinha visto assim.', 'The same symmetry, the same lines beneath the skin of the forehead, the throat, the chest. But her lines were dark, translucent and unlit, and I had seen them like that before.'),
        T('Na noite do Apagar, enquanto eu me escondia, uma figura parecida andou pelas ruas da nossa cidade sem pressa nenhuma, e as luzes se apagavam em volta dela, uma a uma, de dentro para fora. Quem estava perto parava de acender. Pensar deixava de servir. Era a que apagava, o avesso de toda magia.', 'On the night of the Putting Out of the Lights, while I hid, a figure much like her walked through the streets of our city in no hurry at all, and the lights went out around her, one by one, from the inside. Whoever was near stopped being able to light. Thinking stopped being of any use. She was the one who put out, the reverse of all magic.'),
        T('O rosto daquela noite era outro. As linhas apagadas eram as mesmas.', 'The face that night was another. The unlit lines were the same.'),
        T('Ela estava sentada à mesa, com o rosto de todos os meus mortos. Os fios que saíam das mãos dela desciam até o vale, até cada um dos Tacets que eu tinha seguido no escuro.', 'She sat at the table with the face of all my dead. The threads that came from her hands went down to the valley, to every one of the Tacets I had followed in the dark.'),
      ],
      escolha: { id: 'mesaA', pergunta: T('Os fios dos Tacets saíam das mãos dela. Então, no vale:', 'The Tacets’ threads came from her hands. So, in the valley:'), opcoes: [
        { id: 'ela', txt: T('Foi ela que não os deixou tocar a conjuradora.', 'It was she who would not let them touch the conjurer.'),
          resultado: [T('Os Tacets não tinham deixado a conjuradora passar por descuido. A ordem tinha saído daquelas mãos.', 'The Tacets had not let the conjurer pass by oversight. The order had come from those hands.')] },
        { id: 'eles', txt: T('Os Tacets escolheram poupar a conjuradora.', 'The Tacets chose to spare the conjurer.'),
          resultado: [T('Escolher, eles? Fomos nós que os fizemos, e ninguém lhes deu com que escolher. Olhei os fios outra vez. Quem tinha escolhido era ela.', 'Choose, them? We were the ones who made them, and no one gave them anything to choose with. I looked at the threads again. The one who had chosen was her.')] },
        { id: 'nos', txt: T('Os Tacets ainda obedeciam ao meu povo.', 'The Tacets still obeyed my people.'),
          resultado: [T('Se ainda nos obedecessem, eu não teria passado um século fugindo deles. Olhei os fios outra vez. Era a ela que obedeciam, e foi ela que não os deixou tocar a conjuradora.', 'If they still obeyed us, I would not have spent a century running from them. I looked at the threads again. It was her they obeyed, and it was she who would not let them touch the conjurer.')] },
      ] } },

    { id: 'e04b', zona: 'mesa', classe: 'mesa', fundo: { img: IMG('vontade-korath'), kb: 'in', dx: '24%', dim: .3, foco: '50% 35%', clima: null },
      pensa: [{ id: 'golpes', se: jogouV, voz: 'p-golpes', atraso: 10000, luz: 3, tomSeguir: 'frieza', t: T('Golpes limpos.', 'Clean blows.'),
        mais: [T('Como os do Tinido, que empurrou a besta para baixo, nas Goelas.', 'Like those of the Tinn, who pushed the crossbow down, at the Gullets.')] }],
      texto: [
        T('A segunda cadeira era de um homem, ou quase: alguma coisa entre homem e outra coisa, de pele que lembrava pedra branca, e de armadura.', 'The second chair belonged to a man, or nearly: something between a man and something else, with skin like white stone, and in armour.'),
        T('Na noite do Apagar, um cavaleiro entrou pelos nossos portões, de armadura completa, num cavalo branco enorme, e derrubou os meus, um por um, com golpes limpos, quase honrados, se é que existe honra numa noite daquelas.', 'On the night of the Putting Out, a knight rode in through our gates, in full armour, on an enormous white horse, and cut my people down one by one, with clean strokes, almost honourable, if there is such a thing as honour on a night like that.'),
        T('Nunca vi o rosto dele.', 'I never saw his face.'),
      ],
      escolha: { id: 'mesaB', pergunta: T('Golpes limpos. Quem mais luta assim:', 'Clean blows. Who else fights like that:'), opcoes: [
        { id: 'redom', txt: T('O exército de Redom.', 'Redom’s army.'),
          resultado: [T('No vale, os cortes de Redom eram assim, retos, sem desperdício. Nenhum daqueles soldados tinha a técnica do cavaleiro. Mas parecia que ele tinha ensinado todos a lutar.', 'In the valley, Redom’s cuts were like that, straight, nothing wasted. Not one of those soldiers had the knight’s skill. But it looked as though he had taught every one of them to fight.')] },
        { id: 'verthane', txt: T('Os Verthane.', 'The Verthane.'),
          resultado: [T('A pele era quase a deles. Mas nunca ouvi falar de um Verthane a cavalo.', 'The skin was almost theirs. But I have never heard of a Verthane on horseback.'), T('Então me lembrei dos cortes que tinha lido no vale, os de Redom, retos, sem desperdício. Nenhum daqueles soldados tinha a técnica do cavaleiro. Mas parecia que ele tinha ensinado todos a lutar.', 'Then I remembered the cuts I had read in the valley, Redom’s, straight, nothing wasted. Not one of those soldiers had the knight’s skill. But it looked as though he had taught every one of them to fight.')] },
        { id: 'ninguem', txt: T('Ninguém. Aquilo acabou com a minha cidade.', 'No one. That ended with my city.'),
          resultado: [T('Eu quis acreditar nisso.', 'I wanted to believe it.'), T('Então me lembrei dos cortes que tinha lido no vale, os de Redom, retos, sem desperdício. Nenhum daqueles soldados tinha a técnica do cavaleiro. Mas parecia que ele tinha ensinado todos a lutar.', 'Then I remembered the cuts I had read in the valley, Redom’s, straight, nothing wasted. Not one of those soldiers had the knight’s skill. But it looked as though he had taught every one of them to fight.')] },
      ] } },

    { id: 'e04c', zona: 'mesa', classe: 'mesa', fundo: { img: IMG('vontade-thrym'), kb: 'in', dx: '24%', dim: .3, foco: '50% 35%', clima: null },
      pensa: [{ id: 'dia', voz: 'p-dia', atraso: 10000, luz: 3, tomSeguir: 'ternura', flag: 'pensou_dia', t: T('Dia ser comido. Maior nascer.', 'Day be eaten. Biggest be born.'),
        mais: (st) => [jogouV(st) ? T('Ghru dizia isso rindo, com os ombros. Não sei se daria risada se soubesse quão grande e monstruoso ele era.', 'Ghru used to say it laughing, with his shoulders. I do not know if he would have laughed, had he known how big and monstrous it was.')
          : T('Os velhos Grakh dizem isso rindo. Não sabem o que estão dizendo.', 'The old Grakh say it laughing. They do not know what they are saying.')] }],
      texto: [
        T('A terceira era enorme, entre Grakh e Aug.', 'The third was enormous, between Grakh and Aug.'),
        T('Na noite do Apagar, o maior Grakh de todos entrou pelos portões abertos rindo, com uma horda atrás. Eu me lembrava do riso. E do eclipse.', 'On the night of the Putting Out, the biggest Grakh of all came in through the open gates laughing, with a horde behind him. I remembered the laugh. And the eclipse.'),
        T('O que estava sentado ali se parecia muito com aquele Grakh gigante, mas não ria. Os olhos estavam apagados, ausentes.', 'The one sitting there looked very much like that giant Grakh, but he was not laughing. His eyes were dark, absent.'),
        T('E de dentro dele descia um fio mais grosso que os outros, até o vale, até o peito do Grakh debaixo das minhas mãos.', 'And from inside him a thread thicker than the others went down to the valley, to the chest of the Grakh under my hands.'),
      ],
      escolha: { id: 'mesaC', pergunta: T('Ele não ria mais, e os olhos estavam apagados:', 'He was no longer laughing, and his eyes were dark:'), opcoes: [
        { id: 'caiu', txt: T('Foi ele que caiu debaixo das flechas.', 'It was he who fell under the arrows.'),
          resultado: [T('O Grakh gigante do vale era o mesmo que esmagou o meu povo na noite do Apagar. Poucas horas antes, eu o tinha visto ser coberto de flechas e morrer. E ali, aquele ser que me lembrava tanto ele estava ausente.', 'The giant Grakh of the valley was the same one that crushed my people on the night of the Putting Out. Only hours before, I had seen him covered in arrows, and die. And there, that being who reminded me so much of him was absent.'), T('As flechas tinham derrubado um corpo. Ele continuava sentado ali.', 'The arrows had brought down a body. He was still sitting there.')] },
        { id: 'outro', txt: T('O que caiu no vale era outro.', 'What fell in the valley was another.'),
          resultado: [T('O corpo era outro, de outro rosto. Mas vi um fio fino que se extinguia entre ele e o Grakh gigante coberto de flechas, esvaindo. Não. Era ele, sim.', 'The body was another, with another face. But I saw a fine thread dying out between him and the giant Grakh covered in arrows, draining away. No. It was him.'), T('As flechas tinham derrubado um corpo. Ele continuava sentado ali.', 'The arrows had brought down a body. He was still sitting there.')] },
      ] } },

    { id: 'e04d', zona: 'mesa', classe: 'mesa', fundo: { img: IMG('vontade-vespera'), kb: 'in', dim: .3, foco: '50% 35%', clima: null },
      texto: [
        T('A quarta tinha escamas que pegavam uma luz que não havia ali, entre Nymae e Meré.', 'The fourth had scales that caught a light that was not there, between Nymae and Meré.'),
        T('Na noite do Apagar, os nossos deixaram entrar uma mulher pela porta pequena, uma que trazia água. Quando ela atravessou a praça, as fontes ficaram lisas, com a água ainda caindo. De manhã, estavam amargas de veneno.', 'On the night of the Putting Out, our people let a woman in through the small door, one who brought water. When she crossed the square, the fountains went smooth, with the water still falling. By morning they were bitter with poison.'),
        T('Os olhos dela também estavam apagados.', 'Her eyes were dark too.'),
      ],
      escolha: { id: 'mesaD', pergunta: T('Ela me lembrava alguém:', 'She reminded me of someone:'), opcoes: [
        { id: 'agua', txt: T('A mulher que trouxe a água amarga.', 'The woman who brought the bitter water.'),
          resultado: [T('A da porta pequena. Mas “quando ela passa, a água para” eu tinha ouvido de Kaimana, sem rir, sobre a Madrinha. E no vale a água tinha obedecido a uma Nymae, até ela ser partida ao meio por um soldado de Redom.', 'The one from the small door. But “when she passes, the water stops” I had heard from Kaimana, unsmiling, about the Godmother. And in the valley the water had obeyed a Nymae, until a soldier of Redom cut her in half.'), T('À mesa o rosto era outro, parecido, e me lembrava um pouco o de Kaimana também.', 'At the table the face was another, alike, and it reminded me a little of Kaimana’s as well.'), T('A Madrinha de Kaimana tinha envenenado a minha cidade, muito antes de Kaimana nascer.', 'Kaimana’s Godmother had poisoned my city, long before Kaimana was born.'), T('E assim como o fio do Grakh gigante se desprendia do seu criador, sentado na cadeira, o fio da Madrinha se apagava na direção daquela mulher de traços Nymae e Meré.', 'And just as the giant Grakh’s thread was coming loose from its maker, seated in his chair, the Godmother’s thread was going dark toward that woman with the features of Nymae and Meré.')] },
        { id: 'madrinha', txt: T('A Madrinha de Kaimana.', 'Kaimana’s Godmother.'),
          resultado: [T('“Quando ela passa, a água para.” Kaimana tinha me dito isso sem rir. As nossas fontes também pararam, naquela noite. E no vale a água tinha obedecido a uma Nymae, até ela ser partida ao meio por um soldado de Redom.', '“When she passes, the water stops.” Kaimana had told me so without laughing. Our fountains stopped too, that night. And in the valley the water had obeyed a Nymae, until a soldier of Redom cut her in half.'), T('À mesa o rosto era outro, parecido, e me lembrava um pouco o de Kaimana também.', 'At the table the face was another, alike, and it reminded me a little of Kaimana’s as well.'), T('A Madrinha de Kaimana tinha envenenado a minha cidade, muito antes de Kaimana nascer.', 'Kaimana’s Godmother had poisoned my city, long before Kaimana was born.'), T('E assim como o fio do Grakh gigante se desprendia do seu criador, sentado na cadeira, o fio da Madrinha se apagava na direção daquela mulher de traços Nymae e Meré.', 'And just as the giant Grakh’s thread was coming loose from its maker, seated in his chair, the Godmother’s thread was going dark toward that woman with the features of Nymae and Meré.')] },
        { id: 'conjuradora', txt: T('A conjuradora do vale.', 'The conjurer from the valley.'),
          resultado: [T('A Nymae do chicote de água, que um soldado de Redom partiu ao meio. Mas as nossas fontes já tinham parado para ela, mais de um século antes. E Kaimana tinha me dito, sem rir: “Quando ela passa, a água para.”', 'The Nymae with the whip of water, whom a soldier of Redom cut in half. But our fountains had already stopped for her, more than a century before. And Kaimana had told me, without laughing: “When she passes, the water stops.”'), T('À mesa o rosto era outro, parecido, e me lembrava um pouco o de Kaimana também.', 'At the table the face was another, alike, and it reminded me a little of Kaimana’s as well.'), T('A Madrinha de Kaimana tinha envenenado a minha cidade, muito antes de Kaimana nascer.', 'Kaimana’s Godmother had poisoned my city, long before Kaimana was born.'), T('E assim como o fio do Grakh gigante se desprendia do seu criador, sentado na cadeira, o fio da Madrinha se apagava na direção daquela mulher de traços Nymae e Meré.', 'And just as the giant Grakh’s thread was coming loose from its maker, seated in his chair, the Godmother’s thread was going dark toward that woman with the features of Nymae and Meré.')] },
      ] } },

    { id: 'e05', zona: 'mesa', classe: 'mesa', fundo: { img: IMG('mesa-figuras'), kb: 'out', dim: .22, foco: '50% 45%', clima: null },
      sons: [{ voz: 'e05-vontades', p: 2 }, { voz: 'e05-brasa', p: 3 }, { fundo: { video: VID('aelith-nota'), img: IMG('vontade-aelith'), kb: 'in', dim: .2, foco: '50% 40%', clima: null, umaVez: true }, p: 3 }],
      texto: [
        T('Agora entendi de uma vez. Aqueles seres eram a própria existência. Fui eu que levei ao meu povo o saber de que eles existiam. Fomos juntos atrás de entender o que eles eram e, pouco tempo depois, vieram nos apagar.', 'Now I understood all at once. Those beings were existence itself. It was I who brought my people the knowledge that they were there. We went together after understanding what they were and, a short time later, they came to put us out.'),
        T('Na noite do Apagar, os quatro tinham agido contra os Lúmae de uma só vez, descendo ao nosso mundo em formas de carne para exterminar o meu povo. Por quê? Por ver o outro lado? Por descobrir a verdade?', 'On the night of the Putting Out, the four had acted against the Lúmae all at once, coming down into our world in forms of flesh to exterminate my people. Why? For seeing the other side? For discovering the truth?'),
        T('Busquei uma palavra para nomeá-los. As Quatro Vontades.', 'I searched for a word to name them. The Four Wills.'),
        T('A que tinha o rosto do meu povo virou o rosto para mim. Os olhos dela se abriram em alarme. E eu voltei a mim, ao meu corpo, que parecia queimar de dentro para fora.', 'The one with the face of my people turned her face toward me. Her eyes went wide in alarm. And I came back to myself, to my body, which felt as if it were burning from the inside out.'),
      ] },

    { id: 'e06', zona: 'campo', fundo: { video: VID('kronk-respira'), img: IMG('kronk-respira'), kb: 'in', dim: .38, foco: '50% 50%', clima: 'estrelas' }, capitular: true,
      cenaViva: 'respira',
      sons: [{ voz: 'e06-respira', p: 0, se: () => !window.__cenaFalou }, { sfx: 'kronk-respira', p: 0, v: .6, se: () => !window.__cenaFalou }],
      texto: [
        T('Debaixo das minhas mãos, o peito do Kronk subiu. Desceu. Subiu.', 'Under my hands, Kronk’s chest rose. Fell. Rose.'),
        T('O pequeno, que tinha se deitado em cima da barriga dele, subiu e desceu junto, e gritou alguma coisa que não era o nome.', 'The little one, who had lain down on his belly, rose and fell with it, and shouted something that was not the name.'),
        (st) => (punho(st) === 'tocar' ? T('A mão enorme do Kronk soltou o cabo da maça e apertou a minha. No dia em que ele nasceu, aquela mão cabia na minha palma e fechou em volta do meu dedo, e daquela vez eu consegui tirar o dedo. Desta vez não tirei.', 'Kronk’s huge hand let go of the haft of the mace and gripped mine. On the day he was born, that hand fitted in my palm and closed around my finger, and that time I managed to pull the finger free. This time I did not.')
          : punho(st) === 'naoTocar' ? T('A mão enorme do Kronk soltou o cabo da maça e apertou a minha. No dia em que ele nasceu, eu não toquei aquela mão. Desta vez foi ela que me achou.', 'Kronk’s huge hand let go of the haft of the mace and gripped mine. On the day he was born, I did not touch that hand. This time it was the hand that found me.')
            : T('A mão enorme do Kronk soltou o cabo da maça e apertou a minha, como tinha apertado o meu dedo no dia em que nasceu.', 'Kronk’s huge hand let go of the haft of the mace and gripped mine, the way it had gripped my finger on the day he was born.')),
      ],
      // v3.6 · regra 15: a mão do Kronk aperta a dele; a última linha vai para as duas respostas
      escolha: { id: 'maoKronk', pergunta: T('A mão dele na minha:', 'His hand in mine:'), opcoes: [
        { id: 'apertar', tom: 'ternura', txt: T('Apertar a mão dele.', 'Squeeze his hand.'),
          resultado: [T('Os meus dedos nem davam a volta nos dele.', 'My fingers did not even reach around his.'), T('Depois disso, não me lembro de mais nada até o amanhecer.', 'After that, I remember nothing until dawn.')] },
        { id: 'deixar', tom: 'frieza', txt: T('Deixar a mão onde ele a pôs.', 'Leave my hand where he put it.'),
          resultado: [T('Deixei a mão onde ele a tinha posto, e foi o bastante para os dois.', 'I left my hand where he had put it, and it was enough for both of us.'), T('Depois disso, não me lembro de mais nada até o amanhecer.', 'After that, I remember nothing until dawn.')] },
      ] } },

    // ===================================================== VI · A BRASA
    { id: 'parte-VI', parte: 'VI', zona: 'amanhecer', fundo: { img: IMG('amanhecer-vale'), kb: 'in', dim: .62, clima: 'poeira' },
      cartao: { num: 'VI', nome: T('A Brasa', 'The Ember'), epigrafe: T('nós, os perdidos, achamos o caminho', 'we, the lost, have found the way'), fonte: T('louvor Lúmae, segundo verso', 'Lúmae hymn, second verse') } },

    { id: 'f01', zona: 'amanhecer', fundo: { img: IMG('aheryn-poco'), kb: 'in', dim: .4, foco: '45% 45%', clima: 'poeira' }, capitular: true,
      sons: [{ voz: 'f01-zumbido', p: 0 }],
      texto: [
        T('Recobrei os sentidos com um zumbido baixo no fundo dos ouvidos, que foi embora quando prestei atenção nele e voltou quando parei de prestar.', 'I came to with a low hum at the back of my ears, which went away when I paid attention to it and came back when I stopped.'),
        T('Fui ao poço beber. A água tinha gosto de enxofre, e no reflexo dela havia um velho com o cabelo mais branco do que o meu.', 'I went to the well to drink. The water tasted of sulphur, and in its reflection there was an old man with hair whiter than mine.'),
        T('Puxei uma mecha para a frente dos olhos. Era o meu.', 'I pulled a lock down in front of my eyes. It was mine.'),
        T('Do outro lado da existência tinha ficado uma boa parte da minha.', 'On the other side of existence, a good part of my own had stayed behind.'),
        se((st) => st.escolhas.motivo === 'chega', T('Eu tinha ido até lá disposto a não voltar. Voltei com o cabelo branco e um zumbido no ouvido. Ou voltei pela metade.', 'I had gone there willing not to come back. I came back with white hair and a hum in my ears. Or I came back halfway.')),
        T('Atrás de mim, alguém comia.', 'Behind me, someone was eating.'),
      ] },

    { id: 'f02', zona: 'amanhecer', fundo: { img: IMG('kronk-come'), kb: 'in', dim: .4, foco: '50% 45%', clima: 'poeira' }, capitular: true,
      sons: [{ sfx: 'kronk-grrum', p: 3, v: .7 }],
      texto: [
        T('O Grakh estava sentado de pernas cruzadas no meio do vale, com o corte da coxa amarrado num pedaço de couro, comendo carne seca tirada do alforje de algum morto de Redom. O pequeno dormia no colo dele.', 'The Grakh was sitting cross-legged in the middle of the valley, the cut on his thigh bound with a strip of hide, eating dried meat taken from the pack of some dead Redom soldier. The little one was asleep in his lap.'),
        T('Comia sem parar, enchendo os dois estômagos. Parou quando me viu.', 'He was eating without stopping, filling both his stomachs. He stopped when he saw me.'),
        (st) => (maeOlhou(st) || !jogouV(st) ? T('Olhou para mim de cima a baixo, sem pressa, como a mãe dele olhou para ele no dia em que nasceu.', 'He looked me over from top to bottom, taking his time, the way his mother had looked at him the day he was born.')
          : T('Olhou para mim de cima a baixo, sem pressa, como a mãe dele não teve tempo de olhar para ele no dia em que nasceu.', 'He looked me over from top to bottom, taking his time, the way his mother had no time to look at him the day he was born.')),   // v3.6: regra 18 (no V ela morreu antes de olhar)
        T('A barriga dele roncou alto. GRRUM. O pequeno acordou, olhou para ele e voltou a dormir.', 'His belly rumbled loudly. GRRUM. The little one woke, looked at him, and went back to sleep.'),
        T('— VELHO MORTO FICAR VIVO?', '— DEAD OLD ONE COME ALIVE?'),
      ],
      dialogo: { interlocutor: 'Kronk', rodadas: [
        { id: 'k1', opcoes: [
          { id: 'nome', tom: 'ternura', flag: 'disse_nome9', aviso: T('Kronk repetiu o nome.', 'Kronk said the name back.'), txt: T('“Meu nome é Aheryn.”', '“My name is Aheryn.”'),
            resposta: (st) => respostaNome(st) },
          { id: 'onde', tom: 'curiosidade', txt: T('“Onde você esteve, depois da batalha e antes de acordar?”', '“Where were you, after the battle and before you woke?”'),
            resposta: [T('Ele pensou. Pensar custava a ele, e ele pagava sem reclamar.', 'He thought. Thinking cost him, and he paid without complaint.'),
              T('— KRONK NÃO SABER. LÁ NÃO TER CHEIRO. LÁ KRONK NÃO TER NARIZ, NEM SER KRONK. — Pôs a mão aberta na barriga. — KRONK SER BRASA. FOGO GRANDE, MAIOR QUE TUDO. KRONK DENTRO DO FOGO. FOGO QUENTE. DEPOIS VELHO PUXAR KRONK PRO CORPO DE KRONK.', '— KRONK NOT KNOW. THERE NOT HAVE SMELL. THERE KRONK NOT HAVE NOSE, NOT BE KRONK. — He laid his open hand on his belly. — KRONK BE EMBER. BIG FIRE, BIGGER THAN EVERYTHING. KRONK INSIDE THE FIRE. FIRE HOT. AFTER, OLD ONE PULL KRONK TO KRONK BODY.'),
              T('— Eu puxei você de volta.', '— I pulled you back.'),
              T('— VELHO PUXAR. — Ele me olhou com alguma coisa parecida com censura. — FOGO ERA BOM.', '— OLD ONE PULL. — He looked at me with something close to reproach. — FIRE WAS GOOD.')] },
          { id: 'comer', tom: 'ironia', txt: T('“Coma. Depois conversamos.”', '“Eat. We will talk afterwards.”'),
            resposta: [T('— KRONK JÁ COMER. — Ele me estendeu um pedaço de carne. Na mão dele, o pedaço parecia pequeno. Na minha, era um almoço inteiro.', '— KRONK ALREADY EAT. — He held out a piece of meat to me. In his hand the piece looked small. In mine, it was a whole lunch.'),
              T('Comemos juntos, calados.', 'We ate together, in silence.')] },
        ] },
        { id: 'k2', antes: (st) => (st.escolhas.k1 === 'onde' ? [T('— VELHO VER O FOGO?', '— OLD ONE SEE THE FIRE?')]
          : [T('Depois pôs a mão aberta na barriga.', 'Then he laid his open hand on his belly.'),
            T('— KRONK MORRER. KRONK SABER. LÁ NÃO TER CHEIRO, NENHUM. KRONK SER BRASA. FOGO GRANDE, MAIOR QUE TUDO. KRONK DENTRO. — Franziu a testa. — VELHO PUXAR KRONK PARA FORA. VELHO VER O FOGO?', '— KRONK DIE. KRONK KNOW. THERE NOT HAVE SMELL, NONE. KRONK BE EMBER. BIG FIRE, BIGGER THAN EVERYTHING. KRONK INSIDE. — He frowned. — OLD ONE PULL KRONK OUT. OLD ONE SEE THE FIRE?')]), opcoes: [
          { id: 'tudo', tom: 'curiosidade', flag: 'contou_tudo', aviso: T('Kronk parou de mastigar.', 'Kronk stopped chewing.'), txt: T('Tentar explicar tudo o que vi à mesa.', 'Try to explain everything I saw at the table.'),
            resposta: [T('Contei. A mesa, as quatro cadeiras, a que apagava, o homem da armadura, a mulher de escamas, e o maior de todos, de olhos apagados, de cujo peito descia um fio grosso até o dele.', 'I told him. The table, the four chairs, the one who put out, the man in armour, the woman with scales, and the biggest of them all, his eyes dark, from whose chest a thick thread came down to his.'),
              T('Ele ouviu até o fim, com a carne parada na mão. Quando acabei, apontou para o lugar onde a coisa grande tinha caído na véspera. Ali agora só havia flechas e um resto de luz fraca na areia.', 'He listened to the end, the meat forgotten in his hand. When I finished, he pointed at the place where the big thing had fallen the day before. Now there was only arrows there and a last of faint light in the sand.'),
              T('— MAIOR?', '— BIGGEST?'), T('— O Maior.', '— The Biggest.'),
              T('— MAIOR SENTAR NA MESA. — Ele pensou nisso. — MAIOR SENTAR. GRAKH LUTAR.', '— BIGGEST SIT AT THE TABLE. — He thought about it. — BIGGEST SIT. GRAKH FIGHT.'),
              T('E não disse mais nada sobre aquilo.', 'And he said nothing more about it.')] },
          { id: 'parte', tom: 'ternura', flag: 'contou_parte', txt: T('Contar só do fio que puxei.', 'Tell him only about the thread I pulled.'),
            resposta: [T('— Fogo eu não vi. Vi um fio descendo de alguém muito grande, que parecia ser da sua espécie. O fio levava até você. Puxei você por ele.', '— I did not see any fire. I saw a thread coming down from someone very big, who seemed to be of your kind. The thread led to you. I pulled you back along it.'),
              T('— KRONK NÃO VER FIO. QUE FIO? — Deu de ombros. — KRONK SER O FOGO.', '— KRONK NOT SEE THREAD. WHAT THREAD? — He shrugged. — KRONK BE THE FIRE.'), T('E voltou a comer.', 'And he went back to eating.')] },
          { id: 'nada', tom: 'frieza', flag: 'nao_contou', aviso: T('Kronk voltou à carne sem olhar para mim.', 'Kronk went back to his meat without looking at me.'), txt: T('Não contar nada.', 'Tell him nothing.'),
            resposta: [T('— Não vi nada. Eu estava ocupado puxando você.', '— I saw nothing. I was busy pulling you.'),
              T('Ele me olhou como os Grakh olham para a carne antes de comer, para saber se está boa. Não disse mais nada.', 'He looked at me the way the Grakh look at meat before eating it, to see whether it is good. He said nothing more.')] },
        ] },
        { id: 'k3', se: (st) => st.escolhas.k1 !== 'nome', antes: [T('Ele limpou a boca com as costas da mão e apontou o queixo para mim.', 'He wiped his mouth with the back of his hand and jutted his chin at me.'), T('— VELHO SER QUEM?', '— OLD ONE BE WHO?')], opcoes: [
          { id: 'nome3', tom: 'ternura', flag: 'disse_nome9', aviso: T('Kronk repetiu o nome.', 'Kronk said the name back.'), txt: T('“Aheryn.”', '“Aheryn.”'), resposta: (st) => respostaNome(st) },
        ] },
      ] },
      depois: [] },

    { id: 'f03', zona: 'amanhecer', fundo: { lado: 'dir', img: IMG('ikk-crias'), kb: 'in', dim: .42, foco: '40% 45%', clima: 'poeira' },
      texto: [
        se(dorghAqui, T('Kronk foi até o Grakh de moicano e ficou de pé ao lado dele.', 'Kronk went to the Grakh with the mohawk and stood beside him.')),
        se(dorghAqui, T('— DORGH. — Disse para mim, apontando. Depois não disse mais nada, e pelo silêncio entendi que não era um morto qualquer.', '— DORGH. — He said it to me, pointing. Then he said nothing more, and from the silence I understood this was no ordinary dead man.')),
        (st) => (ikkGosta(st) ? [T('Ikk veio mancando até ele, apoiada no arco, e deu um soco no ombro dele com toda a força que tinha.', 'Ikk came limping up to him, leaning on her bow, and punched him in the shoulder with all the strength she had.'),
          T('— Kronk morrer e Kronk voltar? Ikk feliz.', '— Kronk die and Kronk come back? Ikk happy.'),
          T('— KRONK VOLTAR. — Ele estendeu a ela o resto da carne. Ikk comeu ali mesmo, encostada nele.', '— KRONK COME BACK. — He held out the rest of the meat to her. Ikk ate it right there, leaning on him.')]
          : [T('Ikk ficou onde estava, atrás do muro, com as crias. Olhou para Kronk de pé e não baixou o arco de todo.', 'Ikk stayed where she was, behind the wall, with the children. She looked at Kronk on his feet and did not lower her bow all the way.')]),
        (st) => (tukk(st) ? (tukkSemBraco(st) ? T('Tukk, o que eu tinha arrastado para fora da linha nas Goelas quando nós dois éramos menos velhos, agora com o toco do braço amarrado em couro, parou na frente de Kronk, e me disse, sem riso:', 'Tukk, whom I had dragged out of the line at the Gullets when the two of us were less old, now with the stump of his arm bound in leather, stopped in front of Kronk, and said to me, without a laugh:')
          : T('Tukk, o que eu tinha arrastado para fora da linha nas Goelas quando nós dois éramos menos velhos, agora de dreads grisalhos, parou na frente de Kronk, e me disse, sem riso:', 'Tukk, whom I had dragged out of the line at the Gullets when the two of us were less old, now grey in his dreadlocks, stopped in front of Kronk, and said to me, without a laugh:'))
          : T('Um dos velhos, de dreads grisalhos e mãos cinzentas de cinza, parou na frente de Kronk, e me disse, sem riso:', 'One of the old ones, grey in his dreadlocks, his hands grey with ash, stopped in front of Kronk, and said to me, without a laugh:')),
        T('— Dia ser comido. Maior nascer.', '— Day be eaten. Biggest be born.'),
        se((st) => !tukk(st), T('Depois soube que se chamava Rruk.', 'Later I learned his name was Rruk.')),
        T('Eu tinha ouvido aquela frase muitas vezes, sempre com riso. Sem riso, só uma vez antes, e também estava ajoelhado na areia.', 'I had heard that line many times, always with a laugh. Without one, only once before, and I had been kneeling in the sand then as well.'),
        se((st) => !!st.f.pensou_dia, T('Agora eu sabia o que ela queria dizer.', 'Now I knew what it meant.')),   // v3.6: quem seguiu o pensamento da e04c
        T('— MAIOR MORRER. — Kronk apontou para o monte de flechas. — KRONK NÃO SER MAIOR. KRONK SER KRONK.', '— BIGGEST DIE. — Kronk pointed at the mound of arrows. — KRONK NOT BE BIGGEST. KRONK BE KRONK.'),
      ],
      // v3.6 · regra 15: a autodefinição do Kronk pede resposta
      escolha: { id: 'kronkKronk', pergunta: T('Kronk ser Kronk:', 'Kronk be Kronk:'), opcoes: [
        { id: 'braco', tom: 'ternura', txt: T('Pôr a mão no braço dele.', 'Put my hand on his arm.'),
          resultado: [T('Pus a mão no braço dele. Ele olhou a minha mão e não a tirou.', 'I put my hand on his arm. He looked at my hand and did not move it.')] },
        { id: 'basta', tom: 'ironia', txt: T('“Kronk é nome bastante.”', '“Kronk is name enough.”'),
          resultado: [T('— KRONK SABER. — E voltou a mastigar.', '— KRONK KNOW. — And he went back to chewing.')] },
        { id: 'calar', silencio: true, tom: 'frieza', txt: T('Ficar calado.', 'Stay silent.'),
          resultado: [T('Ele esperou um pouco, depois foi buscar mais carne.', 'He waited a little, then went to fetch more meat.')] },
      ] } },

    { id: 'f04', zona: 'amanhecer', fundo: { img: IMG('poco-grupo'), kb: 'in', dim: .45, foco: '50% 55%', clima: 'poeira' },
      pensa: [{ id: 'gelo', voz: 'p-gelo', atraso: 14000, luz: 3, tomSeguir: 'ternura', t: T('O Manto Branco.', 'The White Mantle.'),
        mais: [T('A terra de Gelunah. Os Aug me conhecem há cinquenta anos e nunca perguntaram o que eu sou. Foi lá que vivi mais tempo sem ser achado.', 'Gelunah’s land. The Aug have known me for fifty years and never asked what I am. It was there that I lived longest without being found.')] }],
      texto: [
        T('Era pouco o que restava da Pira: a Ikk, que não andava sem apoio, meia dúzia de velhos, umas vinte crias, o Kronk e o pequeno que dormia encostado nele.', 'Little was left of the Pyre: Ikk, who could not walk without support, half a dozen old ones, some twenty children, Kronk, and the little one who slept leaning against him.'),
        T('— Redom voltar — disse Ikk. — Todo ano voltar.', '— Redom come back — said Ikk. — Every year come back.'),
        T('Ela tinha razão. A fila curta que saiu do vale chegaria às Goelas, das Goelas a notícia chegaria à Capital, e a Capital mandaria outra coluna.', 'She was right. The short line that left the valley would reach the Gullets, from the Gullets the news would reach the Capital, and the Capital would send another column.'),
      ],
      dialogo: { interlocutor: 'Ikk', rodadas: [
        { id: 'n1', antes: [T('— Ir para onde? — Ikk perguntou para Kronk, e depois para mim, como se eu soubesse.', '— Go where? — Ikk asked Kronk, and then me, as if I would know.')], opcoes: [
          { id: 'norte', tom: 'curiosidade', txt: T('“Para o norte. Para os Aug.”', '“North. To the Aug.”'),
            resposta: (st) => [T('— Aug. — ' + velhoNome(st) + ' riu. — Só Grakh ruim ir pro frio.', '— Aug. — ' + velhoNome(st) + ' laughed. — Only bad Grakh go to the cold.')] },
          { id: 'costume', tom: 'ternura', txt: T('“O que os Grakh fazem quando a areia expulsa vocês?”', '“What do the Grakh do when the sand drives you out?”'),
            resposta: (st) => [T('— Ir pro frio — disse ' + velhoNome(st) + '. — Aug. Caminho perigoso, muito humano. Redom.', '— Go to the cold — said ' + velhoNome(st) + '. — Aug. Dangerous road, many humans. Redom.')] },
        ] },
        { id: 'n2', antes: [T('— FRIO SER LONGE — disse Kronk. — IKK NÃO ANDAR. POUCO GRAKH, MUITO HOMEM.', '— COLD BE FAR — said Kronk. — IKK NOT WALK. FEW GRAKH, MANY MEN.')], opcoes: [
          { id: 'baixo', tom: 'curiosidade', txt: T('“Há um caminho por baixo.”', '“There is a way underneath.”'),
            resposta: (st) => [T('— A duas semanas daqui há uma cidade do meu povo, onde as torres zumbem. Embaixo dela correm galerias que passam por baixo da terra e saem no gelo, perto de onde vivem os Aug.', '— Two weeks from here there is a city of my people, where the towers hum. Under it run galleries that pass beneath the land and come out on the ice, near where the Aug live.'),
              T('— ' + velhoNome(st) + ' ouvir falar desse caminho — disse ' + velhoNome(st) + '. — Ninguém ir por lá.', '— ' + velhoNome(st) + ' hear of that road — said ' + velhoNome(st) + '. — Nobody go there.'),
              T('— Ninguém anda lá desde que o meu povo morreu. Por isso é o caminho.', '— Nobody has walked there since my people died. That is why it is the way.')] },
          { id: 'atalho', tom: 'ironia', txt: T('“Conheço um atalho. Vocês não vão gostar dele.”', '“I know a shortcut. You will not like it.”'),
            resposta: (st) => [T('— Há uma cidade do meu povo a duas semanas daqui. As torres dela zumbem, e embaixo dela há galerias que passam por baixo da terra e saem no gelo, perto dos Aug. Ninguém anda lá desde que o meu povo morreu.', '— There is a city of my people two weeks from here. Its towers hum, and under it there are galleries that pass beneath the land and come out on the ice, near the Aug. Nobody has walked there since my people died.'),
              T('— Ikk não gostar — disse Ikk.', '— Ikk not like — said Ikk.'),
              T('— ' + velhoNome(st) + ' ouvir falar desse caminho — disse ' + velhoNome(st) + '. — Ninguém ir por lá.', '— ' + velhoNome(st) + ' hear of that road — said ' + velhoNome(st) + '. — Nobody go there.'),
              T('— Eu avisei.', '— I warned you.')] },
        ] },
      ] },
      depois: [T('Ikk olhou para as crias. Olhou para o vale.', 'Ikk looked at the children. She looked at the valley.'), T('— Redom voltar — disse outra vez.', '— Redom come back — she said again.'), T('Era o sim dela.', 'It was her yes.')] },

    { id: 'f06', zona: 'amanhecer', fundo: { img: IMG('partida'), kb: 'out', dim: .42, foco: '50% 55%', clima: 'poeira' }, capitular: true,
      texto: [
        (st) => (ikkGosta(st)
          ? [T('Partimos com o sol. Kronk levava Ikk nas costas e o pequeno no ombro, e não parecia sentir o peso de nenhum dos dois.', 'We left with the sun. Kronk carried Ikk on his back and the little one on his shoulder, and did not seem to feel the weight of either.'),
            T('As crias iam em fila atrás dele, imitando o andar dele.', 'The children went in a line behind him, copying his walk.')]
          : [T('Partimos com o sol. Kronk levava o pequeno no ombro. Atrás dele vinha Ikk, mancando, apoiada no arco, e atrás dela os velhos e as crias.', 'We left with the sun. Kronk carried the little one on his shoulder. Behind him came Ikk, limping, leaning on her bow, and behind her the old ones and the children.')]),
        se(despediu, T('Na lua nova, Kaimana ia me procurar no meio do mar. Eu estava andando para o gelo.', 'At the new moon, Kaimana would look for me out at sea. I was walking toward the ice.')),
        se((st) => kai(st) >= 1 && !despediu(st), T('Kaimana não chegou a me contar o que tinha dado na moeda. Espada ou rosto, eu já não ia estar no mar.', 'Kaimana never got to tell me how the coin had landed. Sword or face, I would no longer be at sea.')),
      ],
      escolha: { id: 'caminho', pergunta: T('No caminho do norte:', 'On the road north:'), opcoes: [
        { id: 'apagar', tom: 'frieza', luz: ate(5), txt: T('Esvaziar a cabeça e apagar, como sempre.', 'Empty my mind and go dark, as always.'),
          resultado: [T('Segui com a cabeça limpa, vazia, e apaguei linha por linha. Não sei se ainda havia Tacets pelo caminho, depois de tantos destruídos no vale, mas é uma desconfiança que me convém manter.', 'I walked on with my mind clear, empty, and put out line after line. I do not know whether there were still Tacets along the way, after so many were destroyed in the valley, but it is a suspicion worth keeping.')] },
        { id: 'acesa', tom: 'ternura', luz: 30, txt: T('Manter a cabeça ativa, atento.', 'Keep my mind active, alert.'),
          resultado: [T('Deixei a cabeça trabalhar, e a luz veio com ela. As crias olhavam para os meus pulsos e depois umas para as outras. À noite, sentavam perto de mim. Diziam que era por causa do frio.', 'I let my mind work, and the light came with it. The children looked at my wrists and then at each other. At night they sat close to me. They said it was because of the cold.')] },
        { id: 'diario', se: temDiario, tom: 'curiosidade', luz: 6, txt: T('Escrever no diário.', 'Write in the diary.'),
          resultado: [T('Escrevi de pé, com a pouca luz que eu tinha:', 'I wrote it standing up, with what little light I had:'),
            T('“Vi a mesa. Eram quatro seres, feitos de uma energia poderosa, de vontade. Uma delas tem o rosto do meu povo. O Grakh que ajudei a nascer morreu num dia e almoçou no outro. Vamos para o norte. Pela primeira vez em um século, não vou sozinho. Talvez eu esteja feliz.”', '“I saw the table. There were four beings, made of a powerful energy, of will. One of them has the face of my people. The Grakh I helped to be born died one day and ate lunch the next. We are going north. For the first time in a century, I am not going alone. Perhaps I am happy.”')] },
      ] },
    },

    { id: 'f07', zona: 'amanhecer', fundo: { img: IMG('zumbido-longe'), kb: 'in', dim: .4, foco: '50% 45%', clima: 'poeira' },
      sons: [{ voz: 'f07-zumbido', p: 0 }, { voz: 'f07-cidade', p: 1 }, { sfx: 'zumbido-torres', p: 1, v: .5 }],
      texto: [
        T('No fundo dos ouvidos, o zumbido ia e vinha.', 'At the back of my ears, the hum came and went.'),
        T('Lá na frente, a duas semanas de caminho, havia uma cidade inteira que um dia foi o meu lar, e que fazia o mesmo som.', 'Up ahead, two weeks’ walk away, there was a whole city that was once my home, and it made the same sound.'),
      ],
      fim: true },
  ],

  // ---------------------------------------------------------------- o que este capítulo deixa para o Cap. X
  // v4.6 · cenas vivas (cenas9.js): os textos delas e a página em que as imagens começam a carregar
  cenas: { quando: { a02: 'vela', d01: 'apagar', e03: 'respira' }, pular: T('Pular', 'Skip'),
    vela: { dica: T('Desça o dedo e apague cada linha', 'Slide your finger down and put out each line'), dicaPc: T('Segure o mouse e desça, apagando cada linha (ou use a tecla ↓)', 'Hold the mouse and move down, putting out each line (or use the ↓ key)') },
    apagar: { frase: T('Eu já tinha esperado assim uma vez, uma noite inteira, enquanto as luzes da minha cidade se apagavam de dentro para fora.', 'I had waited like that once before, a whole night long, while the lights of my city went out from the inside.'),
      dica: T('Segure para ficar escondido', 'Hold to stay hidden'), dicaPc: T('Segure para ficar escondido (mouse ou Espaço)', 'Hold to stay hidden (mouse or Space)') },
    respira: { dica: T('Pouse o dedo no peito dele', 'Rest your finger on his chest'), dicaPc: T('Pouse a mão no peito dele (mouse ou Espaço)', 'Rest your hand on his chest (mouse or Space)') } },
  estadoFinal: (st) => ({
    luz: Math.round(st.luz), turvo: st.turvo, bebidos: st.bebidos || 0, tom: st.tom, escolhas: st.escolhas,
    barco: st.escolhas.barco || null, odre: st.escolhas.odre || null, motivo: st.escolhas.motivo || null,
    kronkSabe: st.f.contou_tudo ? 'tudo' : st.f.contou_parte ? 'fio' : st.f.nao_contou ? 'nada' : null,
    disseNome: !!st.f.disse_nome9, recadoHessa: !!(st.f.disse_nome9 && recado(st)),
    ikkViuLuz: !!st.f.ikk_luz, gupEstalo: !!st.f.gup_estalo /* lê: Cap. X, o Gup */, maoKronk: st.escolhas.maoKronk || null /* lê: Cap. X */, deuAgua: !!st.f.deu_agua, gelo: { kaimana: !!st.f.gelo_kaimana, oyelu: !!st.f.gelo_oyelu },
    navioViu: !!st.f.navio_viu, madrinhaRumor: true, kaimana: { pontos: kai(st), onda: veioOnda(st), despedida: despediu(st) }, conjuradorVisto: usouMagia(st), tentouDescer: !!st.f.tentou_descer,
    viu: { bronze: !!st.f.viu_bronze, conjuradora: !!st.f.viu_conjuradora, grande: !!st.f.viu_grande },
    cabeloBranco: true, zumbido: true, dorghMorto: true, ikkViva: true,
    jogos: st.jogos,
  }),

  pontos: (st) => {
    const cp = st.jogos.compasso || {}, cm = st.jogos.campo || {}, fi = st.jogos.fio || {};
    const pC = Math.max(0, Math.round((cp.certos || 0) * 1920 + (cp.vistos ? 0 : 2400) - (cp.vistos || 0) * 600 + Math.max(0, 70 - (cp.pico || 70)) * 20));
    const pM = Math.max(0, Math.round(Math.min(6, cm.lidas || 0) * 600 + (cm.certas || 0) * 1800 - (cm.erros || 0) * 500));
    const pF = Math.max(3000, Math.round(20000 - (fi.derrotas || 0) * 2500 - (fi.bronze || 0) * 300 + Math.min(2000, (fi.perfeitas || 0) * 60)));
    const partes = [['compasso', pC], ['campo', pM], ['fio', pF]];
    return { total: partes.reduce((a, [, v]) => a + v, 0), partes };
  },

  resumo: (st, lang) => {
    const t = (pt) => (lang === 'en' && window.LIVRO_EN[pt] != null ? window.LIVRO_EN[pt] : pt);
    const luz = Math.round(st.luz);
    const frase = luz >= 40 ? t(T('Aheryn foi para o norte com a cabeça acesa, e a luz com ela. Pela primeira vez em um século, não foi sozinho.', 'Aheryn went north with his mind lit, and the light with it. For the first time in a century, he did not go alone.'))
      : t(T('Aheryn foi para o norte de cabeça calada, por um século de costume. Pela primeira vez, não foi sozinho.', 'Aheryn went north with his mind quiet, out of a century of habit. For the first time, he did not go alone.'));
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
    if (st.f.disse_nome9 && recado(st)) notas.push(t(T('Hessa: o recado dela chegou a você, vinte e um anos depois, pela boca de quem ela criou.', 'Hessa: her message reached you, twenty-one years later, through the mouth of the one she raised.')));
    else if (st.f.disse_nome9) notas.push(t(T('Kronk sabe o seu nome. Hessa o disse uma vez, quando ele era pequeno.', 'Kronk knows your name. Hessa said it once, when he was small.')));
    notas.push(st.f.contou_tudo ? t(T('Kronk sabe da mesa, e de quem estava sentado nela.', 'Kronk knows about the table, and who sat at it.'))
      : st.f.contou_parte ? t(T('Kronk sabe que você o puxou por um fio que só você viu.', 'Kronk knows you pulled him back by a thread only you could see.'))
        : st.f.nao_contou ? t(T('Kronk não sabe o que você viu. Não disse que acredita.', 'Kronk does not know what you saw. He did not say he believes you.')) : t(T('Kronk ainda não perguntou o que você viu.', 'Kronk has not yet asked what you saw.')));
    if (despediu(st)) notas.push(t(T('Kaimana: a moeda deu espada. Ela volta na lua nova, e você não vai estar lá.', 'Kaimana: the coin came up sword. She will be back at the new moon, and you will not be there.')));
    else if (veioOnda(st)) notas.push(t(T('Kaimana: chamou as irmãs, ergueu o mar por você e foi embora sem ouvir um obrigado.', 'Kaimana: she called her sisters, raised the sea for you and left without hearing a thank you.')));
    else if (usouMagia(st)) notas.push(t(T('Redom sabe que há um conjurador no mar.', 'Redom knows there is a conjurer at sea.')));
    else notas.push({ vender: t(T('O barco: vendido a Oyelu pela metade do que valia.', 'The boat: sold to Oyelu for half its worth.')), afundar: t(T('O barco: no fundo da Baía da Maré.', 'The boat: at the bottom of Tide Bay.')), amarrar: t(T('O barco: amarrado no último cais, esperando por você.', 'The boat: tied to the last pier, waiting for you.')) }[st.escolhas.barco] || '');
    notas.push(t(T('O preço: o cabelo mais branco, e um zumbido que vai e vem.', 'The price: whiter hair, and a hum that comes and goes.')));
    const PERFIL = {
      ironia: T('Irônico até à mesa: viu as Vontades e ainda guardou uma piada para depois.', 'Wry even at the table: he saw the Wills and still kept a joke for later.'),
      ternura: T('Mais perto do que pretendia: desceu ao vale por um choro, e saiu dele com um bando de crias atrás.', 'Closer than he meant to be: he went down into the valley for a cry, and came out of it with a pack of children behind him.'),
      frieza: T('Contido: fez o que era preciso, pelo tempo que era preciso. No fim, foi ele que desceu.', 'Contained: he did what was needed, for as long as it was needed. In the end, he was the one who went down.'),
      curiosidade: T('Ainda perguntando: atravessou a existência para saber por quê, e voltou sabendo.', 'Still asking: he crossed existence to find out why, and came back knowing.'),
      'ironia+ternura': T('Irônico com quem podia aguentar, gentil com quem não podia. Riu com a Meré e se calou diante do pequeno.', 'Wry with those who could take it, gentle with those who could not. He laughed with the Meré and fell quiet before the little one.'),
      'ironia+frieza': T('Seco por fora e por dentro: uma piada quando servia, o silêncio quando servia mais. Ninguém soube o que ele sentia.', 'Dry inside and out: a joke when it served, silence when it served better. No one knew what he felt.'),
      'ironia+curiosidade': T('Rindo e perguntando ao mesmo tempo: tratou a existência como um enigma de taverna, e o enigma respondeu.', 'Laughing and asking at once: he treated existence like a tavern riddle, and the riddle answered.'),
      'ternura+frieza': T('Calado e perto: não disse a ninguém o que sentia, e mesmo assim não deixou ninguém para trás.', 'Quiet and close: he told no one what he felt, and even so he left no one behind.'),
      'ternura+curiosidade': T('Quis entender e quis cuidar, e no vale as duas coisas foram uma só.', 'He wanted to understand and he wanted to care, and in the valley the two became one.'),
      'frieza+curiosidade': T('Frio para ver com clareza: olhou para os mortos, para os Tacets e para a mesa com o mesmo olho, e só depois sentiu.', 'Cold so he could see clearly: he looked at the dead, at the Tacets and at the table with the same eye, and only afterwards did he feel.'),
      varios: T('Um de cada vez: foi o que cada encontro pedia, irônico com uns, terno com outros, frio ou curioso quando era preciso.', 'One at a time: he was what each encounter asked for, wry with some, tender with others, cold or curious when it was needed.'),
      aberto: T('Difícil de ler: deixou pouco à mostra, e o pouco que deixou não apontava para um lado só.', 'Hard to read: he showed little, and the little he showed did not point one way.'),
    };
    const MOTIVO = { afeto: T('Afeição por Hessa, pelos Grakh, pelo Kronk', 'Affection for Hessa, the Grakh and Kronk'), gup: T('O pequeno que chamava o nome', 'The little one calling the name'), pergunta: T('A pergunta', 'The question'), chega: T('Um século de fuga', 'A century of running') };
    const BARCO = { vender: T('Vendeu a Oyelu', 'Sold it to Oyelu'), afundar: T('Afundou', 'Sank it'), amarrar: T('Deixou amarrado', 'Left it tied up') };
    const KRONK = { tudo: T('Tentou explicar tudo', 'Tried to explain everything'), parte: T('Contou só do fio', 'Told him only about the thread'), nada: T('Não contou nada', 'Told him nothing') };
    const CRISTA = { descer: T('Desceu meia duna', 'Went halfway down'), ficar: T('Ficou e olhou', 'Stayed and watched') };
    const CAMINHO = { apagar: T('Esvaziou a cabeça e apagou', 'Emptied his mind and went dark'), acesa: T('Manteve a cabeça acesa', 'Kept his mind lit'), diario: T('Escreveu no diário', 'Wrote in the diary') };
    const linhas = [];
    const add = (id, mapa, q) => { if (st.escolhas[id] && mapa[st.escolhas[id]]) linhas.push({ id, opcao: st.escolhas[id], q: t(q), a: t(mapa[st.escolhas[id]]) }); };
    add('motivo', MOTIVO, T('O que mais pesou para atravessar', 'What weighed most in crossing over'));
    add('barco', BARCO, T('O barco de vinte e um anos', 'The boat of twenty-one years'));
    add('crista', CRISTA, T('Antes da batalha, na crista', 'Before the battle, on the crest'));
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
