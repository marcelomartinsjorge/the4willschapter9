# As Quatro Vontades · Capítulo IX · Aheryn, o Outro Lado · livro interativo

- `index.html` · o livro
- `capitulo9.js` · o roteiro: páginas, escolhas, diálogos, textos em par T('português', 'english'); o inglês é o original
- `jogos9.js` · os minijogos (o compasso, ler o campo, o fio)
- `livro.js` · o motor do Cap. V (Luz, odre, escolhas, diálogo, som, pontuação, tela final) com três acréscimos: abertura que acende, classe de página (eclipse, mesa) e intertítulo em duas linhas
- `livro.css` + `content/cap09/tema.css` + `cap9.css` · o visual
- `content/cap09/chapter-config.js` · o codex
- `CAP9_TEXTO_JOGOS_E_MIDIAS.md` · decisões, texto completo (PT + EN) e todos os prompts de mídia

Endereço previsto: https://marcelomartinsjorge.github.io/the4willschapter9/


## v3.9 (22/12/2026)
- Textos C1 a C14 e N1 a N8, os três jogos novos (`jogos9.js`), painel à direita em `a01`, `e01`, `f03`, tela final curta.
- Beco sem saída do cais (`b01`) consertado; pausa completa com o app fora da tela; vídeo do fundo parado durante os jogos; celular em pé e deitado.
- `?teste=1` abre uma gaveta que leva direto a cada jogo (`teste9.js`, `teste9.css`), com salvamento à parte e sem estatística.

## v4.0 (23/12/2026)
- Kaimana refeita (`a02` a `a02d`), onda das Merés (`a03w`), saída com magia (`a03m`) e despedida (`a03c`, `a03d`). Os pontos dela são calculados das escolhas (`kai` em `capitulo9.js`).
- Oyelu e o dobro (`b02`), o sinal da Madrinha (`a02c` e `e04d`).
- `livro.js`: salvamentos de antes são ajustados às páginas novas (`migra`); linha entre aspas dentro de uma resposta é fala do Aheryn; som na abertura da rodada (`sfx`).
- v4.1 (mesmo dia; a v4.0 não foi publicada): falas da Kaimana revistas pelo Marcelo, toda conversa com fim claro, som da onda definitivo.

## v4.2 (23/12/2026)
- `a00`: uma imagem por ano (`ano-01` a `ano-21`; lista `ANOS9` em `capitulo9.js`).
- `e04a` a `e04d`: uma pergunta por figura da mesa (`mesaA` a `mesaD`), sem pontos.
- `fundo.dx`: no computador, empurra a figura para fora do painel.
- v4.3 (mesmo dia): duas correções na mesa (`e04c`, o riso; `e04d`, o fecho).
- v4.4 (mesmo dia): textos da mesa revistos pelo Marcelo (`e04a` a `e05`); `golpes` só sobe para quem jogou o Cap. V; `mesaC` com duas opções.
- v4.5 (24/12): capa centralizada no Aheryn em todas as telas, instrução padrão das capas, inglês também nos rótulos e na descrição; deslizar vale na tela toda e aciona o Continuar; Enter e Espaço acionam o botão escolhido com Tab. Nenhum texto da história mudou.

## v4.6 (24/12/2026)
- Cenas vivas em `cenas9.js` + `cenas9.css` (peça separada): `vela` (a03, deitar), `apagar` (d03) e `respira` (antes da e06). Textos delas em `LIVRO.cenas`.
- Textos aprovados: fins de conversa, contradições e vícios.
- v4.7 (mesmo dia): imagens novas da cidade (`cena-cidade-acesa`, `-meio`, `-apagada`) na cena do Apagar.
- v4.8 (mesmo dia): o verbete Apagar das Luzes mostra a mesma cidade da cena viva (`codex-apagar-luzes.jpg`).

## v4.9 (25/12/2026)
- Doze textos (fecho de renúncia e repetições). Nenhuma fala dublada mudou.
- `campo` refeito em `jogos9.js`: ligar os mortos (erro gasta o sol) e seguir as pegadas no escuro. Imagem `campo-em-pe.jpg`; `fundo.imgPe` é a imagem própria do celular em pé (`livro.js`).
- `compasso`: errar o lado volta uma duna; depois de três erros seguidos, não recua mais.
- `corneta-redom` em `d01` (rota B). Oito mídias sem uso saíram.
