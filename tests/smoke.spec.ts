import { expect, test, type Page } from '@playwright/test'

async function useEnglish(page: Page): Promise<void> {
	await page.addInitScript(() => {
		window.localStorage.setItem('forge:lang', 'en')
	})
}

async function ready(page: Page): Promise<void> {
	await page.waitForFunction(() => document.documentElement.dataset.forgeReady === 'true')
}

async function transitionCss(page: Page): Promise<string> {
	return page.evaluate(() =>
		Array.from(document.styleSheets)
			.flatMap((sheet) => {
				try {
					return Array.from(sheet.cssRules).map((rule) => rule.cssText)
				} catch {
					return []
				}
			})
			.join('\n'),
	)
}

test.beforeEach(async ({ page }) => {
	await useEnglish(page)
})

test('@smoke home renders the 3-route Unigrid shell, track matrix, technical foundation, and no-dip transition contract', async ({ page }) => {
	await page.goto('/')
	await ready(page)

	await expect(page.locator('h1')).toContainText('Alexandre Constancio')
	await expect(page.locator('main')).toContainText('Software Engineer & Developer')
	await expect(page.locator('main')).toContainText('Technical foundation')
	await expect(page.locator('main')).toContainText('Professional experience')
	await expect(page.locator('header nav a')).toHaveCount(3)

	const matrix = page.locator('[data-forge-matrix]')
	await expect(matrix).toBeVisible()
	await expect(matrix).toContainText('Backend, Full-Stack & Cloud Systems')
	await matrix.getByRole('tab', { name: 'Data & SQL' }).click()
	await expect(matrix).toContainText('Data Engineering, Analytics & Migrations')
	await matrix.getByRole('tab', { name: 'AI & Automation' }).click()
	await expect(matrix).toContainText('AI Solutions, Workflows & Human Oversight')
	await matrix.getByRole('tab', { name: 'Software & APIs' }).click()

	await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')

	const stageName = await page.evaluate(() =>
		getComputedStyle(document.querySelector('#forge-stage') as HTMLElement).viewTransitionName,
	)
	expect(stageName).toBe('forge-stage')

	const css = await transitionCss(page)
	expect(css).toMatch(/::view-transition-old\(forge-stage\)[^{]*\{[^}]*opacity:\s*1/)
	expect(css).toMatch(/::view-transition-old\(root\)[^{]*\{[^}]*opacity:\s*1/)
	expect(css).not.toContain('page-deck-exit')

	await page.screenshot({ path: 'test-results/forge-desktop.png', fullPage: true })
})

test('@smoke theme toggle switches between light paper and dark slate mode', async ({ page }) => {
	await page.goto('/')
	await ready(page)
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')

	await page.getByRole('button', { name: 'Toggle light/dark theme' }).click()
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
	await page.screenshot({ path: 'test-results/forge-desktop-dark.png', fullPage: true })
})

test('@smoke command palette navigates to projects and essays with keyboard', async ({ page }) => {
	await page.goto('/')
	await ready(page)
	await page.keyboard.press('Control+k')

	const dialog = page.getByRole('dialog')
	await expect(dialog).toBeVisible()
	await page.getByRole('textbox').fill('Probat')
	await page.keyboard.press('Enter')

	await expect(page).toHaveURL(/\/projetos\/?#probat$/)
	await expect(page.locator('#probat')).toBeVisible()
})

test('@smoke Probat sandbox fails stale approvals and verifies a signed bundle on /projetos', async ({ page }) => {
	await page.goto('/projetos/#probat')
	await ready(page)

	const section = page.locator('#probat')
	await section.scrollIntoViewIfNeeded()

	await section.getByRole('button', { name: 'Approve' }).click()
	await section.getByRole('button', { name: 'Tamper artifact' }).click()
	await expect(section.getByRole('status')).toContainText('ErrStaleApproval')

	await section.getByRole('button', { name: 'Approve' }).click()
	await section.getByRole('button', { name: 'Sign & verify bundle' }).click()
	await expect(section.getByText('verified', { exact: true })).toBeVisible()

	await section.getByRole('button', { name: 'Forge signature' }).click()
	await expect(section.getByText('rejected', { exact: true })).toBeVisible()
	await expect(section.getByRole('status')).toContainText('does not verify')
})

test('@smoke Mycelium probe computes APCA from OKLCH on /projetos', async ({ page }) => {
	await page.goto('/projetos/#mycelium')
	await ready(page)
	const probe = page.locator('#mycelium')
	await expect(probe.locator('[data-tier]')).toContainText(/\d/)
	const value = await probe.locator('[data-tier]').innerText()
	expect(Math.abs(Number.parseFloat(value))).toBeGreaterThan(0)
})

test('@smoke projects lens filters artifacts in place', async ({ page }) => {
	await page.goto('/projetos/')
	await ready(page)
	await page.getByRole('button', { name: 'Data & Infra' }).click()
	await expect(page.locator('#postgres-rls')).toBeVisible()
	await expect(page.locator('#magi')).toHaveCount(0)
})

test('@smoke Tufte essay navigation and language toggle swap the body', async ({ page }) => {
	await page.goto('/ensaios/')
	await ready(page)
	await page.getByRole('link', { name: /Modern Fire and the Interface as Contract/ }).first().click()
	await expect(page).toHaveURL(/\/ensaios\/fogo-moderno-interface-contrato\/?$/)
	await expect(page.locator('h1')).toHaveText('Modern Fire and the Interface as Contract')
	await expect(page.locator('.tufte__margin')).toBeVisible()

	await page.getByRole('button', { name: 'Language' }).click()
	await expect(page.locator('h1')).toHaveText('O Fogo Moderno e a Interface como Contrato')
})

test('@smoke mobile shell has no horizontal overflow and opens the menu', async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 })
	await page.goto('/')
	await ready(page)

	const overflow = await page.evaluate(
		() => document.documentElement.scrollWidth - window.innerWidth,
	)
	expect(overflow).toBeLessThanOrEqual(1)

	await page.getByRole('button', { name: 'Menu' }).click()
	await expect(page.locator('.mobile-nav')).toBeVisible()
	await expect(page.locator('.mobile-nav a', { hasText: 'Essays' })).toBeVisible()

	await page.screenshot({ path: 'test-results/forge-mobile.png', fullPage: true })
})

