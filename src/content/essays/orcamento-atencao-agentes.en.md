---
slug: orcamento-atencao-agentes
lang: en
title: Bandwidth Is Not Attention: Cognitive Economics in LLMs
summary: Long context windows measure input capacity, not useful allocation; predictable agentic systems require explicit budgets, halting criteria, and epistemic abstention.
date: 2026-11-25
axis: ai
kind: note
maturity: stable
mocs: [ethics]
tags: [cybernetics, human-agency, entropy]
projects: [magi]
note: Context measures bandwidth; attention is the scarce resource. Without scope budgets and finite halting conditions, agents dilute signal and multiply silent failures.
linksTo: [confianca-deterministica-probat, homem-como-computador-etica-ia, isomorfismo-algoritmo-cognicao]
---

Many language-model architectures start from a flawed premise: that reliability rises linearly as context windows expand and system prompts grow more detailed. In production, the opposite often holds. The more irrelevant context enters a call, the lower the effective precision where the actual constraint lives.

Context measures bandwidth; **attention measures allocation**. A model handed fifty pages of mixed documentation and competing rules does not become better informed — it becomes slower, costlier, and more likely to stitch noise into plausible-sounding fabrications.

## The hidden cost of signal dilution

In production software backed by LLMs, squandering attention causes four concrete failure modes:

1. **Goal drift:** buried inside sprawling instructions, critical invariants (such as never leaking PII or never mutating state without validation) lose relative weight to recent conversational turns.
2. **Completion pressure hallucinations:** without an explicit abstention contract, models prefer filling missing facts with fluent guesses over admitting insufficient evidence.
3. **Unnecessary data exposure:** stuffing full records "just in case" widens the blast radius of personal data sent across external inference boundaries.
4. **Unpredictable latency and cost:** open-ended loops without strict halting conditions multiply redundant tool calls.

## Finiteness, preconditions, and halting criteria

In classical algorithm design, a well-formed procedure requires typed inputs, explicit preconditions, preserved invariants, and a **finite halting condition**. Reliable agentic architectures follow the exact same discipline: instead of an open loop driven by an encyclopedic prompt, each stage operates under an explicit budget.

| Architecture | Open Monolithic Loop | Budgeted Containment Pipeline |
| :--- | :--- | :--- |
| **Input** | Full accumulated history | Minimum context retrieved on demand |
| **Roles** | Plan, execute, and verify in one pass | Separation between synthesis, execution, and verification |
| **Exit criterion** | Textual self-assessment by the model | Objective predicate (valid schema, test, or hash) |
| **Missing evidence** | Improvises plausible output | Explicit abstention (`unknowns`) and escalation |

## Retrieval on demand over lossy pre-compression

Rolling summaries are lossy compression. When a workflow compresses technical state into vague prose before handing it to the next stage, the decisive details — exact record IDs, error codes, violated invariants — are usually what gets discarded first.

Across multi-step pipelines, passing **verifiable pointers** (keys, filtered slices, structured outputs) and querying exact records only when needed is both cheaper and far less error-prone.

## Protecting the human reviewer

Budgeting attention also protects human oversight. No operator can meaningfully audit a twenty-page trace produced by an unfocused agent; an operator can, however, verify a compact artifact paired with attached evidence, explicit assumptions, and declared gaps.

Constraining unnecessary machine autonomy is not underusing the technology — it is keeping the system inside the envelope where both deterministic code and human judgment can still verify what happened.
