import { expect, test, type Page } from '@playwright/test';

const ready = (page: Page) =>
  page.waitForFunction(() => document.documentElement.dataset.ready === '1', undefined, { timeout: 15_000 });

const routes = [
  '/',
  '/collections/new-arrivals/',
  '/collections/coats/',
  '/products/the-belted-trench/',
  '/search/',
  '/bag/',
  '/checkout/',
  '/about/',
  '/contact/',
  '/shipping-returns/',
  '/privacy/',
  '/terms/',
  '/credits/',
];

test('homepage loads with the hero and six pieces, no console errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/');
  await ready(page);

  await expect(page.locator('h1')).toHaveText(/Womenswear, cut in Copenhagen/);
  await expect(page.locator('#new .tile')).toHaveCount(6);
  await expect(page.locator('#new .tile').first()).toBeVisible();
  expect(errors).toEqual([]);
});

test('header navigation reaches the coats collection', async ({ page }) => {
  await page.goto('/');
  await ready(page);

  await page.locator('.nav__links a.nav__link', { hasText: 'Coats' }).click();
  await expect(page).toHaveURL(/\/collections\/coats\/?$/);
  await expect(page.locator('h1')).toContainText('Coats');
  await ready(page);
  await expect(page.locator('.product-grid a.tile')).toHaveCount(2);
});

test('collection filters and sort change the visible pieces', async ({ page }) => {
  await page.goto('/collections/new-arrivals/');
  await ready(page);

  await expect(page.locator('.toolbar__count')).toHaveText('8 pieces');

  await page.locator('.filter-open').click();
  const sheet = page.locator('dialog.sheet');
  await expect(sheet).toBeVisible();
  await sheet.locator('button.chip', { hasText: 'Coats' }).click();
  await sheet.locator('.sheet__close').click();
  await expect(page.locator('.toolbar__count')).toHaveText('2 pieces');
  await expect(page.locator('.product-grid a.tile')).toHaveCount(2);

  await page.locator('.filter-summary .filter-reset').click();
  await expect(page.locator('.toolbar__count')).toHaveText('8 pieces');

  const sort = page.locator('.toolbar__sort select');
  await sort.selectOption('price-asc');
  await expect(page.locator('.product-grid a.tile').first()).toContainText('€260');
  await sort.selectOption('price-desc');
  await expect(page.locator('.product-grid a.tile').first()).toContainText('€690');
});

test('a product card opens its product page', async ({ page }) => {
  await page.goto('/collections/new-arrivals/');
  await ready(page);

  const first = page.locator('.product-grid a.tile').first();
  const name = (await first.locator('h3').innerText()).trim();
  await first.click();

  await expect(page).toHaveURL(/\/products\/[a-z-]+\/?$/);
  await expect(page.locator('h1')).toHaveText(name);
});

test('product page requires a size and updates the bag', async ({ page }) => {
  await page.goto('/products/the-belted-trench/');
  await ready(page);

  await page.locator('.buy__add').click();
  await expect(page.locator('.buy__status')).toContainText('Choose a size first.');

  await page.locator('.sizes button:not([disabled])').first().click();
  await page.locator('.buy__add').click();
  await expect(page.locator('.buy__status')).toContainText('added to the bag');
  await expect(page.locator('.nav__bag')).toHaveText('Bag (1)');

  await page.locator('.nav__bag').click();
  const bag = page.locator('dialog.bag');
  await expect(bag).toBeVisible();
  await expect(bag.locator('.bag__line')).toHaveCount(1);
  await expect(bag.locator('.bag__total strong')).toHaveText('€590');

  await bag.getByRole('button', { name: 'One more' }).click();
  await expect(bag.locator('.bag__total strong')).toHaveText('€1,180');
});

test('bag page updates quantity, removes the line and shows the empty state', async ({ page }) => {
  await page.goto('/products/the-belted-trench/');
  await ready(page);
  await page.locator('.sizes button:not([disabled])').first().click();
  await page.locator('.buy__add').click();
  await expect(page.locator('.nav__bag')).toHaveText('Bag (1)');

  await page.goto('/bag/');
  await ready(page);
  const bagPage = page.locator('.bag-page');
  await expect(bagPage.locator('.bag__line')).toHaveCount(1);
  await expect(bagPage.locator('.bag__total strong')).toHaveText('€590');

  await bagPage.getByRole('button', { name: 'One more' }).click();
  await expect(bagPage.locator('.bag__total strong')).toHaveText('€1,180');

  await bagPage.locator('.bag__remove', { hasText: 'Remove' }).click();
  await expect(page.locator('.note')).toContainText('The bag is empty');
  await expect(page.locator('.nav__bag')).toHaveText('Bag (0)');
});

