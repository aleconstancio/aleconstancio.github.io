declare module 'bun:test' {
	export function describe(label: string, fn: () => void): void
	export function test(label: string, fn: () => void | Promise<void>): void
	export function expect<T>(actual: T): {
		toBe(expected: unknown): void
		toEqual(expected: unknown): void
		toBeGreaterThan(expected: number): void
		toBeGreaterThanOrEqual(expected: number): void
		toBeLessThan(expected: number): void
		toMatch(expected: RegExp | string): void
		toThrow(expected?: string | RegExp): void
		not: {
			toBe(expected: unknown): void
			toEqual(expected: unknown): void
		}
	}
}
