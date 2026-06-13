import type { Locator, Page } from '@playwright/test';
import { CommonLocators } from '@locators/common-locators';
import { Constants } from '@utilities/constants';
import { TRANSLATIONS } from '@translations/translations';

export class InputFormLocators extends CommonLocators {
  form!: Locator;
  inputName!: Locator;
  inputEmail!: Locator;
  inputPassword!: Locator;
  inputCompany!: Locator;
  inputWebsite!: Locator;
  selectCountry!: Locator;
  inputCity!: Locator;
  inputAddressLine1!: Locator;
  inputAddressLine2!: Locator;
  inputState!: Locator;
  inputZipCode!: Locator;
  buttonSubmit!: Locator;
  successMessage!: Locator;

  constructor(page: Page) {
    super(page);
    this.initializeLocators();
  }

  protected initializeLocators(): void {
    super.initializeLocators();
    const text = TRANSLATIONS[Constants.LANGUAGE].inputForm;

    this.form = this.css('#seleniumform');
    this.inputName = this.placeholder(text.placeholders.name);
    this.inputEmail = this.placeholder(text.placeholders.email);
    this.inputPassword = this.placeholder(text.placeholders.password);
    this.inputCompany = this.placeholder(text.placeholders.company);
    this.inputWebsite = this.placeholder(text.placeholders.website);
    this.selectCountry = this.css('select[name="country"]');
    this.inputCity = this.placeholder(text.placeholders.city);
    this.inputAddressLine1 = this.placeholder(text.placeholders.addressLine1);
    this.inputAddressLine2 = this.placeholder(text.placeholders.addressLine2);
    this.inputState = this.placeholder(text.placeholders.state);
    this.inputZipCode = this.placeholder(text.placeholders.zipCode);
    this.buttonSubmit = this.roleButtonName(text.submitButton);
    this.successMessage = this.text(text.successMessage);
  }
}
