---
slug: confianca-deterministica-probat
lang: en
title: Deterministic Trust and Anti-TOCTOU for Production Agents
summary: In regulated systems, trust is not a property of the model. It is a verifiable artifact at the commit boundary.
date: 2026-12-02
axis: ai
projects: [probat, postgres-rls]
note: In regulated systems, human sign-off must bind exact artifact content, arguments, and evidence through canonical hashing (anti-TOCTOU).
tags: [probat, trust, toctou, audit, governance]
linksTo: [esquema-como-contrato, fogo-moderno-interface-contrato, orcamento-atencao-agentes]
---

Every discussion about agents in production starts with the wrong question: "is the model trustworthy?" The right question is different: **what happens when it is not?** In regulated systems — legal, financial, healthcare, personal data — the answer must be deterministic. It cannot depend on the model having a good day.

## Deliberation is not commit

An agent is useful because it deliberates: it proposes, compares alternatives, raises hypotheses, writes a draft. None of that should have immediate external effect. The most common architectural mistake is to collapse deliberation and execution into the same call: the model "decides" and the tool executes.

The correct separation has an explicit boundary — the **commit boundary**. Before it, the agent can be creative. After it, the system must be deterministic: verify evidence, apply policy, require human approval, record the outcome.

It is the difference between an intern preparing a filing and a partner signing it. The intern can make mistakes freely; the signature cannot.

## TOCTOU: the attack that does not look like an attack

TOCTOU means *time-of-check to time-of-use*: the state that was verified is not the state being used. In agents, the most common version is the stale approval.

1. The agent proposes to commit an artifact.
2. A human reviews and approves.
3. Between review and commit, a cited piece of evidence is revoked — or the artifact changes.
4. The commit uses the old approval.

None of this requires an attacker. Ordinary concurrency is enough: another agent updates the database, a webhook revokes a document, a job fixes the attachment. The approval was valid when given; it stopped being valid when the world changed.

The defence is to bind the approval to the exact content. In Probat that is the `ChallengeHash`:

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

The human approves the hash, not the idea. If any input changes, the hash changes and the commit fails with `ErrStaleApproval`. There is no "almost the same".

## Separation of duties

There is a second class of failure that no hash can solve: the agent approving itself. A system that allows self-approval turns the gate into theatre. Probat treats this as an invariant: the proposer and their delegates cannot approve their own proposal (`ErrSelfApproval`). The policy is not a UI convention; it is a check in the substrate.

The same applies to tenancy. In PostgreSQL, `FORCE ROW LEVEL SECURITY` guarantees that even code that forgot the `WHERE tenant_id` cannot cross the boundary. The rule must survive human error, otherwise it is not a rule.

## The bundle as proof

Approving and committing still leaves a question: how do you prove it later? An application log is not proof; it is narrative. Proof must be a self-contained artifact, verifiable offline.

Probat's `AuditBundle` hash-chains entries, signs the digest with Ed25519 and uses JCS (RFC 8785) to canonicalize JSON. Verification needs no database, server or network — only the public key. If no explicit key is provided, verification fails closed (`ErrUnsigned`) instead of "trusting the environment".

```bash
probat verify bundle.json --pub <hex-public-key>
```

That detail matters for audit and compliance. A trail that can only be verified by the vendor is not a trail; it is marketing.

## Privacy without breaking the chain

Regulated systems also need to forget. LGPD and GDPR require deleting personal data; immutable ledgers, by definition, cannot be rewritten. The solution is not to relax immutability. It is to separate content from key.

Probat masks PII before model egress and seals data per `(tenant_id, subject_id)`. Deleting the subject key — *crypto-shredding* — makes the content unrecoverable without breaking the hash chain. The ledger stays intact; the personal data ceases to exist.

It is a strange and correct contract: proof that something happened survives; the sensitive content does not.

## The operational pattern

Putting the pieces together, a regulated agent flow looks like this:

1. **Propose** — the agent produces a proposal with evidence, claims, alternatives, assumptions and unknowns.
2. **Verify** — deterministic policies check scope, authority, grounding and separation of duties.
3. **Approve** — a human confirms the exact `ChallengeHash`.
4. **Execute** — the action only happens if the current hash is still the approved hash.
5. **Record** — the outcome becomes a signed ledger entry.
6. **Prove** — the bundle is exported and verified offline.

No step depends on the model "behaving". The model can be brilliant or mediocre; the system remains auditable.

## Conclusion

Deterministic trust is not distrust of the model. It is respect for the fact that powerful systems need boundaries that do not negotiate with fluency.

The agent may deliberate in natural language. The commit must speak hash, policy and signature.
