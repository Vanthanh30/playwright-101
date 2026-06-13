import { expect, type Locator, type Page } from '@playwright/test';

export class AssertHelper {
  constructor(private readonly page: Page) {}

  async assertPageHasURL(expectedURL: RegExp): Promise<void> {
    await expect(this.page).toHaveURL(expectedURL);
  }

  async assertElementCount(locator: Locator, count: number): Promise<void> {
    await expect(locator).toHaveCount(count);
  }

  async assertElementHasText(locator: Locator, expectedText: string): Promise<void> {
    await expect(locator).toHaveText(expectedText);
  }

  async assertElementHasValue(locator: Locator, expectedValue: string): Promise<void> {
    await expect(locator).toHaveValue(expectedValue);
  }

  async assertElementIsVisible(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible();
  }

  async assertElementValidationMessage(
    locator: Locator,
    expectedMessage: RegExp,
  ): Promise<void> {
    await expect
      .poll(() =>
        locator.evaluate((element: HTMLInputElement) => element.validationMessage),
      )
      .toMatch(expectedMessage);
  }
}
