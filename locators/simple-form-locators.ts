import type { Locator, Page } from '@playwright/test';
import { CommonLocators } from '@locators/common-locators';
import { Constants } from '@utilities/constants';
import { TRANSLATIONS } from '@translations/translations';

export class SimpleFormLocators extends CommonLocators {
  inputMessage!: Locator;
  buttonGetCheckedValue!: Locator;
  outputMessage!: Locator;

  constructor(page: Page) {
    super(page);
    this.initializeLocators();
  }

  protected initializeLocators(): void {
    super.initializeLocators();
    const text = TRANSLATIONS[Constants.LANGUAGE].simpleForm;

    this.inputMessage = this.placeholder(text.messagePlaceholder);
    this.buttonGetCheckedValue = this.roleButtonName(text.submitButton);
    this.outputMessage = this.css('#message');
  }
}
