import { defineConfig, devices } from '@playwright/test'
import { existsSync } from 'node:fs'

// NixOS ships a patched Chromium whose runtime libraries are not visible to
// Playwright's bundled build. Prefer the system binary when it exists.
const systemChromium = process.env.PLAYWRIGHT_CHROMIUM_PATH ?? '/etc/profiles/per-user/ale/bin/chromium'
const executablePath = existsSync(systemChromium) ? systemChromium : undefined

export default defineConfig({
	testDir: 'tests',
	fullyParallel: false,
	retries: process.env.CI ? 1 : 0,
	reporter: [['list']],
	use: {
		baseURL: 'http://127.0.0.1:4179',
		trace: 'retain-on-failure',
		screenshot: 'only-on-failure',
		launchOptions: { executablePath },
	},
	projects: [
		{
			name: 'chromium',
			use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 1000 } },
		},
	],
	webServer: {
		command: 'bun run build && bunx sirv build --port 4179 --host 127.0.0.1',
		url: 'http://127.0.0.1:4179',
		reuseExistingServer: false,
		timeout: 240_000,
	},
})
