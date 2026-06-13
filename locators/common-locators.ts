import type { Locator, Page } from '@playwright/test';

export abstract class CommonLocators {
  protected constructor(protected readonly page: Page) {}

  protected initializeLocators(): void {}

  protected roleButtonName(name: string): Locator {
    return this.page.getByRole('button', { name, exact: true });
  }

  protected placeholder(placeholder: string): Locator {
    return this.page.getByPlaceholder(placeholder, { exact: true });
  }

  protected text(value: string): Locator {
    return this.page.getByText(value, { exact: true });
  }

  protected css(selector: string): Locator {
    return this.page.locator(selector);
  }
}
