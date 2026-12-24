//In Constant we can store all the fixed values/strings which we can use in our application.
// It will help us to avoid hardcoding the values in our code.
//for example: url's,   messages,   error messages, text  etc.

const ROUTES = {
  LOGIN: "/",
  INVENTORY: "/inventory.html",
  CART: "/cart.html",
  CHECKOUT: "/checkout-step-one.html",
  CHECKOUT_STEP_TWO: "/checkout-step-two.html",
  CHECKOUT_COMPLETE: "/checkout-complete.html",
};

const MESSAGES = {
  USERNAME_REQUIRED: "Epic sadface: Username is required",
  PASSWORD_REQUIRED: "Epic sadface: Password is required",
  WRONG_USERNAME_PASSWORD:
    "Epic sadface: Username and password do not match any user in this service",
  PRODUCTS: "Products",
  YOUR_CART: "Your Cart",
  CHECKOUT_INFO: "Checkout: Your Information",
  CHECKOUT_OVERVIEW: "Checkout: Overview",
  CHECKOUT_COMPLETE: "Checkout: Complete!",
  ORDER_PLACED: "Thank you for your order!",

  FIRSTNAME_REQUIRED: "Error: First Name is required",
  LASTNAME_REQUIRED: "Error: Last Name is required",
  ZIP_REQUIRED: "Error: Postal Code is required",
  CONFIRM_TEXT: "Your order has been dispatched, and will arrive just as fast as the pony can get there!",
};

const SUMMARYINFO = {
  PAYMENTINFO: "Payment Information:",
  CARD: "SauceCard #31337",
  SHIPINFO: "Shipping Information:",
  DELIVEY: "Free Pony Express Delivery!",
  TOTAL: "Price Total",
};

const OPTIONS = {
  ATOZ: "az",
  ZTOA: "za",
  LOWTOHIGH: "lohi",
  HIGHTOLOW: "hilo",
};


export { ROUTES, MESSAGES, SUMMARYINFO, OPTIONS };
