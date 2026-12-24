import { test as base, expect } from "@playwright/test";
import { Login } from "../Pages/SauceDemopages/LoginPage.js";
import { env } from "../Config/env.config.js";
import { ROUTES } from "../utils/constant.js";
import { Inventory } from "../Pages/SauceDemopages/InventoryPage.js";
import { Cart } from "../Pages/SauceDemopages/CartPage.js";
import { Checkout } from "../Pages/SauceDemopages/CheckoutPage.js";

const test = base.extend({
  login: async ({ page }, use) => {
    await use(new Login(page));
  },

  inventory: async ({ page }, use) => {
    const inventory = new Inventory(page);
    await use(inventory);
  },
  cart: async ({ page }, use) => {
    const cart = new Cart(page);
    await use(cart);
  },
  checkout: async ({ page }, use) => {
    const checkout = new Checkout(page);
    await use(checkout);
  },


  loginpage: async ({ page }, use) => {
    const login = new Login(page);
    await login.openurl();
    await login.creditional(env.username.standard, env.password);
    await login.loginclick();
    await expect(page).toHaveURL(ROUTES.INVENTORY);

    await use(page);
  },
});

export { test, expect };
