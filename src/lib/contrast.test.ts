import { describe, expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { apca, contrastTier, oklchToHex, wcagRatio, type Oklch } from './contrast'

function hexToLinear(hex: string): [number, number, number] {
	const value = Number.parseInt(hex.slice(1), 16)
	const decode = (channel: number): number => {
		const s = channel / 255
		return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
	}
	return [decode((value >> 16) & 255), decode((value >> 8) & 255), decode(value & 255)]
}

function hexToOklch(hex: string): Oklch {
	const [r, g, b] = hexToLinear(hex)
	const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
	const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
	const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
	const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s
	const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
	const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
	const C = Math.hypot(A, B)
	let H = (Math.atan2(B, A) * 180) / Math.PI
	if (H < 0) H += 360
	return { l: L, c: C, h: H }
}

function parseBlockTokens(css: string, selector: string): Record<string, string> {
	const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
	const match = css.match(new RegExp(`${escaped}\\s*\\{([^}]+)\\}`))
	if (!match) throw new Error(`Missing token block for ${selector}`)
	const tokens: Record<string, string> = {}
	for (const line of match[1]!.matchAll(/(--[a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{6})/g)) {
		tokens[line[1]!] = line[2]!
	}
	return tokens
}

function hueDelta(a: number, b: number): number {
	const diff = Math.abs(a - b) % 360
	return diff > 180 ? 360 - diff : diff
}

describe('contrast (Mycelium APCA kernel + live app.css tokens)', () => {
	const css = readFileSync(resolve(import.meta.dir, '../app.css'), 'utf8')
	const light = parseBlockTokens(css, ":root,\n[data-theme='light']")
	const dark = parseBlockTokens(css, "[data-theme='dark']")

	test('computes positive Lc for dark-on-light and negative Lc for light-on-dark', () => {
		const ink: Oklch = { l: 0.19, c: 0.012, h: 260 }
		const paper: Oklch = { l: 0.985, c: 0.004, h: 95 }

		expect(apca(ink, paper)).toBeGreaterThan(95)
		expect(apca(paper, ink)).toBeLessThan(-95)
		expect(contrastTier(apca(ink, paper))).toBe('body')
		expect(wcagRatio(ink, paper)).toBeGreaterThan(15)
	})

	test('light and dark palettes pass APCA and WCAG readability floors from real app.css hexes', () => {
		const lBg = hexToOklch(light['--background']!)
		expect(Math.abs(apca(hexToOklch(light['--foreground']!), lBg))).toBeGreaterThanOrEqual(90)
		expect(Math.abs(apca(hexToOklch(light['--muted-foreground']!), lBg))).toBeGreaterThanOrEqual(65)
		expect(Math.abs(apca(hexToOklch(light['--accent-blue']!), lBg))).toBeGreaterThanOrEqual(65)
		expect(Math.abs(apca(hexToOklch(light['--primary']!), lBg))).toBeGreaterThanOrEqual(60)
		expect(wcagRatio(hexToOklch(light['--selection-fg']!), hexToOklch(light['--selection-bg']!))).toBeGreaterThanOrEqual(4.5)

		const dBg = hexToOklch(dark['--background']!)
		expect(Math.abs(apca(hexToOklch(dark['--foreground']!), dBg))).toBeGreaterThanOrEqual(90)
		expect(Math.abs(apca(hexToOklch(dark['--muted-foreground']!), dBg))).toBeGreaterThanOrEqual(45)
		expect(Math.abs(apca(hexToOklch(dark['--accent-blue']!), dBg))).toBeGreaterThanOrEqual(50)
		expect(Math.abs(apca(hexToOklch(dark['--primary']!), dBg))).toBeGreaterThanOrEqual(45)
		expect(wcagRatio(hexToOklch(dark['--selection-fg']!), hexToOklch(dark['--selection-bg']!))).toBeGreaterThanOrEqual(4.5)
	})

	test('separates primary (live proof) and destructive (error) in OKLCH hue', () => {
		expect(hueDelta(hexToOklch(light['--primary']!).h, hexToOklch(light['--destructive']!).h)).toBeGreaterThanOrEqual(25)
		expect(hueDelta(hexToOklch(dark['--primary']!).h, hexToOklch(dark['--destructive']!).h)).toBeGreaterThanOrEqual(25)
	})

	test('clamps out-of-gamut OKLCH colors cleanly to valid hex', () => {
		expect(oklchToHex({ l: 0.5, c: 0.5, h: 140 })).toMatch(/^#[0-9a-f]{6}$/)
	})
})
