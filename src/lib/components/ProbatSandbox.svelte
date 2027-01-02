<script lang="ts">
	import {
		computeChallengeHash,
		generateKeyPair,
		jcs,
		sealBundle,
		sealEntry,
		sha256Hex,
		verifyBundle,
		type AuditBundle,
		type KeyPairHex,
	} from '$lib/probat'
	import { portfolio } from '$lib/state.svelte'
	import { onMount } from 'svelte'

	const copy = $derived(portfolio.copy.projects.probat)
	const DEFAULT_ARTIFACT =
		'NOTICE OF FILING\nTenant: demo\nMatter: demo-001\nThe undersigned requests the court to accept the attached notice.'
	const EVIDENCE = [
		'statute://lgpd/art7 — processing requires a legal basis',
		'policy://dual-control — privileged actions need a second reviewer',
	]
	const POLICY = 'policy:regulated-filing@v1'

	let artifact = $state(DEFAULT_ARTIFACT)
	let revoked = $state(false)
	let keys = $state<KeyPairHex | null>(null)
	let artifactSha = $state('')
	let currentHash = $state('')
	let boundHash = $state('')
	let status = $state<{ kind: 'ok' | 'error' | 'info'; text: string } | null>(null)
	let bundle = $state<AuditBundle | null>(null)
	let bundleJson = $state('')
	let verified = $state<boolean | null>(null)

	const isStale = $derived(Boolean(boundHash && boundHash !== currentHash))

	const short = (value: string): string =>
		value.length > 22 ? `${value.slice(0, 12)}…${value.slice(-8)}` : value

	async function refresh(): Promise<void> {
		const hashes = await Promise.all((revoked ? EVIDENCE.slice(1) : EVIDENCE).map(sha256Hex))
		const policyDigest = await sha256Hex(POLICY)
		const digest = await sha256Hex(artifact)
		artifactSha = digest
		currentHash = await computeChallengeHash({
			artifactSha256: digest,
			artifactVersion: 1,
			canonicalArgs: jcs({ action: 'file_notice', matter: 'demo-001' }),
			evidenceHashes: hashes,
			claimIds: ['claim-legal-basis'],
			authorityDigests: [],
			unknowns: ['jurisdiction'],
			policyDigest,
		})
	}

	onMount(() => {
		keys = generateKeyPair()
		void refresh()
	})

	$effect(() => {
		artifact
		revoked
		void refresh()
	})

	async function approve(): Promise<void> {
		await refresh()
		boundHash = currentHash
		bundle = null
		bundleJson = ''
		verified = null
		status = { kind: 'ok', text: copy.statusApproved }
	}

	async function tamper(): Promise<void> {
		artifact = artifact.includes('[revised]')
			? artifact.replace(' [revised]', '')
			: `${artifact} [revised]`
		await refresh()
		status =
			boundHash && boundHash !== currentHash
				? { kind: 'error', text: copy.statusStale }
				: { kind: 'info', text: copy.statusTampered }
	}

	async function toggleEvidence(): Promise<void> {
		revoked = !revoked
		await refresh()
		status =
			boundHash && boundHash !== currentHash
				? { kind: 'error', text: copy.statusStale }
				: { kind: 'info', text: copy.statusApproved }
	}

	async function signAndVerify(): Promise<void> {
		if (!keys) return
		await refresh()
		if (!boundHash || boundHash !== currentHash) {
			status = { kind: 'error', text: copy.statusStale }
			return
		}
		const now = new Date().toISOString()
		const first = await sealEntry(
			{
				seq: 1,
				prev_hash: '',
				tenant_id: 'portfolio-demo',
				work_id: 'work-1',
				kind: 'proposal.evaluated',
				decision_id: 'dec-1',
				challenge_hash: currentHash,
				actor_id: 'agent-1',
				created_at: now,
			},
			keys,
		)
		const second = await sealEntry(
			{
				seq: 2,
				prev_hash: first.hash,
				tenant_id: 'portfolio-demo',
				work_id: 'work-1',
				kind: 'decision.approved',
				decision_id: 'dec-1',
				challenge_hash: currentHash,
				actor_id: 'reviewer-1',
				created_at: now,
			},
			keys,
		)
		const sealed = await sealBundle(
			{
				version: 'probat.bundle.v1',
				tenant_id: 'portfolio-demo',
				work_id: 'work-1',
				key_id: first.key_id ?? '',
				public_key_hex: keys.publicKeyHex,
				entries: [first, second],
				generated_at: now,
			},
			keys,
		)
		bundle = sealed
		bundleJson = JSON.stringify(sealed, null, 2)
		verified = await verifyBundle(sealed, keys.publicKeyHex)
		status = verified
			? { kind: 'ok', text: copy.statusVerified }
			: { kind: 'error', text: copy.statusUnsigned }
	}

	async function forgeSignature(): Promise<void> {
		if (!bundle || !keys) return
		const forged: AuditBundle = {
			...bundle,
			signature: `${bundle.signature.startsWith('00') ? '11' : '00'}${bundle.signature.slice(2)}`,
		}
		bundle = forged
		bundleJson = JSON.stringify(forged, null, 2)
		verified = await verifyBundle(forged, keys.publicKeyHex)
		status = { kind: 'error', text: copy.statusForged }
	}

	function download(): void {
		if (!bundleJson) return
		const blob = new Blob([bundleJson], { type: 'application/json' })
		const url = URL.createObjectURL(blob)
		const anchor = document.createElement('a')
		anchor.href = url
		anchor.download = 'probat-audit-bundle.json'
		anchor.click()
		URL.revokeObjectURL(url)
	}
