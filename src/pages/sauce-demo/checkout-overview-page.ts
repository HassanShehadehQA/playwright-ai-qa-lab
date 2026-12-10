import { expect, type Locator, type Page } from '@playwright/test';
import { SauceRoutes, TitlesHeaders } from '../../data/sauce-demo';
import { Header } from '../../components/sauce-demo/header';

const toCents = (label: string | null): number => {
  const amount = label?.split('$')[1];
  if (amount === undefined) {
    throw new Error(`No dollar amount found in "${label ?? '<no text>'}"`);
  }
  return Math.round(Number(amount) * 100);
};

export class CheckoutOverviewPage {
  readonly header: Header;
  readonly title: Locator;
  readonly subTotal: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly finishButton: Locator;

  constructor(private readonly page: Page) {
    this.header = new Header(page);
    this.title = page.getByTestId('title'); // title is a <span>, no heading role
    this.subTotal = page.getByTestId('subtotal-label');
    this.taxLabel = page.getByTestId('tax-label');
    this.totalLabel = page.getByTestId('total-label');
    this.finishButton = page.getByRole('button', { name: 'Finish' });
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(SauceRoutes.checkoutOverviewPage);
    await expect(this.page).toHaveTitle(TitlesHeaders.mainTitle);
    await expect(this.title).toHaveText(TitlesHeaders.checkoutOverviewHeader);
  }

  async readPriceSummary() {
    return {
      subTotal: toCents(await this.subTotal.textContent()),
      tax: toCents(await this.taxLabel.textContent()),
      total: toCents(await this.totalLabel.textContent()),
    };
  }

  async finish() {
    await this.finishButton.click();
  }
}