test('@smoke dossier PDF links exist and routes have zero console errors or forbidden terms', async ({
	page,
	request,
}) => {
	for (const href of [
		'/dossier/AlexandreConstancio_SoftwareBackendEngineer_EN.pdf',
		'/dossier/AlexandreConstancio_SoftwareBackendEngineer_PT.pdf',
		'/dossier/AlexandreConstancio_AISolutionsEngineer_EN.pdf',
		'/dossier/AlexandreConstancio_AISolutionsEngineer_PT.pdf',
		'/dossier/AlexandreConstancio_DataAnalyticsEngineer_EN.pdf',
		'/dossier/AlexandreConstancio_DataAnalyticsEngineer_PT.pdf',
	]) {
		const response = await request.get(href)
		expect(response.status()).toBe(200)
		expect(response.headers()['content-type']).toContain('pdf')
	}

	const errors: string[] = []
	page.on('console', (msg) => {
		if (msg.type() === 'error') errors.push(msg.text())
	})
	page.on('pageerror', (err) => errors.push(err.message))

	for (const route of ['/', '/projetos/', '/ensaios/']) {
		await page.goto(route)
		await ready(page)
		const body = await page.locator('body').innerText()
		expect(body).not.toMatch(/\b(vico|farol|bench|mente-mecanica|PRODUCAO)\b/i)
	}

	await page.goto('/')
	await expect(page.locator('main')).toContainText('UNIVESP')
	expect(errors).toEqual([])
})