test('search returns matches and a no-results state', async ({ page }) => {
  await page.goto('/search/');
  await ready(page);

  await page.locator('#q').fill('wool');
  await page.locator('#q').press('Enter');
  await expect(page.locator('.search-status')).toContainText('pieces for “wool”');
  await expect(page.locator('.product-grid a.tile').first()).toBeVisible();

  await page.locator('#q').fill('zebra');
  await page.locator('#q').press('Enter');
  await expect(page.locator('.note h2')).toContainText('Nothing matches “zebra”');
  await page.locator('.note button', { hasText: 'Start again' }).click();
  await expect(page.locator('.search-idle')).toBeVisible();
});

test('newsletter validates the address and hands off to the mail app', async ({ page }) => {
  await page.goto('/');
  await ready(page);

  const form = page.locator('form.news');
  await form.locator('input[name="email"]').fill('not-an-email');
  await form.locator('button[type="submit"]').click();
  await expect(form.locator('.news__status')).toContainText('Write an email address');

  await form.locator('input[name="email"]').fill('reader@example.com');
  await form.locator('button[type="submit"]').click({ noWaitAfter: true });
  await expect(form.locator('.news__status')).toContainText('Opening your mail app');
});

test('the mobile menu opens, traps nothing and closes with Escape', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await ready(page);

  const toggle = page.locator('.nav__toggle');
  await expect(toggle).toBeVisible();
  await toggle.click();
  await expect(page.locator('.nav')).toHaveClass(/is-open/);
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');

  await page.keyboard.press('Escape');
  await expect(page.locator('.nav')).not.toHaveClass(/is-open/);
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle).toBeFocused();
});

test('checkout is labelled a demonstration and validates the address', async ({ page }) => {
  await page.goto('/products/the-belted-trench/');
  await ready(page);
  await page.locator('.sizes button:not([disabled])').first().click();
  await page.locator('.buy__add').click();
  await page.goto('/checkout/');
  await ready(page);

  await expect(page.locator('h1')).toContainText('Demonstration only.');
  await expect(page.locator('input[autocomplete="cc-number"]')).toHaveCount(0);

  await page.locator('.form--checkout button[type="submit"]').click();
  await expect(page.locator('.form__status')).toContainText('Check the marked fields.');
  await expect(page.locator('#c-name')).toBeFocused();

  await page.locator('#c-name').fill('Ada Lovelace');
  await page.locator('#c-email').fill('ada@example.com');
  await page.locator('#c-address').fill('12 Vesterbrogade');
  await page.locator('#c-postcode').fill('1620');
  await page.locator('#c-city').fill('Copenhagen');
  await page.locator('#c-country').fill('Denmark');
  await page.locator('.form--checkout button[type="submit"]').click();
  await expect(page.locator('.form__status')).toContainText('Demonstration checkout');
});

test('contact form focuses the first invalid field', async ({ page }) => {
  await page.goto('/contact/');
  await ready(page);
  await page.locator('.form--contact button[type="submit"]').click();
  await expect(page.locator('#k-name')).toBeFocused();
});

test('every route fits the phone width', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const route of routes) {
    await page.goto(route);
    await ready(page);
    const layout = await page.evaluate(() => {
      const width = window.innerWidth;
      const overflow = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) - width;
      const elements = [...document.querySelectorAll('body *')]
        .map((element) => {
          const rect = element.getBoundingClientRect();
          return {
            tag: element.tagName.toLowerCase(),
            className: typeof element.className === 'string' ? element.className : '',
            right: Math.round(rect.right),
            width: Math.round(rect.width),
            scrollWidth: element.scrollWidth,
            clientWidth: element.clientWidth,
          };
        })
        .filter((element) => element.right > width + 1 || element.scrollWidth > element.clientWidth + 1)
        .slice(0, 8);
      return { overflow, elements };
    });
    expect(layout.overflow, `${route} overflows by ${layout.overflow}px: ${JSON.stringify(layout.elements)}`).toBeLessThanOrEqual(1);
  }
});

test('the page stays usable under reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/');
  await ready(page);
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('#new .tile').first()).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('.nav__toggle').click();
  await expect(page.locator('.nav')).toHaveClass(/is-open/);
  expect(errors).toEqual([]);
});

test('the skip link is first in the tab order and lands on main', async ({ page }) => {
  await page.goto('/');
  await ready(page);

  await page.keyboard.press('Tab');
  const skip = page.locator('a.skip-link');
  await expect(skip).toBeFocused();
  const outline = await skip.evaluate((element) => getComputedStyle(element).outlineStyle);
  expect(outline).not.toBe('none');

  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main$/);
  await expect(page.locator('#main')).toBeVisible();
});
