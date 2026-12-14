---
slug: fogo-moderno-interface-contrato
lang: pt
title: A Interface como Contrato Cibernético
summary: Interface não é acabamento visual; é o ponto de acoplamento onde consistência semântica entre API e UI, estados completos e incerteza probabilística tornam o sistema legível e reversível.
date: 2026-11-18
axis: software
kind: essay
maturity: stable
mocs: [contracts]
tags: [interfaces, cybernetics, contracts]
projects: [mycelium]
note: Todo output exibido ao operador altera a próxima decisão. Desenhar interfaces é tornar estados, incertezas, custos e saídas explícitos.
linksTo: [esquema-como-contrato, tempo-logico-falhas-parciais, homem-como-computador-etica-ia]
---

Software reorganiza o trabalho ao seu redor. Um ERP não apenas armazena tabelas; ele define o que conta como cliente, dívida ou prazo. Um pipeline analítico não apenas move linhas; ele decide quais fatos chegam a tempo de virar decisão. É por isso que a interface não é a pele decorativa do sistema: ela é o **contrato** onde o poder técnico se torna legível, negociável e reversível.

## O laço cibernético entre tela e estado

Toda interface faz promessas. Um botão promete uma transição de estado. Um campo promete que o valor será validado e persistido. Uma mensagem de erro promete que o sistema sabe localizar a causa da falha. Quando essas promessas são vagas, o usuário não sofre apenas "usabilidade ruim" — ele opera um sistema em que não pode confiar.

A leitura cibernética é direta: todo output é também o próximo input. O que a tela exibe altera o que o operador decide; o que o operador executa altera o estado do banco; o novo estado altera a próxima tela. Se o laço for opaco, o operador passa a agir por superstição e contornos informais (planilhas paralelas, anotações em papel). Se o laço for legível, o operador compreende o modelo real do sistema.

## Consistência semântica entre banco, API e UI

Boa parte da confusão cognitiva em produtos nasce quando cada camada fala um dialeto diferente. O banco chama um registro de `canceled`, a API expõe `status: "archived"`, e a tela exibe *"Inativo"*.

Quando os nomes e os estados da interface não espelham o modelo de domínio real, o operador constrói um mapa mental falso — e toma decisões erradas sobre exclusão, faturamento ou reprocessamento. *Affordance*, *feedback* e *constraints* (limitações visíveis antes do erro) começam na consistência semântica entre o esquema de dados e a tela.

## As cláusulas contratuais de uma interface honesta

| Cláusula | Quebra comum em produto | Mecanismo real de defesa |
| :--- | :--- | :--- |
| **Nomes** | Rótulo de tela diverge do domínio no banco/API | Vocabulário único compartilhado entre schema, API e UI |
| **Estados** | Sistema tem 5 estados; tela mostra só 2 | Expor máquina de estados completa e transições permitidas |
| **Falha** | Mensagem genérica *"Algo deu errado"* | Código rastreável, causa acionável e distinção retry vs erro fatal |
| **Incerteza** | Sugestão de LLM exibida como dado determinístico | Separação visual entre fato relacional (`SELECT`) e inferência |
| **Reversibilidade** | Ação destrutiva sem aviso de irreversibilidade | Pré-visualização de impacto e confirmação proporcional ao risco |
| **Latência** | Interface congela sem distinguir carga de travamento | Estados explícitos de fila, progresso e timeout recuperável |
| **Saída** | Plataforma retém dados sem exportação limpa | Exportação determinística e encerramento sem prisão artificial |

## Interfaces probabilísticas exigem contenção

Com a entrada de modelos generativos dentro de produtos, uma nova quebra contratual se tornou comum: exibir uma resposta inferida estatisticamente com a mesma autoridade tipográfica de um saldo contábil calculado pelo banco.

Quando a interface esconde a fronteira entre **dado verificado** e **hipótese gerada por modelo**, ela induz erro humano silencioso. Desenhar interfaces para produtos com IA significa expor fontes, destacar o que não foi verificado e manter caminhos curtos de reversão quando uma sugestão estiver errada.

## Conclusão

Design de produto não é o oposto da engenharia. É a parte da engenharia que decide como o sistema será compreendido e contestado por quem não escreveu o código. Um sistema que promete menos na tela e cumpre integralmente no estado é mais seguro do que qualquer demo impressionante.
