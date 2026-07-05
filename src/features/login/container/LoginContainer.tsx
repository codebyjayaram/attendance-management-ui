import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { LoginPresenter } from '../presenter/LoginPresenter';
import { useAuth } from '../context/AuthProvider';
import type { LoginApiResponse, LoginFormState } from '../types/LoginTypes';

const initialFormState: LoginFormState = {
  username: '',
  password: '',
  rememberMe: false,
};

const STATIC_LOGINS = [
  {
    id: 1,
    username: 'admin',
    password: 'admin',
    email: 'admin@ams.local',
    roles: ['ROLE_ADMIN'],
  },
  {
    id: 2,
    username: 'raja',
    password: '123457',
    email: 'raja@ams.local',
    roles: ['ROLE_USER'],
  },
] as const;

export const LoginContainer = () => {
  const { login } = useAuth();
  const [formData, setFormData] = useState<LoginFormState>(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const validationError = useMemo(() => {
    if (!formData.username || !formData.password) {
      return '';
    }
    return '';
  }, [formData.password, formData.username]);

  const handleInputChange = (field: 'username' | 'password', value: string) => {
    setFormData((prevState) => ({
      ...prevState,
      [field]: value,
    }));
    setErrorMessage('');
  };

  const handleRememberMeChange = (value: boolean) => {
    setFormData((prevState) => ({
      ...prevState,
      rememberMe: value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage('');

    if (!formData.username || !formData.password) {
      setErrorMessage('Username and password are required.');
      return;
    }

    setIsSubmitting(true);

    try {
      const matchedUser = STATIC_LOGINS.find(
        (user) =>
          formData.username.trim() === user.username && formData.password === user.password
      );

      if (!matchedUser) {
        setErrorMessage('Invalid username or password.');
        return;
      }

      const response: LoginApiResponse = {
        id: matchedUser.id,
        username: matchedUser.username,
        email: matchedUser.email,
        roles: [...matchedUser.roles],
        tokenType: 'Bearer',
        accessToken: 'static-access-token',
      };

      login(response, formData.rememberMe);
    } catch (error) {
      const fallbackMessage = 'Unable to login at the moment. Please try again.';
      setErrorMessage(error instanceof Error ? error.message || fallbackMessage : fallbackMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <LoginPresenter
      formData={formData}
      isSubmitting={isSubmitting}
      errorMessage={errorMessage || validationError}
      onInputChange={handleInputChange}
      onRememberMeChange={handleRememberMeChange}
      onSubmit={handleSubmit}
    />
  );
};
