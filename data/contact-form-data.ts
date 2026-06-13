import type { ContactForm } from '@models/contact-form';
import { Constants } from '@utilities/constants';
import { TRANSLATIONS } from '@translations/translations';

const text = TRANSLATIONS[Constants.LANGUAGE];

export const validContactForm: ContactForm = {
  name: 'Nguyen Van An',
  email: 'an.nguyen@example.com',
  password: 'Playwright@123',
  company: 'TestMu AI',
  website: 'https://example.com',
  country: text.inputForm.country,
  city: 'San Francisco',
  addressLine1: '1 Market Street',
  addressLine2: 'Suite 100',
  state: 'California',
  zipCode: '94105',
};
