---
slug: tempo-logico-falhas-parciais
lang: pt
title: Tempo Lógico, Idempotência e Falhas Parciais no Mundo Real
summary: Webhooks fora de ordem, redes móveis intermitentes e APIs externas quebram a ilusão de relógio global — exigindo causalidade explícita e máquinas de estado idempotentes.
date: 2026-12-08
axis: software
kind: note
maturity: stable
mocs: [contracts]
tags: [consistency, contracts, verifiability]
projects: [postgres-rls]
note: Em sistemas integrados, entregas repetidas e latência variável são a regra; idempotência e transições explícitas de estado substituem suposições sobre ordem temporal.
linksTo: [esquema-como-contrato, fogo-moderno-interface-contrato, confianca-deterministica-probat]
---

> *"Um sistema distribuído é aquele em que a falha de um computador que você nem sabia que existia pode tornar seu próprio computador inutilizável."* — Leslie Lamport

Todo produto conectado a APIs externas, webhooks de pagamento ou mensageria, aplicativos móveis em campo ou filas assíncronas já é um sistema distribuído — mesmo quando o servidor roda em um único container. O erro clássico nasce de programar como se chamadas de rede obedecessem à mesma atomicidade e ordenação de uma função em memória.

No mundo real, pacotes duplicam, provedores reenviam o mesmo webhook três vezes em dez segundos, um cliente envia uma confirmação fora de ordem e o relógio de um dispositivo em campo diverge do servidor em minutos.

## A ilusão da ordem por *timestamp* físico

Ordenar eventos de negócio apenas por `created_at` gerado na ponta ou pelo instante de chegada na API falha em dois cenários triviais:

1. **Deriva de relógio (*clock skew*):** dois servidores ou um celular offline produzem timestamps incompatíveis com a sequência causal real (*A aconteceu antes de B*).
2. **Reentrega atrasada (*out-of-order retry*):** um evento de criação chega depois de um evento de cancelamento por causa de backoff exponencial em uma fila intermediária.

É por isso que a noção de **tempo lógico** (como os relógios lógicos de Lamport e números de versão monotônicos por agregado) é mais útil em produtos comuns do que parece: em vez de perguntar *"qual relógio marcou mais tarde?"*, o sistema pergunta *"qual estado atual autoriza essa transição?"*.

## Idempotência como contrato de borda

Em integrações externas — especialmente quando disparam mensagens, cobranças ou mutações irreversíveis — *"pelo menos uma vez"* (*at-least-once delivery*) é o padrão realista. Tentar garantir *"exatamente uma vez"* apenas na rede é frágil; a garantia precisa morar no [contrato do esquema do banco de dados](/ensaios/esquema-como-contrato).

```sql
-- Registro idempotente de evento externo + transição controlada
INSERT INTO operational.inbox_events (provider, external_event_id, payload)
VALUES ($1, $2, $3)
ON CONFLICT (provider, external_event_id) DO NOTHING
RETURNING id;
```

Combinar uma tabela de caixa de entrada com chave única por `(provider, external_event_id)` e uma transição condicional de estado (`UPDATE ... WHERE id = $1 AND state = 'PENDING'`) garante que o mesmo webhook reprocessado cinco vezes produza exatamente um único efeito de negócio.

## Falhas parciais e o dilema CAP no produto

O teorema CAP costuma ser estudado apenas em bancos distribuídos de grande escala, mas a mesma tensão aparece em qualquer fluxo de produto que envolve um banco local e uma API de terceiros. Se a rede particiona entre o seu servidor e o provedor externo:

| Estratégia na partição | Prioridade | Risco operacional | Quando adotar |
| :--- | :--- | :--- | :--- |
| **Consistência estrita (fail closed)** | Não divergir estado | Operação pausa até reconciliar | Pagamentos, baixas financeiras, aprovações críticas |
| **Disponibilidade com fila (outbox)** | Não perder pedido do usuário | Estado fica *eventualmente consistente* | Notificações, sincronização analítica, coleta em campo |
| **Estado ambíguo sem rastreio** | Nenhum | Efeito externo ocorre sem registro local | Nunca — gera cobrança ou disparo duplicado |

O erro fatal é a terceira linha: chamar a API externa fora de transação sem registrar intenção prévia (*transactional outbox*), deixando o sistema cego caso o processo caia entre a chamada HTTP e o `COMMIT` no banco.

## Conclusão

Confiabilidade em software de produto não vem de torcer por redes estáveis. Vem de assumir falhas parciais como comportamento normal: chaves de idempotência na borda, transições condicionais no banco e filas explícitas para aquilo que pode aguardar reconciliação.
