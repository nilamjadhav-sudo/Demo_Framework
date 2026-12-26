import { test as base, expect } from "@playwright/test";
import { env } from "../Config/env.config.js";
import { InventoryPage } from "../pages/InventoryPage.js";
import CartPage from "../pages/CartPage.js";

class LoginPage {
  constructor(page) {
    this.page = page;
  }

  async open() {
    await this.page.goto(env.baseUrl);
  }

  async login(username, password) {
    await this.page.locator('[data-test="username"]').fill(username);
    await this.page.locator('[data-test="password"]').fill(password);
    await this.page.locator('[data-test="login-button"]').click();
  }
}

export const test = base.extend({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  loggedInPage: async ({ page }, use) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login(env.username.standard, env.password);
    await expect(page).toHaveURL(/inventory\.html$/);
    await use(page);
  },

  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },

  CartPage: async ({ page }, use) => {
    await use(new (CartPage)(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new (CartPage)(page));
  },
  
});
 
test.afterEach(async ({ page }, testInfo) => {
  if (testInfo.status !== testInfo.expectedStatus) {
    // i.e. the test failed
    const screenshot = await page.screenshot({ fullPage: true });
    await testInfo.attach("failure-screenshot", {
      body: screenshot,
      contentType: "image/png",
    });
  }
});

export { expect };
