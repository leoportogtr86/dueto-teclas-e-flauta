# Dueto · Teclas e Flauta

**Site no GitHub Pages:** [Abrir Dueto](https://leoportogtr86.github.io/dueto-teclas-e-flauta/)

Aplicativo estático, sem dependências de execução. Hospedagem: dist/.

## Funcionalidades
Teclado de 37 teclas inspirado no SMK37 Pro vermelho; flauta soprano barroca creme com digitação interativa; áudio sintetizado local (dois timbres); adaptação explícita de oitava; 27 digitações cromáticas C5–D7; quatro melodias guiadas; sequências próprias salvas localmente; desafios por nome, ouvido e dedos; MIDI opcional via Web MIDI.

## Convenções musicais
C4 = MIDI 60; C5 = MIDI 72. Os sons da flauta são alturas reais. A numeração de oitavas no teclado físico depende da configuração. Padrões em data.js: polegar 0 e furos 1–7; 1 fechado, 0 aberto, h um orifício de um par fechado, v fresta no polegar. Digitações principais transcritas da tabela oficial Yamaha, consultada em 14/10/2026:
https://www.yamaha.com/en/musical_instrument_guide/common/images/recorder/fingering_baroque.pdf

A adaptação de oitava individual preserva classe de nota, podendo alterar o contorno melódico. Não há reconhecimento de áudio da flauta real. O treino Minha vez e os desafios usam clique/teclado/MIDI e aceitam a classe de nota em qualquer oitava.

## Design
Conceito: fundo #faf9f6, texto #161d35, coral #d84343, verde #247f79, sans arredondada, instrumentos interativos lado a lado, controles suaves. Os instrumentos são SVG/CSS nativos para permitir teclas, furos e estados interativos precisos. Desvios intencionais do conceito gerado: remoção do logotipo AKAI incorreto, sem busca sem função, polegar verde em Sol, sete posições frontais completas, fresta no polegar em vez de meia abertura. Controles extras necessários para sequência, oitava, notas cromáticas e MIDI. Mobile reorganiza a flauta acima do teclado, mantendo teclado horizontal rolável.

## Verificação
`npm run check` valida sintaxe. QA de navegador indisponível: ambiente Sites managed-linux sem habilidade control-browser; a orientação específica de Sites proíbe iniciar servidor ou usar outra rota de navegador neste caso. Nenhuma afirmação de teste visual em navegador.

Verificação adicional concluída: 27 padrões únicos de 8 posições; Fá barroco, acidentes por furos duplos e fresta; mapeamento de todos os valores MIDI 0–127 para a extensão; frequências de referência; notas e durações das quatro melodias; 22 teclas brancas + 15 pretas. Teste DOM com LinkeDOM passou por seleção, gravação, desfazer/limpar, edição de furos, prática, desafios, tocar/pausar e ampliar flauta. Web Audio simulado nesse teste; não substitui teste auditivo em dispositivo.

## Como rodar localmente

```bash
python3 -m http.server 8000 --directory dist
```

Abra http://localhost:8000 no navegador.


[Visitar o site publicado](https://dueto-teclas-e-flauta.leoporto.chatgpt.site)

## Sobre esta cópia

Exportação do código da versão 2 do site. Este repositório não altera nem republica o site hospedado e não inclui credenciais nem dados de produção.
