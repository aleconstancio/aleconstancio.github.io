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

test('@smoke home renders the shell and the no-dip transition contract', async ({ page }) => {
	await page.goto('/')

	await expect(page.locator('h1')).toContainText('Alexandre Constancio')
	await expect(page.getByRole('link', { name: 'Alexandre Constancio' }).first()).toBeVisible()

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

test('@smoke command palette navigates with the keyboard', async ({ page }) => {
	await page.goto('/')
	await ready(page)
	await page.keyboard.press('Control+k')

	const dialog = page.getByRole('dialog')
	await expect(dialog).toBeVisible()
	await page.getByRole('textbox').fill('Probat')
	await page.keyboard.press('Enter')

	await expect(page).toHaveURL(/\/modules\/?#probat$/)
	await expect(page.locator('#probat')).toBeVisible()
})

test('@smoke Probat sandbox fails stale approvals and verifies a signed bundle', async ({ page }) => {
	await page.goto('/modules/')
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

test('@smoke Mycelium probe computes APCA from OKLCH', async ({ page }) => {
	await page.goto('/modules/#mycelium')
	await ready(page)
	const probe = page.locator('#mycelium')
	await expect(probe.locator('[data-tier]')).toContainText(/\d/)
	const value = await probe.locator('[data-tier]').innerText()
	expect(Math.abs(Number.parseFloat(value))).toBeGreaterThan(0)
})

test('@smoke essay client navigation and language toggle swap the body', async ({ page }) => {
	await page.goto('/writing/')
	await ready(page)
	await page.getByRole('link', { name: /Modern Fire and the Interface as Contract/ }).first().click()
	await expect(page).toHaveURL(/\/writing\/fogo-moderno-interface-contrato\/?$/)
	await expect(page.locator('h1')).toHaveText('Modern Fire and the Interface as Contract')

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
	await expect(page.locator('.mobile-nav a', { hasText: 'Writing' })).toBeVisible()

	await page.screenshot({ path: 'test-results/forge-mobile.png', fullPage: true })
})

test('@smoke keyboard focus reaches the skip link and the graph controls', async ({ page }) => {
	await page.goto('/')
	await ready(page)
	await page.keyboard.press('Tab')
	const skip = page.getByRole('link', { name: 'Skip to content' })
	await expect(skip).toBeFocused()
	await page.keyboard.press('Enter')
	await expect(page.locator('#forge-stage')).toBeFocused()

	await page.goto('/writing/')
	await ready(page)
	const graph = page.locator('[data-lattice]')
	await graph.scrollIntoViewIfNeeded()
	await page.getByRole('button', { name: 'Zoom in' }).click()
	await expect(graph).toHaveAttribute('data-zoom', /1\.[0-9]+/)
	await page.getByRole('button', { name: 'Fit to view' }).click()
	await expect(graph).toHaveAttribute('data-zoom', '1')
})

test('@smoke role lens changes the emphasised track record', async ({ page }) => {
	await page.goto('/')
	await ready(page)
	const lens = page.getByRole('combobox', { name: 'Role lens' })
	await lens.selectOption('data')
	await expect(page.locator('.focus-bar__thesis')).toContainText('100+ SQL Server ERP migrations')
	await expect(page.locator('.field__company').first()).toHaveText('EasyDental')
})

test('@smoke dossier PDF links exist', async ({ page, request }) => {
	await page.goto('/dossier/')
	for (const href of [
		'/dossier/AlexandreConstancio_AISolutionsEngineer_EN.pdf',
		'/dossier/AlexandreConstancio_AISolutionsEngineer_PT.pdf',
		'/dossier/AlexandreConstancio_DataAnalyticsEngineer_EN.pdf',
		'/dossier/AlexandreConstancio_DataAnalyticsEngineer_PT.pdf',
	]) {
		const response = await request.get(href)
		expect(response.status()).toBe(200)
		expect(response.headers()['content-type']).toContain('pdf')
	}
})

test('@smoke routes render Three.js core, grounded UNIVESP content, and zero console errors', async ({ page }) => {
	const errors: string[] = []
	page.on('console', (msg) => {
		if (msg.type() === 'error') errors.push(msg.text())
	})
	page.on('pageerror', (err) => errors.push(err.message))

	for (const route of ['/', '/work/', '/modules/', '/writing/', '/dossier/']) {
		await page.goto(route)
		await ready(page)
		await expect(page.locator('[data-forge-core]')).toBeAttached()
		const body = await page.locator('body').innerText()
		expect(body).not.toMatch(/\b(vico|farol|bench|mente-mecanica)\b/i)
	}

	await page.goto('/work/')
	await expect(page.locator('main')).toContainText('UNIVESP')
	await page.goto('/dossier/')
	await expect(page.locator('main')).toContainText('UNIVESP')
	expect(errors).toEqual([])
})
