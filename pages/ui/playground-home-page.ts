import type { Page } from '@playwright/test';
import { PlaygroundHomeLocators } from '@locators/playground-home-locators';
import { CommonPage } from '@pages/common-page';
import { AssertHelper } from '@utilities/assert-helper';
import { Constants } from '@utilities/constants';
import { step } from '@utilities/logging';

export class PlaygroundHomePage extends PlaygroundHomeLocators {
  private readonly commonPage: CommonPage;
  private readonly assertHelper: AssertHelper;

  constructor(page: Page) {
    super(page);
    this.commonPage = new CommonPage(page);
    this.assertHelper = new AssertHelper(page);
  }

  @step('Navigate to Selenium Playground')
  async navigate(): Promise<void> {
    await this.commonPage.navigate(Constants.ROUTES.playground);
    await this.commonPage.waitForApplicationRouter();
  }

  @step('Open Simple Form Demo')
  async openSimpleFormDemo(): Promise<void> {
    await this.commonPage.click(this.linkSimpleFormDemo);
    await this.assertHelper.assertPageHasURL(Constants.ROUTES.simpleForm);
  }

  @step('Open Drag & Drop Sliders')
  async openDragDropSliders(): Promise<void> {
    await this.commonPage.click(this.linkDragDropSliders);
    await this.assertHelper.assertPageHasURL(Constants.ROUTES.sliders);
  }

  @step('Open Input Form Submit')
  async openInputFormSubmit(): Promise<void> {
    await this.commonPage.click(this.linkInputFormSubmit);
    await this.assertHelper.assertPageHasURL(Constants.ROUTES.inputForm);
  }
}
