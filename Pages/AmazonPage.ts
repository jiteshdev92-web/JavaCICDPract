import { Page, Locator, expect } from '@playwright/test';

export class AmazonPage {
  readonly page: Page;
  readonly searchBox: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchBox = page.getByRole('searchbox', { name: /Search Amazon/i });
    this.searchButton = page.locator('#nav-search-submit-button');
  }

  async navigate() {
    await this.page.goto('https://amazon.in', { waitUntil: 'domcontentloaded' });
  }

  async searchProduct(productName: string) {
    await this.searchBox.waitFor({ state: 'visible' });
    await this.searchBox.fill(productName);
    await this.searchButton.click();
    await this.page.locator('[data-component-type="s-search-result"]').first().waitFor({ state: 'visible' });
  }

  async selectMobileAndAddToCart(brand: string, index: number = 0) {
    // Match brand name (for Apple, also match "iPhone") and exclude common accessories
    const brandRegex = brand.toLowerCase() === 'apple' ? /Apple|iPhone/i : new RegExp(brand, 'i');
    const accessoryRegex = /\b(Case|Cover|Back Cover|Charger|Adapter|Cable|Tempered Glass|Screen Protector|Earphones)\b/i;

    const matchingMobiles = this.page
      .locator('[data-component-type="s-search-result"]')
      .filter({ hasNotText: 'Sponsored' })
      .filter({ has: this.page.locator('h2', { hasText: brandRegex }) })
      .filter({ hasNot: this.page.locator('h2', { hasText: accessoryRegex }) });

    const targetPhone = matchingMobiles.nth(index).locator('h2').first();
    await targetPhone.waitFor({ state: 'visible' });

    const newPagePromise = this.page
      .context()
      .waitForEvent('page', { timeout: 4000 })
      .catch(() => null);

    await targetPhone.click();

    const newPage = await newPagePromise;
    const productPage = newPage ?? this.page;
    await productPage.waitForLoadState('domcontentloaded');

    // Scope strictly to the main Buy Box so we don't click an accessory's Add to Cart button
    const buyBoxAddToCart = productPage
      .locator('#desktop_qualifiedBuyBox, #qualifiedBuybox, #buybox')
      .locator('input[name="submit.addToCart"]:visible, #add-to-cart-button:visible')
      .first();

    // Fallback if Amazon uses an A/B layout without standard buybox wrapper IDs
    const addToCartBtn = (await buyBoxAddToCart.count()) > 0
      ? buyBoxAddToCart
      : productPage.locator('input[name="submit.addToCart"]:visible, #add-to-cart-button:visible').first();

    await addToCartBtn.waitFor({ state: 'visible', timeout: 10000 });
    await addToCartBtn.click();

    const confirmation = productPage
      .getByText(/Added to cart/i)
      .or(productPage.locator('#attach-sidesheet-view-cart-button'))
      .first();

    await expect(confirmation).toBeVisible({ timeout: 10000 });

    if (newPage) {
      await newPage.close();
    }
  }
}
