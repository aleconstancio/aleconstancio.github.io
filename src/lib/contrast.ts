export interface Oklch {
	l: number
	c: number
	h: number
}

type Rgb = [number, number, number]

const clamp01 = (value: number): number => Math.min(1, Math.max(0, value))

/**
 * OKLCH -> linear-light sRGB (Björn Ottosson's OKLab matrices).
 * Out-of-gamut channels are clamped; the APCA probe intentionally measures the
 * colour the browser can actually paint, not an imaginary wide-gamut value.
 */
export function oklchToLinearRgb({ l, c, h }: Oklch): Rgb {
	const rad = (h * Math.PI) / 180
	const a = c * Math.cos(rad)
	const b = c * Math.sin(rad)

	const l_ = l + 0.3963377774 * a + 0.2158037573 * b
	const m_ = l - 0.1055613458 * a - 0.0638541728 * b
	const s_ = l - 0.0894841775 * a - 1.291485548 * b

	const l3 = l_ ** 3
	const m3 = m_ ** 3
	const s3 = s_ ** 3

	return [
		clamp01(4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3),
		clamp01(-1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3),
		clamp01(-0.0041960863 * l3 - 0.7034186147 * m3 + 1.707614701 * s3),
	]
}

export function linearRgbToSrgb([r, g, b]: Rgb): Rgb {
	const encode = (value: number): number => {
		const v = clamp01(value)
		return v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055
	}
	return [encode(r), encode(g), encode(b)]
}

export function oklchToHex(color: Oklch): string {
	const [r, g, b] = linearRgbToSrgb(oklchToLinearRgb(color))
	const byte = (value: number): string =>
		Math.round(clamp01(value) * 255)
			.toString(16)
			.padStart(2, '0')
	return `#${byte(r)}${byte(g)}${byte(b)}`
}

export function oklchToCss({ l, c, h }: Oklch): string {
	return `oklch(${l.toFixed(3)} ${c.toFixed(3)} ${h.toFixed(1)})`
}

/** APCA screen luminance from linear-light sRGB. */
export function luminance(color: Oklch): number {
	const [r, g, b] = oklchToLinearRgb(color)
	return 0.2126729 * r + 0.7151522 * g + 0.072175 * b
}

/**
 * APCA 0.1.9 (W3) lightness contrast. Positive Lc means dark text on a light
 * background, negative means light text on a dark background.
 */
export function apca(text: Oklch, background: Oklch): number {
	const blkThrs = 0.022
	const blkClmp = 1.414
	const deltaYMin = 0.0005
	const scaleBoW = 1.14
	const scaleWoB = 1.14
	const normBG = 0.56
	const normTXT = 0.57
	const revTXT = 0.62
	const revBG = 0.65
	const loBoWoffset = 0.027
	const loWoBoffset = 0.027

	const clampBlack = (value: number): number =>
		value > blkThrs ? value : value + (blkThrs - value) ** blkClmp

	const textY = clampBlack(luminance(text))
	const bgY = clampBlack(luminance(background))

	if (Math.abs(bgY - textY) < deltaYMin) return 0

	if (bgY > textY) {
		const sapc = (bgY ** normBG - textY ** normTXT) * scaleBoW
		return (sapc < loBoWoffset ? 0 : sapc - loBoWoffset) * 100
	}

	const sapc = (bgY ** revBG - textY ** revTXT) * scaleWoB
	return (sapc > -loWoBoffset ? 0 : sapc + loWoBoffset) * 100
}

/** WCAG 2.x contrast ratio for reference; APCA is the primary metric here. */
export function wcagRatio(a: Oklch, b: Oklch): number {
	const ya = luminance(a)
	const yb = luminance(b)
	const lighter = Math.max(ya, yb)
	const darker = Math.min(ya, yb)
	return (lighter + 0.05) / (darker + 0.05)
}

export type ContrastTier = 'body' | 'large' | 'ui' | 'fail'

export function contrastTier(lc: number): ContrastTier {
	const value = Math.abs(lc)
	if (value >= 75) return 'body'
	if (value >= 60) return 'large'
	if (value >= 45) return 'ui'
	return 'fail'
}
