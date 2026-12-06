import nacl from 'tweetnacl'

/**
 * Minimal RFC 8785 (JCS) canonicalizer for the JSON shapes used by the Probat
 * sandbox: objects, arrays, strings, integers, booleans and null. Key order is
 * UTF-16 code-unit order, exactly as the Go `jcs` package used by Probat.
 */
export function jcs(value: unknown): string {
	if (value === null) return 'null'
	if (typeof value === 'boolean') return value ? 'true' : 'false'
	if (typeof value === 'number') {
		if (!Number.isFinite(value)) throw new Error('jcs: non-finite number')
		return JSON.stringify(value)
	}
	if (typeof value === 'string') return JSON.stringify(value)
	if (Array.isArray(value)) return `[${value.map((item) => jcs(item)).join(',')}]`
	if (typeof value === 'object') {
		const record = value as Record<string, unknown>
		const keys = Object.keys(record)
			.filter((key) => record[key] !== undefined)
			.sort()
		return `{${keys.map((key) => `${JSON.stringify(key)}:${jcs(record[key])}`).join(',')}}`
	}
	throw new Error('jcs: unsupported value')
}

export async function sha256Hex(text: string): Promise<string> {
	const bytes = new TextEncoder().encode(text)
	const digest = await crypto.subtle.digest('SHA-256', bytes)
	return hex(new Uint8Array(digest))
}

export function hex(bytes: Uint8Array): string {
	return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('')
}

export function fromHex(value: string): Uint8Array {
	const pairs = value.match(/.{1,2}/g) ?? []
	return new Uint8Array(pairs.map((pair) => Number.parseInt(pair, 16)))
}

export interface ChallengeInput {
	artifactSha256: string
	artifactVersion: number
	canonicalArgs: string
	evidenceHashes: string[]
	claimIds: string[]
	authorityDigests: string[]
	unknowns: string[]
	policyDigest: string
}

/** Mirrors ledger.ComputeChallengeHash from probat/ledger. */
export async function computeChallengeHash(input: ChallengeInput): Promise<string> {
	const payload = {
		artifact_sha256: input.artifactSha256,
		artifact_version: input.artifactVersion,
		canonical_args: input.canonicalArgs,
		evidence_hashes: [...input.evidenceHashes].sort(),
		claim_ids: [...input.claimIds].sort(),
		authority_digests: [...input.authorityDigests].sort(),
		unknowns: [...input.unknowns].sort(),
		policy_digest: input.policyDigest,
	}
	return sha256Hex(jcs(payload))
}

export interface LedgerEntry {
	seq: number
	prev_hash: string
	tenant_id: string
	work_id: string
	kind: string
	decision_id?: string
	challenge_hash?: string
	actor_id?: string
	created_at: string
	hash: string
	signature?: string
	key_id?: string
}

export interface AuditBundle {
	version: string
	tenant_id: string
	work_id: string
	key_id: string
	public_key_hex: string
	entries: LedgerEntry[]
	bundle_hash: string
	signature: string
	generated_at: string
}

export interface KeyPairHex {
	publicKeyHex: string
	secretKey: Uint8Array
}

export function generateKeyPair(): KeyPairHex {
	const pair = nacl.sign.keyPair()
	return { publicKeyHex: hex(pair.publicKey), secretKey: pair.secretKey }
}

async function entryHash(entry: Omit<LedgerEntry, 'hash' | 'signature' | 'key_id'>): Promise<string> {
	return sha256Hex(jcs(entry))
}

export async function sealEntry(
	entry: Omit<LedgerEntry, 'hash' | 'signature' | 'key_id'>,
	keys: KeyPairHex,
): Promise<LedgerEntry> {
	const hash = await entryHash(entry)
	const digest = fromHex(hash)
	const signature = nacl.sign.detached(digest, keys.secretKey)
	const keyId = `ed25519:${(await sha256Hex(keys.publicKeyHex)).slice(0, 16)}`
	return { ...entry, hash, signature: hex(signature), key_id: keyId }
}

async function bundleDigest(bundle: Omit<AuditBundle, 'bundle_hash' | 'signature'>): Promise<string> {
	return sha256Hex(jcs(bundle))
}

export async function sealBundle(
	bundle: Omit<AuditBundle, 'bundle_hash' | 'signature'>,
	keys: KeyPairHex,
): Promise<AuditBundle> {
	const digest = await bundleDigest(bundle)
	const signature = nacl.sign.detached(fromHex(digest), keys.secretKey)
	return { ...bundle, bundle_hash: digest, signature: hex(signature) }
}

export async function verifyBundle(bundle: AuditBundle, publicKeyHex: string): Promise<boolean> {
	if (!bundle.bundle_hash || !bundle.signature) return false
	const { bundle_hash, signature, ...rest } = bundle
	const digest = await bundleDigest(rest)
	if (digest !== bundle_hash) return false
	return nacl.sign.detached.verify(fromHex(digest), fromHex(signature), fromHex(publicKeyHex))
}
