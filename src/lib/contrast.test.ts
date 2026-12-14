import { describe, expect, test } from 'bun:test'
import { apca, contrastTier, oklchToHex, wcagRatio, type Oklch } from './contrast'

describe('contrast (Mycelium APCA kernel)', () => {
	test('computes positive Lc for dark-on-light and negative Lc for light-on-dark', () => {
		const ink: Oklch = { l: 0.19, c: 0.012, h: 260 }
		const paper: Oklch = { l: 0.985, c: 0.004, h: 95 }

		expect(apca(ink, paper)).toBeGreaterThan(95)
		expect(apca(paper, ink)).toBeLessThan(-95)
		expect(contrastTier(apca(ink, paper))).toBe('body')
		expect(wcagRatio(ink, paper)).toBeGreaterThan(15)
	})

	test('verifies archival monograph light and dark palette tokens meet APCA readability floors', () => {
		const lightBg: Oklch = { l: 0.982, c: 0.004, h: 95 }
		const lightMuted: Oklch = { l: 0.46, c: 0.018, h: 265 }
		const lightBlue: Oklch = { l: 0.45, c: 0.21, h: 264 }
		const lightOrange: Oklch = { l: 0.54, c: 0.18, h: 36 }

		expect(Math.abs(apca(lightMuted, lightBg))).toBeGreaterThanOrEqual(65)
		expect(Math.abs(apca(lightBlue, lightBg))).toBeGreaterThanOrEqual(65)
		expect(Math.abs(apca(lightOrange, lightBg))).toBeGreaterThanOrEqual(60)

		const darkBg: Oklch = { l: 0.155, c: 0.008, h: 265 }
		const darkMuted: Oklch = { l: 0.70, c: 0.018, h: 265 }
		const darkBlue: Oklch = { l: 0.73, c: 0.14, h: 256 }
		const darkOrange: Oklch = { l: 0.70, c: 0.17, h: 42 }

		expect(Math.abs(apca(darkMuted, darkBg))).toBeGreaterThanOrEqual(45)
		expect(Math.abs(apca(darkBlue, darkBg))).toBeGreaterThanOrEqual(50)
		expect(Math.abs(apca(darkOrange, darkBg))).toBeGreaterThanOrEqual(45)
	})

	test('clamps out-of-gamut OKLCH colors cleanly to valid hex', () => {
		expect(oklchToHex({ l: 0.5, c: 0.5, h: 140 })).toMatch(/^#[0-9a-f]{6}$/)
	})
})
