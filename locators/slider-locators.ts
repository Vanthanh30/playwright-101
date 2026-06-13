import type { Locator, Page } from '@playwright/test';
import { CommonLocators } from '@locators/common-locators';
import { Constants } from '@utilities/constants';

export class SliderLocators extends CommonLocators {
  defaultValueSlider!: Locator;
  successOutput!: Locator;

  constructor(page: Page) {
    super(page);
    this.initializeLocators();
  }

  protected initializeLocators(): void {
    super.initializeLocators();
    this.defaultValueSlider = this.css(
      `input[type="range"][value="${Constants.SLIDER.defaultValue}"]`,
    );
    this.successOutput = this.css('#rangeSuccess');
  }
}
