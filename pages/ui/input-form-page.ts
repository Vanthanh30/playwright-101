import type { Page } from '@playwright/test';
import { InputFormLocators } from '@locators/input-form-locators';
import type { ContactForm } from '@models/contact-form';
import { CommonPage } from '@pages/common-page';
import { AssertHelper } from '@utilities/assert-helper';
import { Constants } from '@utilities/constants';
import { step } from '@utilities/logging';
import { TRANSLATIONS } from '@translations/translations';

export class InputFormPage extends InputFormLocators {
  private readonly commonPage: CommonPage;
  private readonly assertHelper: AssertHelper;

  constructor(page: Page) {
    super(page);
    this.commonPage = new CommonPage(page);
    this.assertHelper = new AssertHelper(page);
  }

  @step('Submit the empty input form')
  async submitEmptyForm(): Promise<void> {
    await this.commonPage.waitForJQueryEventHandler(this.form, 'submit');
    await this.commonPage.click(this.buttonSubmit);
  }

  @step('Verify required field validation')
  async verifyRequiredFieldValidation(): Promise<void> {
    const expectedMessage =
      TRANSLATIONS[Constants.LANGUAGE].inputForm.requiredFieldMessage;
    await this.assertHelper.assertElementValidationMessage(
      this.inputName,
      expectedMessage,
    );
  }

  @step('Complete the input form')
  async completeForm(form: ContactForm): Promise<void> {
    await this.commonPage.fill(this.inputName, form.name);
    await this.commonPage.fill(this.inputEmail, form.email);
    await this.commonPage.fill(this.inputPassword, form.password);
    await this.commonPage.fill(this.inputCompany, form.company);
    await this.commonPage.fill(this.inputWebsite, form.website);
    await this.commonPage.selectOptionByLabel(this.selectCountry, form.country);
    await this.commonPage.fill(this.inputCity, form.city);
    await this.commonPage.fill(this.inputAddressLine1, form.addressLine1);
    await this.commonPage.fill(this.inputAddressLine2, form.addressLine2);
    await this.commonPage.fill(this.inputState, form.state);
    await this.commonPage.fill(this.inputZipCode, form.zipCode);
  }

  @step('Submit the completed input form')
  async submitCompletedForm(): Promise<void> {
    await this.commonPage.click(this.buttonSubmit);
  }

  @step('Verify contact form submission succeeds')
  async verifySubmissionSuccess(): Promise<void> {
    await this.assertHelper.assertElementIsVisible(this.successMessage);
  }
}
