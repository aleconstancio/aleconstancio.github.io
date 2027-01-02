import { expect, test, type Page } from '@playwright/test'

async function useEnglish(page: Page): Promise<void> {
	await page.addInitScript(() => {
		window.localStorage.setItem('portfolio:lang', 'en')
	})
}

async function ready(page: Page): Promise<void> {
	await page.waitForFunction(() => document.documentElement.dataset.portfolioReady === 'true')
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

test('@smoke home renders the encyclopedic article, structured infobox, TOC, and no-dip transition contract', async ({ page }) => {
	await page.goto('/')
	await ready(page)

	await expect(page.locator('h1')).toHaveText('Alexandre Constancio')
	await expect(page.locator('main')).toContainText('Software & Data Engineer')
	await expect(page.locator('main')).toContainText('Domains')
	await expect(page.locator('main')).toContainText('Career')
	await expect(page.locator('main')).toContainText('Services & Consulting')
	await expect(page.locator('header nav a')).toHaveCount(3)
	await expect(page.locator('.lead-copy a[href="/projetos#cursus"]')).toHaveText('CURSUS')

	const infobox = page.locator('[data-portfolio-infobox]')
	await expect(infobox).toBeVisible()
	await expect(infobox).toContainText('Software & Data Engineer')
	await expect(infobox).toContainText('UNIVESP')
	await expect(infobox).toContainText('Software & Systems')
	await expect(infobox).toContainText('Data & Analytics')
	await expect(infobox).toContainText('Applied AI & Automation')

	await expect(page.locator('.toc a')).toHaveCount(7)
	await expect(page.locator('#essays .dir-row')).toHaveCount(5)
	await expect(page.locator('#references .ref-list li')).toHaveCount(4)
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')

	const stageName = await page.evaluate(() =>
		getComputedStyle(document.querySelector('#portfolio-stage') as HTMLElement).viewTransitionName,
	)
	expect(stageName).toBe('portfolio-stage')

	const namedElements = await page.evaluate(() =>
		Array.from(document.querySelectorAll('*'))
			.filter((el) => el !== document.documentElement && getComputedStyle(el).viewTransitionName !== 'none')
			.map((el) => el.id || el.tagName),
	)
	expect(namedElements).toEqual(['portfolio-stage'])

	const css = await transitionCss(page)
	expect(css).toMatch(/::view-transition-old\(portfolio-stage\)[^{]*\{[^}]*opacity:\s*1/)
	expect(css).toMatch(/::view-transition-old\(root\)[^{]*\{[^}]*opacity:\s*1/)
	expect(css).not.toContain('page-deck-exit')

	await page.screenshot({ path: 'test-results/portfolio-desktop.png', fullPage: true })
})

test('@smoke theme toggle switches between archival paper and deep obsidian mode', async ({ page }) => {
	await page.goto('/')
	await ready(page)
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')

	await page.getByRole('button', { name: 'Toggle light/dark theme' }).click()
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
	await page.screenshot({ path: 'test-results/portfolio-desktop-dark.png', fullPage: true })

	await page.reload()
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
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

	await page.keyboard.press('Control+k')
	await page.getByRole('dialog').getByRole('textbox').fill('Product Debt')
	await page.keyboard.press('Enter')
	await expect(page).toHaveURL(/\/ensaios\/product-debt-entropia\/?$/)
	await expect(page.locator('h1')).toContainText('Product Debt')

	await page.keyboard.press('Control+k')
	await page.getByRole('dialog').getByRole('textbox').fill('CURSUS')
	await page.keyboard.press('Enter')
	await expect(page).toHaveURL(/\/projetos\/?#cursus$/)
	await expect(page.locator('#cursus')).toBeVisible()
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
	await page.screenshot({ path: 'test-results/portfolio-projects.png', fullPage: true })
	const cursus = page.locator('#cursus')
	await expect(cursus).toContainText('CURSUS')
	await expect(cursus).toContainText('v0.1.0')
	await expect(cursus.locator('a[href="https://github.com/aleconstancio/cursus"]')).toBeVisible()
	await page.getByRole('button', { name: 'Data & Migrations' }).click()
	await expect(page.locator('#postgres-rls')).toBeVisible()
	await expect(page.locator('#erp-migration')).toBeVisible()
	await expect(page.locator('#magi')).toHaveCount(0)
	await expect(page.locator('#cursus')).toHaveCount(0)

	await expect
		.poll(async () =>
			page.evaluate(() =>
				Array.from(document.querySelectorAll('article[data-vt-id]')).every(
					(el) => (el as HTMLElement).style.viewTransitionName === '',
				),
			),
		)
		.toBe(true)

	await page.locator('#postgres-rls summary').click()
	await expect(page.locator('#postgres-rls details')).toHaveAttribute('open', '')
	await expect(page).toHaveURL(/#postgres-rls$/)
})

test('@smoke essay directory, axis filter, article mini-TOC, and language toggle work cleanly', async ({ page }) => {
	await page.goto('/ensaios/')
	await ready(page)
	await expect(page.locator('.directory .entry-row')).toHaveCount(10)
	await page.screenshot({ path: 'test-results/portfolio-essays.png', fullPage: true })

	await page.getByRole('button', { name: 'AI & Ethics' }).click()
	await expect(page.locator('.directory .entry-row')).toHaveCount(3)
	await page.getByRole('button', { name: 'All' }).click()
	await expect(page.locator('.directory .entry-row')).toHaveCount(10)

	await page.getByRole('link', { name: /The Interface as Cybernetic Contract/ }).first().click()
	await expect(page).toHaveURL(/\/ensaios\/fogo-moderno-interface-contrato\/?$/)
	await expect(page.locator('h1')).toHaveText('The Interface as Cybernetic Contract')
	await expect(page.locator('.tufte__margin .infobox')).toBeVisible()
	await expect(page.locator('.margin-toc a').first()).toBeVisible()

	await page.getByRole('button', { name: 'Language' }).click()
	await expect(page.locator('h1')).toHaveText('A Interface como Contrato Cibernético')
})

test('@smoke mobile shell has bottom navbar, zero horizontal overflow at 390px and 320px, and opens menu', async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 })
	await page.goto('/')
	await ready(page)

	const overflow390 = await page.evaluate(
		() => document.documentElement.scrollWidth - window.innerWidth,
	)
	expect(overflow390).toBeLessThanOrEqual(1)

	const dock = page.locator('.mobile-dock')
	await expect(dock).toBeVisible()
	await expect(dock.locator('a', { hasText: 'Essays' })).toBeVisible()
	const dockBox = await dock.boundingBox()
	expect(dockBox).not.toBeNull()
	expect(Math.round(dockBox!.y + dockBox!.height)).toBe(844)

	await page.screenshot({ path: 'test-results/portfolio-mobile.png', fullPage: false })

	await dock.getByRole('button', { name: 'Menu' }).click()
	await expect(page.locator('.mobile-nav')).toBeVisible()

	await page.setViewportSize({ width: 320, height: 640 })
	const overflow320 = await page.evaluate(() => ({
		scrollDelta: document.documentElement.scrollWidth - window.innerWidth,
		clippedControls: Array.from(document.querySelectorAll('.topbar button, .mobile-dock a, .mobile-dock button'))
			.filter((el) => {
				const style = getComputedStyle(el)
				if (style.display === 'none' || style.visibility === 'hidden') return false
				const rect = el.getBoundingClientRect()
				return rect.width > 0 && (rect.left < -1 || rect.right > window.innerWidth + 1)
			}).length,
	}))
	expect(overflow320.scrollDelta).toBeLessThanOrEqual(1)
	expect(overflow320.clippedControls).toBe(0)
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
		expect(body).not.toContain('Three.js')
	}

	await page.goto('/')
	await expect(page.locator('main')).toContainText('UNIVESP')
	expect(errors).toEqual([])
})

test('@smoke legacy routes expose canonical, noindex, refresh, and fallback links', async ({ request }) => {
	const redirects = [
		['/work/', '/projetos/', 'Sistemas & Artefatos'],
		['/modules/', '/projetos/', 'Módulos'],
		['/writing/', '/ensaios/', 'Ensaios & Notas Técnicas'],
		['/writing/fogo-moderno-interface-contrato/', '/ensaios/fogo-moderno-interface-contrato/', 'A Interface como Contrato Cibernético'],
		['/dossier/', '/', 'Dossiê — Alexandre Constancio'],
	] as const

	for (const [route, destination, title] of redirects) {
		const response = await request.get(route)
		expect(response.status()).toBe(200)
		const html = await response.text()
		expect(html).toMatch(
			new RegExp(`<title>[^<]*${title.replace(/&/g, '&amp;').replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[^<]*</title>`),
		)
		expect(html).toContain('name="robots" content="noindex, follow"')
		expect(html).toContain(`rel="canonical" href="https://aleconstancio.github.io${destination}"`)
		expect(html).toContain(`http-equiv="refresh" content="0;url=${destination}"`)
		expect(html).toContain(`<a href="${destination}">`)
		expect((html.match(/rel="canonical"/g) ?? []).length).toBe(1)
	}
})

test('@smoke sitemap keeps canonical pages and all ten essays without legacy routes', async ({ request }) => {
	const sitemap = await (await request.get('/sitemap.xml')).text()
	expect((sitemap.match(/<url>/g) ?? []).length).toBe(13)
	for (const path of ['/', '/projetos/', '/ensaios/']) {
		expect(sitemap).toContain(`<loc>https://aleconstancio.github.io${path}</loc>`)
	}
	expect(sitemap).not.toMatch(/\/(work|modules|writing|dossier)\//)

	const rss = await request.get('/rss.xml')
	expect(rss.status()).toBe(200)
	const rssBody = await rss.text()
	expect((rssBody.match(/<item>/g) ?? []).length).toBe(10)
})
