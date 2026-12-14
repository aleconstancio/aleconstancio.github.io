---
slug: confianca-deterministica-probat
lang: pt
title: Fronteiras Determinísticas para Sistemas Probabilísticos
summary: Em fluxos regulados e autônomos, confiança não é propriedade do modelo; exige separação entre deliberação e commit, defesa anti-TOCTOU e privacidade verificável.
date: 2026-12-02
axis: ai
kind: note
maturity: stable
mocs: [ethics]
tags: [verifiability, human-agency, privacy]
projects: [probat]
note: Aprovação humana em sistemas com IA precisa amarrar conteúdo exato, argumentos e evidências via hash canônico (anti-TOCTOU) e permitir esquecimento sem quebrar auditoria.
linksTo: [homem-como-computador-etica-ia, orcamento-atencao-agentes, tempo-logico-falhas-parciais]
---

Boa parte da discussão sobre agentes em produção começa com uma pergunta errada: *"o modelo é confiável?"* Em sistemas que tocam dinheiro, saúde, contratos ou dados pessoais, a pergunta correta é outra: **o que acontece estruturalmente quando o modelo falha?**

A resposta não pode depender de temperatura baixa nem de instruções educadas no prompt. Quando um sistema probabilístico interage com o mundo externo, a confiança precisa morar na fronteira determinística que cerca o modelo.

## Deliberação não é commit

Um modelo de linguagem é útil porque delibera: resume contexto, compara alternativas, formula rascunhos, levanta hipóteses. Nada disso deveria produzir efeito colateral imediato. O erro arquitetural mais frequente é colapsar deliberação e execução na mesma chamada — o modelo "decide" e a ferramenta dispara uma mutação em banco ou API externa.

A arquitetura segura separa dois regimes por uma fronteira explícita — o **commit boundary**:

1. **Antes da fronteira (regime probabilístico):** exploração, síntese, coleta de evidências e declaração explícita de incógnitas (`unknowns`).
2. **Na fronteira (regime determinístico):** validação de política, checagem de autoridade, aprovação humana vinculante e execução idempotente.

## TOCTOU: a deriva silenciosa entre revisão e execução

Mesmo sistemas que incluem aprovação humana (*human-in-the-loop*) costumam carregar uma vulnerabilidade clássica de concorrência: **TOCTOU** (*time-of-check to time-of-use*). O estado aprovado pelo revisor não é mais o estado executado pelo sistema.

O cenário não exige um atacante sofisticado; basta concorrência normal:

1. Um agente prepara uma proposta de ação citando duas evidências.
2. O operador humano revisa e aprova.
3. Entre a revisão e a execução, outro processo altera o payload ou revoga uma das evidências.
4. O sistema executa o commit reutilizando a aprovação antiga.

A defesa protocolar consiste em amarrar a aprovação humana não a um ID abstrato, mas a um **digest canônico de todo o contexto relevante** (por exemplo, via canonicalização JSON RFC 8785 + SHA-256):

```text
ChallengeHash = SHA-256(
  JCS({
    artifact_sha256,
    canonical_args,
    evidence_hashes: sorted([...]),
    claim_ids: sorted([...]),
    unknowns: sorted([...]),
    policy_digest
  })
)
```

Se qualquer byte do artefato, dos argumentos, das evidências ou da política mudar entre a revisão e o commit, o hash recalculado diverge e a execução **falha fechada** (`ErrStaleApproval`). Não existe "quase igual".

## Separação de deveres e prova offline

Há uma segunda classe de falha que nenhum hash resolve sozinho: a autoaprovação. Se o mesmo agente ou identidade que propõe a ação consegue assinar a liberação, o gate vira teatro de conformidade. A separação de deveres (`proponente ≠ aprovador`) precisa ser invariante do substrato, não apenas um botão escondido na UI.

Além disso, um log comum gravado em tabela mutável é apenas narrativa interna. Para ter valor de auditoria externa, o registro precisa formar um pacote autocontido: entradas encadeadas por hash, canonicalizadas e assinadas com criptografia assimétrica (como Ed25519), permitindo verificação **offline** apenas com a chave pública exportada.

## O paradoxo entre imutabilidade e LGPD

Sistemas regulados enfrentam uma tensão real: trilhas de auditoria exigem imutabilidade (não se reescreve o passado), enquanto legislações de privacidade como LGPD e GDPR exigem apagar dados pessoais sob demanda (*direito ao esquecimento*).

Relaxar a imutabilidade destrói a integridade da auditoria; recusar a exclusão viola a privacidade. A solução criptográfica clássica é separar **integridade da cadeia** de **acesso ao conteúdo** por meio de *crypto-shredding*:

| Camada | O que permanece | Efeito após exclusão da chave |
| :--- | :--- | :--- |
| **Envelope público / ledger** | Metadados estruturais, hashes encadeados, assinaturas | A cadeia continua verificável matematicamente |
| **Payload sensível (PII)** | Cifrado por chave isolada de `(tenant_id, subject_id)` | O dado pessoal torna-se criptograficamente irrecuperável |

A prova de que uma decisão seguiu política válida sobrevive; a exposição do titular deixa de existir.

## Conclusão

Confiança determinística não é desconfiança gratuita da inteligência artificial. É o reconhecimento de que modelos probabilísticos são ótimos motores de proposta e péssimos guardiões de invariantes. O modelo pode deliberar em linguagem natural; a borda do commit precisa falar contrato, hash e assinatura.
