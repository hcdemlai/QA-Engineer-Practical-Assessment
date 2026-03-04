export interface AuthCredentials {
  username: string;
  password: string;
}

export interface AuthCredentialSet {
  primary: AuthCredentials;
  fallback: AuthCredentials;
}

export const APP_BASE_URL = 'https://the-internet.herokuapp.com';
export const STORAGE_STATE_PATH = '.auth/storageState.json';

export const authCredentials: AuthCredentialSet = {
  primary: {
    username: process.env.E2E_USERNAME ?? 'admin',
    password: process.env.E2E_PASSWORD ?? 'admin',
  },
  fallback: {
    username: process.env.E2E_FALLBACK_USERNAME ?? 'tomsmith',
    password: process.env.E2E_FALLBACK_PASSWORD ?? 'SuperSecretPassword!',
  },
};

export const E2E_USER_AGENT =
  process.env.E2E_USER_AGENT ??
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';

export const E2E_LOCALE = process.env.E2E_LOCALE ?? 'en-US';
