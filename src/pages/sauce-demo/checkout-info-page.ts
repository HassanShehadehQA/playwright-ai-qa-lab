import { expect, type Locator, type Page } from '@playwright/test';
import { type CustomerInfo, SauceRoutes, TitlesHeaders } from '../../data/sauce-demo';
import { Header } from '../../components/sauce-demo/header';

export class CheckoutInfoPage {
  readonly header: Header;
  readonly title: Locator;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueButton: Locator;

  constructor(private readonly page: Page) {
    this.header = new Header(page);
    this.title = page.getByTestId('title'); // title is a <span>, no heading role
    this.firstName = page.getByLabel('First Name');
    this.lastName = page.getByLabel('Last Name');
    this.postalCode = page.getByLabel('Zip/Postal Code');
    this.continueButton = page.getByRole('button', { name: 'Continue' });
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(SauceRoutes.checkoutInfoPage);
    await expect(this.page).toHaveTitle(TitlesHeaders.mainTitle);
    await expect(this.title).toHaveText(TitlesHeaders.checkoutInfoHeader);
  }

  async fillInfo(customer: CustomerInfo) {
    await this.firstName.fill(customer.firstName);
    await this.lastName.fill(customer.lastName);
    await this.postalCode.fill(customer.postalCode);
  }

  async continue() {
    await this.continueButton.click();
  }
}
