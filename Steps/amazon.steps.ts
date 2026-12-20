import { createBdd } from 'playwright-bdd';
import { test } from './fixtures';

const { Given, When, Then } = createBdd(test);

Given('the user navigates to Amazon', async ({ amazonPage }) => {
  await amazonPage.navigate();
});

When('the user searches for {string}', async ({ amazonPage }, product: string) => {
  await amazonPage.searchProduct(product);
});

When('the user selects the first {string} mobile and clicks Add to Cart', async ({ amazonPage }, brand: string) => {
  await amazonPage.selectMobileAndAddToCart(brand, 0);
});

Then('the product should be added to the cart successfully', async () => {
  // Assertion handled inside selectMobileAndAddToCart()
});
