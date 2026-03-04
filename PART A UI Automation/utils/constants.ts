export const APP_URL = 'https://www.saucedemo.com';

export const USERS = {
  standard: {
    username: 'standard_user',
    password: 'secret_sauce'
  },
  invalid: {
    username: 'standard_user',
    password: 'wrong_password'
  }
} as const;

export const LOGIN_ERRORS = {
  invalidCredentials:
    'Epic sadface: Username and password do not match any user in this service',
  usernameRequired: 'Epic sadface: Username is required'
} as const;

export const CHECKOUT_ERRORS = {
  firstNameRequired: 'Error: First Name is required',
  lastNameRequired: 'Error: Last Name is required',
  postalCodeRequired: 'Error: Postal Code is required'
} as const;

export const CHECKOUT_SUCCESS_MESSAGE = 'Thank you for your order!';

export const SORT_OPTIONS = {
  priceLowToHigh: 'lohi'
} as const;
