---
slug: orcamento-atencao-agentes
lang: pt
title: Largura de Banda Não É Atenção: Economia Cognitiva em LLMs
summary: Janelas de contexto longas medem capacidade de entrada, não alocação útil; arquiteturas agênticas previsíveis exigem orçamento explícito, condição de parada e recusa epistêmica.
date: 2026-11-25
axis: ai
kind: note
maturity: stable
mocs: [ethics]
tags: [cybernetics, human-agency, entropy]
projects: [magi]
note: Contexto é largura de banda; atenção é recurso escasso. Sem orçamento de escopo e critério finito de parada, agentes diluem sinal e multiplicam falhas silenciosas.
linksTo: [confianca-deterministica-probat, homem-como-computador-etica-ia, isomorfismo-algoritmo-cognicao]
---

Grande parte dos sistemas baseados em modelos de linguagem parte de uma premissa equivocada: que a confiabilidade melhora linearmente quando aumentamos a janela de contexto e colocamos mais instruções no prompt. Na prática, ocorre o inverso. Quanto mais contexto irrelevante entra na chamada, menor é a precisão efetiva onde o problema realmente mora.

Contexto mede largura de banda; **atenção mede alocação**. Um modelo que recebe cinquenta páginas de documentos misturados a regras contraditórias não se torna mais informado — fica mais lento, mais caro e mais propenso a alucinar conexões entre ruído e sinal.

## O custo oculto da diluição de sinal

Em engenharia de software com IA em produção, o desperdício de atenção produz quatro efeitos concretos:

1. **Deriva de objetivo:** no meio de instruções longas, restrições críticas (como nunca expor PII ou não mutar estado sem validação) perdem peso relativo para exemplos recentes no histórico.
2. **Alucinação por pressão de completude:** sem uma instrução formal de abstenção, o modelo prefere preencher lacunas com texto plausível a declarar que falta evidência.
3. **Exposição desnecessária de dados:** injetar registros inteiros "por precaução" aumenta o raio de exposição de dados pessoais a provedores externos.
4. **Latência e custo imprevisíveis:** cada iteração sem condição clara de término multiplica chamadas redundantes.

## Finitude, pré-condições e condição de parada

Na teoria clássica de algoritmos, um procedimento bem definido exige entrada tipada, pré-condições explícitas, invariantes preservados e **condição finita de parada**. Sistemas agênticos confiáveis obedecem à mesma disciplina: em vez de um loop aberto com prompt enciclopédico, cada etapa recebe um orçamento estrito.

| Arquitetura | Loop Monolítico Aberto | Pipeline de Contenção Orçado |
| :--- | :--- | :--- |
| **Entrada** | Histórico completo acumulado | Apenas contexto mínimo recuperado sob demanda |
| **Papéis** | Planejar, executar e auditar na mesma chamada | Separação entre síntese, execução e verificação |
| **Critério de saída** | Opinião textual do próprio modelo | Predicado objetivo (schema válido, teste ou hash) |
| **Quando falta dado** | Improvisa resposta plausível | Abstenção explícita (`unknowns`) e escalonamento |

## Busca sob demanda em vez de pré-compressão

Resumos acumulativos são compressão com perda. Quando um sistema resume um histórico técnico em prosa vaga antes de passá-lo para a próxima etapa, os detalhes decisivos — o identificador exato do registro, o código de erro, a restrição violada — costumam ser exatamente o que se perde na compressão.

Em fluxos multi-etapa, é mais barato e mais confiável passar **ponteiros verificáveis** (chaves, trechos filtrados, resultados estruturados) e buscar o detalhe exato apenas quando o passo atual precisar dele.

## Onde entra o julgamento humano

Orçar atenção também protege quem supervisiona o sistema. Um revisor humano não consegue auditar um rastro de vinte páginas gerado por um agente sem foco; consegue, porém, validar um artefato curto com evidências anexadas, premissas declaradas e lacunas visíveis.

Reduzir a autonomia desnecessária da máquina não é subutilizar a tecnologia — é manter o sistema dentro da faixa em que tanto o código quanto o operador humano ainda conseguem provar o que aconteceu.
