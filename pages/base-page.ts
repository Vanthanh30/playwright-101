import { test as base } from '@playwright/test';
import { InputFormPage } from '@pages/ui/input-form-page';
import { PlaygroundHomePage } from '@pages/ui/playground-home-page';
import { SimpleFormPage } from '@pages/ui/simple-form-page';
import { SliderPage } from '@pages/ui/slider-page';

interface PageFixtures {
  playgroundHomePage: PlaygroundHomePage;
  simpleFormPage: SimpleFormPage;
  sliderPage: SliderPage;
  inputFormPage: InputFormPage;
}

export const test = base.extend<PageFixtures>({
  playgroundHomePage: async ({ page }, use) => {
    await use(new PlaygroundHomePage(page));
  },
  simpleFormPage: async ({ page }, use) => {
    await use(new SimpleFormPage(page));
  },
  sliderPage: async ({ page }, use) => {
    await use(new SliderPage(page));
  },
  inputFormPage: async ({ page }, use) => {
    await use(new InputFormPage(page));
  },
});
