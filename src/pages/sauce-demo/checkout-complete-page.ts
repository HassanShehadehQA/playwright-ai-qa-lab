import { expect, type Locator, type Page } from '@playwright/test';
import { SauceRoutes, TitlesHeaders } from '../../data/sauce-demo';
import { Header } from '../../components/sauce-demo/header';

export class CheckoutCompletePage {
  readonly header: Header;
  readonly title: Locator;
  readonly confirmationHeading: Locator;

  constructor(private readonly page: Page) {
    this.header = new Header(page);
    this.title = page.getByTestId('title'); // title is a <span>, no heading role
    this.confirmationHeading = page.getByRole('heading', {
      name: TitlesHeaders.thankYouHeader,
    });
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(SauceRoutes.checkoutCompletePage);
    await expect(this.page).toHaveTitle(TitlesHeaders.mainTitle);
    await expect(this.title).toHaveText(TitlesHeaders.checkoutCompleteHeader);
  }
}
