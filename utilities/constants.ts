export class Constants {
  static readonly LANGUAGE = 'en' as const;

  static readonly BASE_URL = 'https://www.testmuai.com';

  static readonly ROUTES = {
    playground: '/selenium-playground/',
    simpleForm: /\/selenium-playground\/simple-form-demo\/?$/,
    sliders: /\/selenium-playground\/drag-drop-range-sliders-demo\/?$/,
    inputForm: /\/selenium-playground\/input-form-demo\/?$/,
  } as const;

  static readonly PATHS = {
    simpleForm: '/selenium-playground/simple-form-demo/',
    sliders: '/selenium-playground/drag-drop-range-sliders-demo/',
    inputForm: '/selenium-playground/input-form-demo/',
  } as const;

  static readonly SLIDER = {
    defaultValue: 15,
    targetValue: 95,
  } as const;
}
