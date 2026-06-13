import type { Locator, Page } from '@playwright/test';
import { CommonLocators } from '@locators/common-locators';
import { Constants } from '@utilities/constants';
import { TRANSLATIONS } from '@translations/translations';

export class PlaygroundHomeLocators extends CommonLocators {
  linkSimpleFormDemo!: Locator;
  linkDragDropSliders!: Locator;
  linkInputFormSubmit!: Locator;

  constructor(page: Page) {
    super(page);
    this.initializeLocators();
  }

  protected initializeLocators(): void {
    super.initializeLocators();
    const text = TRANSLATIONS[Constants.LANGUAGE].navigation;

    this.linkSimpleFormDemo = this.text(text.simpleFormDemo);
    this.linkDragDropSliders = this.text(text.dragDropSliders);
    this.linkInputFormSubmit = this.text(text.inputFormSubmit);
  }
}
