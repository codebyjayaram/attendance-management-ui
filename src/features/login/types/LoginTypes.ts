import type { FormEvent } from 'react';

export interface LoginFormState {
  username: string;
  password: string;
  rememberMe: boolean;
}

export interface LoginApiRequest {
  username: string;
  password: string;
}

export interface LoginApiResponse {
  id: number;
  username: string;
  email: string;
  roles: string[];
  tokenType: string;
  accessToken: string;
}

export interface AuthSession {
  user: Omit<LoginApiResponse, 'accessToken' | 'tokenType'>;
  accessToken: string;
  tokenType: string;
}

export interface LoginPresenterProps {
  formData: LoginFormState;
  isSubmitting: boolean;
  errorMessage: string;
  onInputChange: (field: 'username' | 'password', value: string) => void;
  onRememberMeChange: (value: boolean) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}
