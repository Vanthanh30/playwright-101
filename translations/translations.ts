export const TRANSLATIONS = {
  en: {
    navigation: {
      simpleFormDemo: 'Simple Form Demo',
      dragDropSliders: 'Drag & Drop Sliders',
      inputFormSubmit: 'Input Form Submit',
    },
    simpleForm: {
      messagePlaceholder: 'Please enter your Message',
      submitButton: 'Get Checked Value',
      expectedMessage: 'Welcome to TestMu AI',
    },
    inputForm: {
      placeholders: {
        name: 'Name',
        email: 'Email',
        password: 'Password',
        company: 'Company',
        website: 'Website',
        city: 'City',
        addressLine1: 'Address 1',
        addressLine2: 'Address 2',
        state: 'State',
        zipCode: 'Zip code',
      },
      country: 'United States',
      submitButton: 'Submit',
      requiredFieldMessage: /Please fill (?:in|out)/i,
      successMessage: 'Thanks for contacting us, we will get back to you shortly.',
    },
  },
} as const;
