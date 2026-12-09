---
slug: confianca-deterministica-probat
lang: pt
title: Confiança Determinística e Anti-TOCTOU para Agentes em Produção
summary: Em sistemas regulados, confiança não é uma propriedade do modelo; é um artefato verificável na borda do commit.
date: 2026-12-02
axis: ai
projects: [probat, postgres-rls]
note: Em sistemas regulados, aprovação humana precisa amarrar conteúdo, argumentos e evidências via hash canônico (anti-TOCTOU).
tags: [probat, confiança, toctou, auditoria, governança]
linksTo: [esquema-como-contrato, fogo-moderno-interface-contrato, orcamento-atencao-agentes]
---

Toda discussão sobre agentes em produção começa com uma pergunta errada: "o modelo é confiável?". A pergunta certa é outra: **o que acontece quando ele não é?** Em sistemas regulados — jurídico, financeiro, saúde, dados pessoais — a resposta precisa ser determinística. Não pode depender de o modelo estar num bom dia.

## Deliberação não é commit

Um agente é útil porque delibera: propõe, compara alternativas, levanta hipóteses, escreve um rascunho. Nada disso deveria ter efeito externo imediato. O erro arquitetural mais comum é colapsar deliberação e execução na mesma chamada: o modelo "decide" e a ferramenta executa.

A separação correta tem uma fronteira explícita — o **commit boundary**. Antes dela, o agente pode ser criativo. Depois dela, o sistema precisa ser determinístico: verificar evidência, aplicar política, exigir aprovação humana, registrar o resultado.

É a diferença entre um estagiário que prepara uma petição e um sócio que assina. O estagiário pode errar à vontade; a assinatura não.

## TOCTOU: o ataque que não parece ataque

TOCTOU significa *time-of-check to time-of-use*: o estado verificado não é o estado usado. Em agentes, a versão mais comum é a aprovação obsoleta.

1. O agente propõe commitar um artefato.
2. Um humano revisa e aprova.
3. Entre a revisão e o commit, uma evidência citada é revogada — ou o artefato muda.
4. O commit usa a aprovação antiga.

Nada disso exige um invasor. Basta concorrência normal: outro agente atualiza a base, um webhook revoga um documento, um job corrige o anexo. A aprovação era válida quando foi dada; deixou de ser válida quando o mundo mudou.

A defesa é amarrar a aprovação ao conteúdo exato. No Probat, isso se chama `ChallengeHash`:

```text
ChallengeHash = SHA-256(
  JCS(
    artifact_sha256
    + artifact_version
    + canonical_args
    + sorted(evidence_hashes)
    + sorted(claim_ids)
    + sorted(authority_digests)
    + sorted(unknowns)
    + policy_digest
  )
)
```

O humano aprova o hash, não a ideia. Se qualquer insumo mudar, o hash muda e o commit falha com `ErrStaleApproval`. Não há "quase igual".

## Separação de deveres

Há uma segunda classe de falha que hash nenhum resolve: o agente aprovar a si mesmo. Um sistema que permite autoaprovação transforma o gate em teatro. O Probat trata isso como invariante: o proponente e seus delegados não podem aprovar a própria proposta (`ErrSelfApproval`). A política não é uma convenção de UI; é uma checagem no substrato.

O mesmo vale para tenancy. Em PostgreSQL, `FORCE ROW LEVEL SECURITY` garante que nem o código que esqueceu o `WHERE tenant_id` atravessa a fronteira. A regra precisa sobreviver ao erro humano, senão não é regra.

## O bundle como prova

Aprovar e commitar ainda deixa uma pergunta: como provar depois? Um log de aplicação não é prova; ele é narrativa. A prova precisa ser um artefato autocontido, verificável offline.

O `AuditBundle` do Probat encadeia entradas por hash, assina o digest com Ed25519 e usa JCS (RFC 8785) para canonicalizar o JSON. A verificação não precisa do banco, do servidor ou da rede — só da chave pública. Se não houver chave explícita, a verificação falha fechada (`ErrUnsigned`), em vez de "confiar no ambiente".

```bash
probat verify bundle.json --pub <hex-public-key>
```

Esse detalhe importa para auditoria e compliance. Uma trilha que só pode ser verificada pelo fornecedor não é trilha; é marketing.

## Privacidade sem quebrar a cadeia

Sistemas regulados também precisam esquecer. LGPD e GDPR exigem apagar dados pessoais; ledgers imutáveis, por definição, não podem ser reescritos. A solução não é relaxar a imutabilidade. É separar conteúdo de chave.

O Probat mascara PII antes da saída para o modelo e sela os dados por `(tenant_id, subject_id)`. Apagar a chave do titular — *crypto-shredding* — torna o conteúdo irrecuperável sem quebrar o encadeamento de hashes. O ledger continua íntegro; o dado pessoal deixa de existir.

É um contrato estranho e correto: a prova de que algo aconteceu sobrevive; o conteúdo sensível não.

## O padrão operacional

Juntando as peças, o fluxo de um agente regulado fica assim:

1. **Propor** — o agente produz uma proposta com evidência, claims, alternativas, premissas e incógnitas.
2. **Verificar** — políticas determinísticas checam escopo, autoridade, grounding e separação de deveres.
3. **Aprovar** — um humano confirma o `ChallengeHash` exato.
4. **Executar** — a ação só ocorre se o hash atual ainda for o hash aprovado.
5. **Registrar** — o resultado vira uma entrada assinada no ledger.
6. **Provar** — o bundle é exportado e verificado offline.

Nenhuma etapa depende de o modelo "se comportar". O modelo pode ser genial ou medíocre; o sistema continua auditável.

## Conclusão

Confiança determinística não é desconfiança do modelo. É respeito pelo fato de que sistemas poderosos precisam de fronteiras que não negociam com fluência.

O agente pode deliberar em linguagem natural. O commit precisa falar hash, política e assinatura.
