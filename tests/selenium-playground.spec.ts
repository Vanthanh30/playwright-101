import { validContactForm } from '@data/contact-form-data';
import { simpleFormMessage } from '@data/simple-form-data';
import { targetSliderValue } from '@data/slider-data';
import { test } from '@pages/base-page';

test.describe('TestMu Playground', () => {
  test(
    'displays the submitted message in Simple Form Demo',
    { tag: ['@smoke', '@simple-form'] },
    async ({ playgroundHomePage, simpleFormPage }) => {
      await playgroundHomePage.navigate();
      await playgroundHomePage.openSimpleFormDemo();
      await simpleFormPage.submitMessage(simpleFormMessage);
      await simpleFormPage.verifyMessage(simpleFormMessage);
    },
  );

  test(
    'updates the default slider to the boundary target value',
    { tag: ['@regression', '@slider'] },
    async ({ playgroundHomePage, sliderPage }) => {
      await playgroundHomePage.navigate();
      await playgroundHomePage.openDragDropSliders();
      await sliderPage.verifyDefaultSliderExists();
      await sliderPage.dragTo(targetSliderValue);
      await sliderPage.verifyValue(targetSliderValue);
    },
  );

  test(
    'validates required fields and accepts a complete contact form',
    { tag: ['@critical', '@regression', '@input-form'] },
    async ({ playgroundHomePage, inputFormPage }) => {
      await playgroundHomePage.navigate();
      await playgroundHomePage.openInputFormSubmit();
      await inputFormPage.submitEmptyForm();
      await inputFormPage.verifyRequiredFieldValidation();
      await inputFormPage.completeForm(validContactForm);
      await inputFormPage.submitCompletedForm();
      await inputFormPage.verifySubmissionSuccess();
    },
  );
});
