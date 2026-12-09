---
slug: orcamento-atencao-agentes
lang: en
title: Attention Budgets and Timeless Execution in Agents
summary: Agents rarely fail for lack of intelligence. They fail for lack of an attention budget and because humans invented schedules for work that is abundant.
date: 2026-11-25
axis: ai
projects: [magi]
note: Context windows measure bandwidth; attention measures allocation. Long prompts dilute signal and trigger partial execution.
tags: [agents, context, magi, execution]
linksTo: [fogo-moderno-interface-contrato, confianca-deterministica-probat]
---

Most agent playbooks start from a wrong premise: that the problem is making the model "understand better". In practice the problem is usually cheaper and harder: the agent does not know where to spend attention, and the human who designed it invented a calendar for work that has no calendar cost.

## Attention is the scarce resource

A model with a large context window is not a model with infinite attention. Context is bandwidth; attention is allocation. An agent that reads ten irrelevant files before touching the right one is not better informed. It is slower, more expensive and more likely to confuse signal with noise.

So the first artifact of a serious agent is not a giant prompt. It is a **budget**: what to read first, what can be ignored, when to stop researching and start acting, and what evidence is enough to declare a task done.

In the `magi` suite that budget is material: every `SKILL.md` stays under 40 lines, and CI rejects the rest. This is not minimalism as aesthetics. It is an engineering bet: long instructions dilute attention, and diluted attention produces agents that narrate instead of execute.

## The classic failure: narrating the work

Agents trained on text learn to produce text about work. It is a sophisticated form of procrastination. The symptoms are recognizable:

- the agent describes what it "intends" to do instead of opening the file;
- it proposes an architecture before reading the existing code;
- it summarizes a handoff instead of quoting the raw cursor;
- it invents a sequence of sprints for a refactor that could be done whole right now.

The antidote is not "be more direct". It is to invert the order: **primary reality before synthesis**. Read the file, run the test, inspect the runtime, reproduce the error. Only then name the problem.

## Timeless execution

Human agents work under calendar constraints. Software agents do not. A refactor that would take two weeks of typing can be executed in one session, provided verification is real. Inventing "Phase 2 next sprint" for work the machine can finish now is a form of anaemia, not prudence.

This does not mean ignoring costs. Real costs exist: tokens, money, external dependencies, irreversible decisions, human judgement. What does not exist is the cost of "waiting until Monday" to write code nobody needs to review before it exists.

Timeless execution has its own discipline: **finish the whole seam**. Do not leave a partial patch with a `TODO` that only makes sense in the author's head. Do not trade technical quality for a smaller delivery just to fit an invented rhythm.

## The cycle as contract

The `magi` suite organizes work into five roles, not five phases:

1. **Synthesis:** zoom out across the field, elevate the prompt, ground it in material reality.
2. **Construction:** public seams first, tests that hurt when the code is deleted.
3. **Proof:** runtime before editing, a short red repro, a fresh gate afterwards.
4. **Audit:** cold diff, concrete failure scenarios, deletable complexity.
5. **Memory:** minimal docs and a handoff without summary.

The cycle is not linear because reality is not linear. You audit, find a flaw, go back to proof, adjust construction. What matters is that every role has a verifiable exit criterion. Without that, "done" becomes an opinion.

## Search instead of pre-compression

Another attention economy: do not summarize what can be searched. A handoff that says "I adjusted the auth module" is almost useless. A handoff that says "the cursor is at `src/auth/session.ts:142`, the gate is `bun run check`, and the failing test is `session expires after refresh`" is operable.

Summaries are lossy compression. In technical work the loss is usually the exact detail that solves the problem. Agent docs should therefore keep what is not inferable — paths, commands, constraints, decisions — and leave the rest to search.

## The human inside the budget

None of this removes the human. The opposite: the more execution the machine absorbs, the more the human concentrates on what is expensive — taste, money, irreversibility. Human approval should not be a stamp at the end; it should be an explicit boundary with evidence attached.

That is where the attention budget meets deterministic trust. It is not enough for the agent to "think" it is done. The system must be able to prove what was done, with what evidence, under which policy, and who authorized it.

## Conclusion

A good agent is not the one that speaks best. It is the one that spends attention where the problem is, executes to the end what is executable, and knows exactly when to stop and ask for judgement.

The rest is text about text.
