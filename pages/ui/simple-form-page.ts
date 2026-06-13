import type { Page } from '@playwright/test';
import { SimpleFormLocators } from '@locators/simple-form-locators';
import { CommonPage } from '@pages/common-page';
import { AssertHelper } from '@utilities/assert-helper';
import { step } from '@utilities/logging';

export class SimpleFormPage extends SimpleFormLocators {
  private readonly commonPage: CommonPage;
  private readonly assertHelper: AssertHelper;

  constructor(page: Page) {
    super(page);
    this.commonPage = new CommonPage(page);
    this.assertHelper = new AssertHelper(page);
  }

  @step('Submit a message in Simple Form Demo')
  async submitMessage(message: string): Promise<void> {
    await this.commonPage.waitForJQueryEventHandler(
      this.buttonGetCheckedValue,
      'click',
    );
    await this.commonPage.fill(this.inputMessage, message);
    await this.commonPage.click(this.buttonGetCheckedValue);
  }

  @step('Verify the submitted message')
  async verifyMessage(message: string): Promise<void> {
    await this.assertHelper.assertElementHasText(this.outputMessage, message);
  }
}