</script>

<div class="probat">
	<div class="probat__head">
		<span class="probat__title mono">{copy.label}</span>
		<span class="probat__spec mono">Ed25519 · JCS · SHA-256</span>
	</div>

	<div class="probat__grid">
		<div class="probat__editor">
			<label class="probat__label" for="probat-artifact">{copy.artifactLabel}</label>
			<textarea
				id="probat-artifact"
				class="probat__textarea"
				bind:value={artifact}
				placeholder={copy.artifactPlaceholder}
				spellcheck="false"
				rows="5"
			></textarea>

			<div class="probat__actions">
				<button type="button" class="btn-secondary" onclick={approve}>{copy.stepApprove}</button>
				<button type="button" class="btn-secondary" onclick={tamper}>{copy.stepTamper}</button>
				<button type="button" class="btn-secondary" onclick={toggleEvidence}>
					{copy.stepRevoke}
				</button>
				<button type="button" class="btn-primary" onclick={signAndVerify}>
					{copy.stepBundle}
				</button>
			</div>

			<div class="probat__hashes">
				<div class="hash">
					<span class="hash__label mono">artifact_sha256</span>
					<code>{short(artifactSha)}</code>
				</div>
				<div class="hash">
					<span class="hash__label">{copy.challengeHash}</span>
					<code>{short(currentHash)}</code>
				</div>
				<div class="hash" data-state={isStale ? 'stale' : boundHash ? 'bound' : 'ok'}>
					<span class="hash__label">{copy.boundHash}</span>
					<code>{boundHash ? short(boundHash) : '—'}</code>
				</div>
				<div class="hash" data-state={revoked ? 'stale' : 'ok'}>
					<span class="hash__label mono">evidence</span>
					<code>{revoked ? '1 / 2 (revoked)' : '2 / 2'}</code>
				</div>
			</div>

			{#if status}
				<p class="probat__status" data-kind={status.kind} role="status">{status.text}</p>
			{/if}
		</div>

		<div class="probat__proof">
			<div class="probat__proof-head">
				<span class="mono">AuditBundle</span>
				{#if verified !== null}
					<span class="probat__state mono" data-ok={verified}>{verified ? 'verified' : 'rejected'}</span>
				{:else}
					<span class="probat__state mono">{boundHash ? (isStale ? 'stale' : 'bound') : 'unbound'}</span>
				{/if}
			</div>
			{#if bundle}
				<pre class="probat__json">{bundleJson}</pre>
				<div class="probat__proof-actions">
					<button type="button" class="btn-secondary" onclick={forgeSignature}>{copy.stepForge}</button>
					<button type="button" class="btn-secondary" onclick={download}>{copy.download}</button>
				</div>
			{:else}
				<div class="probat__empty-box">
					<p class="probat__empty">{copy.statusUnsigned}</p>
					<ol class="probat__flow mono">
						<li data-done={Boolean(boundHash)}>1. {copy.stepApprove}</li>
						<li data-done={Boolean(bundle)}>2. {copy.stepBundle}</li>
						<li data-done={false}>3. {copy.stepTamper} / {copy.stepForge}</li>
					</ol>
				</div>
			{/if}
			<p class="probat__explain mono">{copy.explain}</p>
		</div>
	</div>
</div>

<style>
	.probat {
		display: flex;
		flex-direction: column;
		gap: 0.95rem;
	}

	.probat__head {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.6rem;
	}

	.probat__title {
		color: var(--accent-blue);
		font-size: 0.78rem;
		font-weight: 600;
	}

	.probat__spec {
		color: var(--muted-foreground);
		font-size: 0.74rem;
	}

	.probat__grid {
		display: grid;
		gap: 1rem;
	}

	.probat__editor,
	.probat__proof {
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
		padding: 1.15rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-xs);
		background: var(--background);
	}

	.probat__label {
		color: var(--muted-foreground);
		font-size: 0.82rem;
		font-weight: 500;
	}

	.probat__textarea {
		inline-size: 100%;
		resize: vertical;
		padding: 0.75rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-xs);
		background: var(--surface-1);
		color: var(--foreground);
		font-family: var(--font-mono);
		font-size: 0.8rem;
		line-height: 1.5;
	}

	.probat__actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}

	.probat__actions .btn-secondary,
	.probat__actions .btn-primary {
		min-block-size: 2.15rem;
		padding-inline: 0.75rem;
		font-size: 0.8rem;
	}

	.probat__hashes {
		display: grid;
		gap: 0.35rem;
	}

	.hash {
		display: grid;
		grid-template-columns: minmax(9.5rem, auto) minmax(0, 1fr);
		align-items: baseline;
		gap: 0.65rem;
		padding: 0.45rem 0.65rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-xs);
		background: var(--surface-1);
	}

	.hash[data-state='stale'] {
		border-color: var(--destructive);
		background: var(--destructive-soft);
	}

	.hash[data-state='bound'] {
		border-color: var(--success);
	}

	.hash__label {
		color: var(--muted-foreground);
		font-size: 0.76rem;
		overflow-wrap: anywhere;
	}

	.hash code {
		color: var(--foreground);
		font-family: var(--font-mono);
		font-size: 0.76rem;
		overflow-wrap: anywhere;
	}

	.probat__status {
		margin: 0;
		padding: 0.65rem 0.8rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-xs);
		font-size: var(--t-sm);
		line-height: 1.45;
		transition:
			border-color var(--motion-snap) var(--ease-technical),
			background-color var(--motion-snap) var(--ease-technical),
			color var(--motion-snap) var(--ease-technical);
	}

	.probat__status[data-kind='ok'] {
		border-color: var(--success);
		background: var(--success-soft);
		color: var(--success);
		animation: seal-settle 220ms var(--ease-technical) both;
	}

	.probat__status[data-kind='error'] {
		border-color: var(--destructive);
		background: var(--destructive-soft);
		color: var(--destructive);
		animation: reject-nudge 220ms var(--ease-technical) both;
	}

	@keyframes seal-settle {
		0% {
			transform: scale(1);
		}
		38% {
			transform: scale(1.012);
		}
		100% {
			transform: scale(1);
		}
	}

	@keyframes reject-nudge {
		0%,
		100% {
			transform: translateX(0);
		}
		25% {
			transform: translateX(-3px);
		}
		70% {
			transform: translateX(2px);
		}
	}

	.probat__status[data-kind='info'] {
		border-color: var(--accent-blue);
		background: var(--accent-blue-soft);
		color: var(--accent-blue);
	}

	.probat__proof-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.6rem;
		font-size: 0.82rem;
		color: var(--muted-foreground);
	}

	.probat__state {
		padding: 0.16rem 0.5rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-xs);
		font-size: 0.72rem;
	}

	.probat__state[data-ok='true'] {
		border-color: var(--success);
		color: var(--success);
	}

	.probat__state[data-ok='false'] {
		border-color: var(--destructive);
		color: var(--destructive);
	}

	.probat__json {
		max-block-size: 18rem;
		margin: 0;
		overflow: auto;
		padding: 0.75rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-xs);
		background: var(--code-bg);
		color: var(--code-fg);
		font-family: var(--font-mono);
		font-size: var(--t-xs);
		line-height: 1.5;
		white-space: pre-wrap;
		overflow-wrap: anywhere;
	}

	.probat__proof-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}

	.probat__proof-actions .btn-secondary {
		min-block-size: 2.1rem;
		padding-inline: 0.75rem;
		font-size: 0.78rem;
	}

	.probat__empty-box {
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 0.85rem;
		flex: 1;
		padding: 1.25rem;
		border: 1px dashed var(--border);
		border-radius: var(--radius-xs);
		background: var(--surface-1);
	}

	.probat__empty {
		margin: 0;
		color: var(--foreground);
		font-size: 0.88rem;
		text-align: center;
	}

	.probat__flow {
		display: grid;
		gap: 0.35rem;
		max-inline-size: 22rem;
		margin: 0 auto;
		padding: 0;
		list-style: none;
		color: var(--muted-foreground);
		font-size: 0.78rem;
	}

	.probat__flow li[data-done='true'] {
		color: var(--success);
	}

	.probat__explain {
		margin: auto 0 0;
		padding-block-start: 0.75rem;
		border-block-start: 1px solid var(--rule);
		color: var(--muted-foreground);
		font-size: 0.72rem;
		line-height: 1.55;
	}

	@media (min-width: 820px) {
		.probat__grid {
			grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
		}
	}
</style>
