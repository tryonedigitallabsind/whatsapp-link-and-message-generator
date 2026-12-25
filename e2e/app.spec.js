const { test, expect } = require('@playwright/test');
let errors;
test.beforeEach(async ({ page }) => { errors = []; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); }); await page.goto('/'); });
test.afterEach(() => { expect(errors).toEqual([]); });
for (const width of [320, 390, 768, 1280]) test(`no sideways scroll at ${width}px`, async ({ page }) => {
  await page.setViewportSize({ width, height: 800 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
});

test('makes a link, saves a template, downloads QR', async ({ page }) => {
  await page.locator('#ph').fill('9876543210');
  await expect(page.locator('#lnk')).toHaveValue(/wa\.me\/919876543210/);
  await expect(page.locator('#qr svg')).toBeVisible();
  await page.locator('#lang').selectOption('bn');
  await expect(page.locator('#msg')).toHaveValue(/নমস্কার/);
  await page.locator('#msg').fill('My own message');
  await page.locator('#tname').fill('Mine');
  await page.locator('#saveTpl').click();
  await page.reload();
  await expect(page.locator('#tpl option', { hasText: 'Mine' })).toHaveCount(1);
  await page.locator('#ph').fill('9876543210');
  for (const [button, ext] of [['#dl', '.png'], ['#svg', '.svg']]) {
    const [file] = await Promise.all([page.waitForEvent('download'), page.locator(button).click()]);
    expect(file.suggestedFilename()).toContain(ext);
  }
});
