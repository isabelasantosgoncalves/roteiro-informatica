# Roteiro de Informática

App que diz **o que estudar hoje** num roteiro de computação dividido em **ciclos** (em vez de semanas) e **tópicos** (em vez de dias). Cada tópico tem uma estimativa de dias, não um prazo: o roteiro avança quando o tópico é marcado como concluído.

## Como funciona

- **Hoje:** escolha *pouco tempo* (≈30 min, parte da aula + 3 questões) ou *mais tempo* (1h+, aula completa + prática, 5 questões).
  - Pouco tempo mostra o tópico paralelo ativo; mais tempo mostra o principal.
  - Sem paralelo ativo, aparece sempre o principal.
  - Paralelo que chegou ao limite sem ser concluído aparece também nos dias de mais tempo.
- **Registrar sessão:** tópico, data, tempo, status (em andamento / concluído) e nota X/3 ou X/5. Ao concluir, o app mostra o próximo tópico caso ainda tenha tempo.
- **Revisões** ficam no Revisa, não aqui. O app só exporta as sessões.
- **Progresso:** % por ciclo, dias estudados, dias estimados vs. reais por tópico.
- **Projeto integrador:** liberado quando todos os tópicos do ciclo estão concluídos. O ciclo fecha quando o projeto é marcado como feito.
- **Roteiro:** adicionar, editar, remover e reordenar ciclos e tópicos (por exemplo, adiantar o Ciclo 3, ou criar os tópicos do Ciclo 6).
- **Fundo:** cinco opções no menu lateral (azul-noite, grafite quente, roxo, verde-floresta, claro).
- **Exportar:** JSON e CSV (tópico, data, nota) e texto pronto para "Adicionar vários de uma vez" no Revisa.

## Arquivos

`index.html`, `styles.css`, `app.js` (lógica), `seed.js` (roteiro inicial), `sw.js` + `manifest.webmanifest` (app instalável), `icons/`.

O roteiro inicial só é carregado na primeira vez. Depois disso, roteiro e progresso ficam no navegador (localStorage). Use **backup** e **restaurar** para guardar uma cópia ou levar para outro computador.

Funciona abrindo o `index.html` direto. Para instalar como app (janela própria, atalho), precisa estar publicado em `https` (GitHub Pages). Ao mudar arquivos, troque `CACHE` no `sw.js` e os `?v=` do `index.html`.
