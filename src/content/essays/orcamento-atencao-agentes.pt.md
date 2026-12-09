---
slug: orcamento-atencao-agentes
lang: pt
title: Orçamento de Atenção e Execução Atemporal em Agentes
summary: Agentes não falham por falta de inteligência; falham por falta de orçamento de atenção e por cronogramas inventados para trabalho que é abundante.
date: 2026-11-25
axis: ai
projects: [magi]
note: Janela de contexto mede largura de banda; atenção mede alocação. Prompts longos diluem sinal e induzem execução parcial.
tags: [agentes, contexto, magi, execução]
linksTo: [fogo-moderno-interface-contrato, confianca-deterministica-probat]
---

A maior parte dos manuais de agentes parte de uma premissa errada: que o problema é fazer o modelo "entender melhor". Na prática, o problema costuma ser mais barato e mais difícil: o agente não sabe onde gastar atenção, e o humano que o projetou inventou um cronograma para um trabalho que não tem custo de calendário.

## Atenção é o recurso escasso

Um modelo com janela de contexto grande não é um modelo com atenção infinita. Contexto é largura de banda; atenção é alocação. Um agente que lê dez arquivos irrelevantes antes de tocar no arquivo certo não é mais informado — é mais lento, mais caro e mais propenso a confundir sinal com ruído.

Por isso, o primeiro artefato de um agente sério não é um prompt gigante. É um **orçamento**: o que ele deve ler primeiro, o que pode ignorar, quando deve parar de pesquisar e começar a agir, e qual evidência basta para declarar uma tarefa concluída.

Na suíte `magi`, esse orçamento é material: cada `SKILL.md` fica abaixo de 40 linhas, e o CI rejeita o contrário. Não é estética de minimalismo. É uma aposta de engenharia: instruções longas diluem atenção, e atenção diluída produz agentes que narram em vez de executar.

## A falha clássica: narrar o trabalho

Agentes treinados em texto aprendem a produzir texto sobre o trabalho. É uma forma sofisticada de procrastinação. O sintoma é reconhecível:

- o agente descreve o que "pretende" fazer em vez de abrir o arquivo;
- propõe uma arquitetura antes de ler o código existente;
- resume um handoff em vez de citar o cursor bruto;
- inventa uma sequência de sprints para uma refatoração que poderia ser feita inteira agora.

O antídoto não é "ser mais direto". É trocar a ordem: **realidade primária antes de síntese**. Ler o arquivo, rodar o teste, inspecionar o runtime, reproduzir o erro. Só depois nomear o problema.

## Execução atemporal

Agentes humanos trabalham sob restrição de calendário. Agentes de software não. Um refactor que levaria duas semanas de digitação pode ser executado em uma sessão, desde que a verificação seja real. Inventar "Fase 2 na próxima sprint" para trabalho que a máquina pode terminar agora é uma forma de anemia, não de prudência.

Isso não significa ignorar custos. Existem custos reais: tokens, dinheiro, dependências externas, decisões irreversíveis, julgamento humano. O que não existe é o custo de "esperar até segunda-feira" para escrever código que ninguém precisa revisar antes de existir.

A execução atemporal tem uma disciplina própria: **terminar a costura inteira**. Não deixar um patch parcial com um `TODO` que só faz sentido na cabeça de quem escreveu. Não trocar qualidade técnica por uma entrega menor só para caber num ritmo inventado.

## O ciclo como contrato

A suíte `magi` organiza o trabalho em cinco papéis, não em cinco fases:

1. **Síntese:** abrir o campo, elevar o pedido, ancorar no material.
2. **Construção:** costuras públicas primeiro, testes que doem quando o código é deletado.
3. **Prova:** runtime antes de edição, repro vermelho curto, gate fresco depois.
4. **Auditoria:** diff frio, cenários de falha concretos, complexidade deletável.
5. **Memória:** documentação mínima e handoff sem resumo.

O ciclo não é linear porque a realidade não é linear. Você audita, descobre uma falha, volta para a prova, ajusta a construção. O que importa é que cada papel tenha um critério de saída verificável. Sem isso, "feito" vira opinião.

## Busca em vez de pré-compressão

Outra economia de atenção: não resuma o que pode ser buscado. Um handoff que diz "ajustei o módulo de autenticação" é quase inútil. Um handoff que diz "o cursor está em `src/auth/session.ts:142`, o gate é `bun run check`, e o teste que falha é `session expires after refresh`" é operável.

Resumos são compressão com perda. Em trabalho técnico, a perda costuma ser exatamente o detalhe que resolve o problema. Por isso, docs de agente devem guardar o que não é inferível — caminhos, comandos, restrições, decisões — e deixar o resto para a busca.

## O humano no meio do orçamento

Nada disso elimina o humano. Pelo contrário: quanto mais execução a máquina absorve, mais o humano se concentra no que é caro — gosto, dinheiro, irreversibilidade. A aprovação humana não deve ser um carimbo no fim; deve ser uma fronteira explícita, com evidência anexada.

É aí que o orçamento de atenção encontra a confiança determinística. Não basta o agente "achar" que terminou. É preciso que o sistema consiga provar o que foi feito, com que evidência, sob qual política, e quem autorizou.

## Conclusão

Um agente bom não é o que fala mais bonito. É o que gasta atenção onde o problema está, executa até o fim o que é executável, e sabe exatamente quando precisa parar e pedir julgamento.

O resto é texto sobre texto.
