import type { Page } from '@playwright/test';
import { SliderLocators } from '@locators/slider-locators';
import { CommonPage } from '@pages/common-page';
import { AssertHelper } from '@utilities/assert-helper';
import { step } from '@utilities/logging';

export class SliderPage extends SliderLocators {
  private readonly commonPage: CommonPage;
  private readonly assertHelper: AssertHelper;

  constructor(page: Page) {
    super(page);
    this.commonPage = new CommonPage(page);
    this.assertHelper = new AssertHelper(page);
  }

  @step('Verify the slider with the requested default value exists')
  async verifyDefaultSliderExists(): Promise<void> {
    await this.assertHelper.assertElementCount(this.defaultValueSlider, 1);
  }

  @step('Drag the slider to the target value')
  async dragTo(targetValue: number): Promise<void> {
    await this.commonPage.dragRangeSlider(this.defaultValueSlider, targetValue);
  }

  @step('Verify the slider target value')
  async verifyValue(targetValue: number): Promise<void> {
    const expectedValue = String(targetValue);
    await this.assertHelper.assertElementHasValue(
      this.defaultValueSlider,
      expectedValue,
    );
    await this.assertHelper.assertElementHasText(this.successOutput, expectedValue);
  }
}
