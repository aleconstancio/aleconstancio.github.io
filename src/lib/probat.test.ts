import { describe, expect, test } from 'bun:test'
import {
	computeChallengeHash,
	generateKeyPair,
	jcs,
	sealBundle,
	sealEntry,
	sha256Hex,
	verifyBundle,
} from './probat'

describe('probat', () => {
	test('jcs canonicalizes keys in UTF-16 order and omits undefined properties', () => {
		expect(jcs({ b: 2, a: 1, c: undefined })).toBe('{"a":1,"b":2}')
		expect(jcs({ nested: [{ z: true, a: null }] })).toBe('{"nested":[{"a":null,"z":true}]}')
		expect(() => jcs(Number.NaN)).toThrow('non-finite')
	})

	test('computeChallengeHash is order-invariant on evidence sets and fails closed on drift', async () => {
		const base = {
			artifactSha256: await sha256Hex('notice-v1'),
			artifactVersion: 1,
			canonicalArgs: jcs({ action: 'file_notice' }),
			evidenceHashes: ['bbb', 'aaa'],
			claimIds: ['c2', 'c1'],
			authorityDigests: [],
			unknowns: ['u2', 'u1'],
			policyDigest: await sha256Hex('policy@v1'),
		}
		const reordered = {
			...base,
			evidenceHashes: ['aaa', 'bbb'],
			claimIds: ['c1', 'c2'],
			unknowns: ['u1', 'u2'],
		}
		const drifted = {
			...base,
			artifactSha256: await sha256Hex('notice-v1 [revised]'),
		}

		expect(await computeChallengeHash(base)).toBe(await computeChallengeHash(reordered))
		expect(await computeChallengeHash(base)).not.toBe(await computeChallengeHash(drifted))
	})

	test('sealBundle verifies against exported Ed25519 key and rejects forged or tampered bundles', async () => {
		const keys = generateKeyPair()
		const otherKeys = generateKeyPair()
		const entry = await sealEntry(
			{
				seq: 1,
				prev_hash: '0'.repeat(64),
				tenant_id: 'demo',
				work_id: 'work-1',
				kind: 'approval',
				created_at: '2026-12-13T00:00:00Z',
			},
			keys,
		)
		const bundle = await sealBundle(
			{
				version: '1',
				tenant_id: 'demo',
				work_id: 'work-1',
				key_id: entry.key_id!,
				public_key_hex: keys.publicKeyHex,
				entries: [entry],
				generated_at: '2026-12-13T00:00:01Z',
			},
			keys,
		)

		expect(await verifyBundle(bundle, keys.publicKeyHex)).toBe(true)
		expect(await verifyBundle(bundle, otherKeys.publicKeyHex)).toBe(false)
		expect(await verifyBundle({ ...bundle, work_id: 'work-2' }, keys.publicKeyHex)).toBe(false)
	})
})
