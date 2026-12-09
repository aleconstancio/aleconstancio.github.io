---
slug: fogo-moderno-interface-contrato
lang: en
title: Modern Fire and the Interface as Contract
summary: The interface is not the skin of a system. It is the contract where technical power becomes legible, negotiable and reversible.
date: 2026-11-18
axis: design
projects: [mycelium, forge]
note: Every output shown to an operator alters the next decision. Designing interfaces means making states, costs, and exits explicit.
tags: [interface, contract, cybernetics, design]
linksTo: [esquema-como-contrato, orcamento-atencao-agentes, confianca-deterministica-probat]
---

Fire was the first general-purpose technology. It did not solve one problem; it changed the set of problems a species could face. Cooking, smelting, heating, lighting, protecting. Fire was not a tool among tools. It was a new condition of possibility.

Software is modern fire. Not because it is intangible or "digital", but because it also changes the set of possible problems. A well-built system does not merely execute a task; it reorganizes the work around it. An ERP does not store data; it defines what counts as a customer, an order, a debt, a deadline. A pipeline does not move rows; it decides which facts arrive in time to become decisions. An agent does not answer questions; it changes the distribution of who must review what.

That is why the interface matters. Not as finish, but as **contract**.

## The interface is where the system promises

Every interface makes promises. A button promises a state transition. A field promises that the value will be read, validated and remembered. An error promises that the system knows what went wrong. An animation promises that the cost of waiting has an end. When those promises are vague, the user does not experience "bad usability". They experience a system they cannot trust.

The cybernetic reading is simple: every output is also an input. What the system shows changes what the operator does; what the operator does changes the system state; the new state changes what will be shown next. The interface is where that loop closes. If the loop is opaque, the operator learns to navigate by superstition. If it is legible, they learn the system.

Software design, in this sense, is the discipline of making the loop explicit. It is not choosing colours. It is choosing which states exist, which transitions are allowed, which failures are visible, and which costs are honest.

## The clauses almost nobody writes

An interface contract has technical clauses even when they live in no document:

1. **Names.** What the system calls an "order" must be the same thing in the database, the API, the dashboard and the operator's mouth. Naming is modelling.
2. **States.** If the system has five states and the interface shows two, the operator will invent the other three. Invisible state is operational debt.
3. **Failure.** An error that says "something went wrong" transfers to the user a job that belongs to the system: locating the cause. Failure is part of the interface, not an exception to it.
4. **Reversibility.** The most important promise of a powerful system is the cost of undoing. If there is no undo, the interface must say so before, not after.
5. **Latency.** Time is information. A system that cannot distinguish "loading" from "stuck" teaches the operator to wait wrong.
6. **Privacy.** What appears on screen is an exposure decision. Masking PII is not a backend detail; it is a contract clause with the person being represented.
7. **Exit.** Every system needs a door. Export, migrate, delete, shut down. Systems without an exit are not platforms; they are prisons with a login.

None of these clauses is aesthetic. All of them are engineering.

## The invisible contract of the database

In 2025 I migrated more than a hundred legacy ERP databases. The work looked like data work: extract, clean, reconcile, load. But the real problem was interface — in the broad sense.

Each database had its own definition of "customer", "due date", "cancelled". The migration only worked when those definitions became an explicit contract: what to preserve, what to normalize, what to reject, what to ask a human. The new database was not merely faster; it was a legible contract about what the company considered true.

The same applies to `FORCE ROW LEVEL SECURITY` in PostgreSQL. The clause is invisible on screen, but it is the interface between tenants: it promises that a query cannot cross the boundary even when the code forgets to filter. A promise that depends on human discipline is not a contract; it is hope.

## Fire needs gloves

Every general-purpose technology creates a legitimacy problem. Fire warms and burns. Software automates and excludes. AI agents amplify judgement and also amplify error. The interface is the glove: the device that lets us hold power without pretending it is harmless.

That means a good interface does not hide complexity; it **distributes** it. It shows enough for the decision to be informed, hides enough for the operation to be possible, and keeps a path back for when the decision was wrong.

Design is not the opposite of engineering. It is the part of engineering that decides how the system will be understood by people who did not write the code. And understanding, in systems of power, is a form of safety.

## Conclusion

Modern fire does not ask for admiration. It asks for containment. The interface is where that containment becomes visible: honest names, complete states, legible failures, explicit costs, open exits.

A system that promises less and delivers is more trustworthy than a system that promises the future and ships a demo. The interface is where that difference gets signed.
