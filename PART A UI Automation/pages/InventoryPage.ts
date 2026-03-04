import { Locator, Page } from '@playwright/test';

export class InventoryPage {
  private readonly page: Page;
  readonly sortDropdown: Locator;
  readonly productPrices: Locator;
  readonly cartIcon: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.productPrices = page.locator('.inventory_item_price');
    this.cartIcon = page.locator('[data-test="shopping-cart-link"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

  async selectSortOption(value: string): Promise<void> {
    await this.sortDropdown.selectOption(value);
  }

  async getProductPrices(): Promise<number[]> {
    const pricesText = await this.productPrices.allTextContents();
    return pricesText.map((price) => Number(price.replace('$', '')));
  }

  async addProductToCart(productName: string): Promise<void> {
    const productCard = this.page
      .locator('.inventory_item')
      .filter({ has: this.page.locator('.inventory_item_name', { hasText: productName }) });
    await productCard.getByRole('button', { name: 'Add to cart' }).click();
  }

  async addProductsToCart(productNames: string[]): Promise<void> {
    for (const name of productNames) {
      await this.addProductToCart(name);
    }
  }

  async getCartBadgeCount(): Promise<number> {
    if ((await this.cartBadge.count()) === 0) {
      return 0;
    }
    return Number((await this.cartBadge.textContent())?.trim() ?? '0');
  }

  async openCart(): Promise<void> {
    await this.cartIcon.click();
  }
}
