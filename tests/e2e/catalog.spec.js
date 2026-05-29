import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Catálogo E2E', () => {
  test('exibe listagem paginada de produtos', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Catálogo de Produtos' })).toBeVisible();
    await expect(page.getByRole('list', { name: 'Lista de produtos' })).toBeVisible({ timeout: 15_000 });
    const cards = page.locator('.product-card');
    await expect(cards.first()).toBeVisible();
    expect(await cards.count()).toBeGreaterThanOrEqual(1);
  });

  test('filtra produtos por categoria', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('.product-card', { timeout: 15_000 });
    await page.getByLabel('Filtrar por categoria').selectOption('moda');
    await page.getByRole('button', { name: 'Aplicar filtros' }).click();
    await expect(page.getByText(/produto\(s\)/)).toBeVisible();
    await expect(page.locator('.badge--category', { hasText: 'moda' }).first()).toBeVisible();
  });

  test('navega entre páginas', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('.product-card', { timeout: 15_000 });
    const next = page.getByRole('button', { name: 'Próxima página' });
    if (await next.isEnabled()) {
      await next.click();
      await expect(page.getByText(/página 2 de/)).toBeVisible();
    }
  });

  test('não possui violações críticas de acessibilidade (axe)', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('.product-card', { timeout: 15_000 });
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
});
