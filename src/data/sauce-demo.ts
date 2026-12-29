export const SauceUsers = {
  standard: 'standard_user',
  lockedOut: 'locked_out_user',
  glitch: 'performance_glitch_user',
  problem: 'problem_user',
  error: 'error_user',
  visual: 'visual_user',
} as const;

export const CheckoutCustomer = {
  firstName: 'Testing',
  lastName: 'Analyst',
  postalCode: '11111',
} as const;

// Accessible names of the header cart button ("1 items" is the app's own wording).
export const CartLink = {
  anyCount: /^Cart,/,
  empty: 'Cart, empty',
  oneItem: 'Cart, 1 items',
  twoItems: 'Cart, 2 items',
} as const;

export const InvalidData = {
  incorrectPassword: 'IncorrectPw',
} as const;

export const ErrorMsgs = {
  invalidUserPassword: 'Epic sadface: Username and password do not match any user in this service',
  userLockedOut: 'Epic sadface: Sorry, this user has been locked out.',
  usernameRequired: 'Epic sadface: Username is required',
  passwordRequired: 'Epic sadface: Password is required',
} as const;

export const TitlesHeaders = {
  mainTitle: 'Swag Labs',
  productHeader: 'Products',
  checkoutInfoHeader: 'Checkout: Your Information',
  checkoutOverviewHeader: 'Checkout: Overview',
  cartHeader: 'Your Cart',
  checkoutCompleteHeader: 'Checkout: Complete!',
  thankYouHeader: 'Thank you for your order!',
} as const;

export const SauceRoutes = {
  productsMainPage: /\/inventory\.html$/,
  loginPage: '/',
  cartPage: /\/cart\.html$/,
  checkoutInfoPage: /\/checkout-step-one\.html$/,
  checkoutOverviewPage: /\/checkout-step-two\.html$/,
  checkoutCompletePage: /\/checkout-complete\.html$/,
  inventory: '/inventory.html',
} as const;

export const SauceProducts = {
  backpack: 'Sauce Labs Backpack',
  bikeLight: 'Sauce Labs Bike Light',
} as const;

export const SauceSortOptions = {
  nameAToZ: 'az',
  nameZToA: 'za',
  priceLowToHigh: 'lohi',
  priceHighToLow: 'hilo',
} as const;

export const SauceBackPackPriceSummary = {
  itemTotal: 'Item total: $29.99',
  tax: 'Tax: $2.40',
  total: 'Total: $32.39',
} as const;

export const AuthStates = {
  standardUser: 'playwright/.auth/standard-user.json',
} as const;

export type CustomerInfo = {
  firstName: string;
  lastName: string;
  postalCode: string;
};

export const SauceInventory = {
  productCount: 6,
} as const;
