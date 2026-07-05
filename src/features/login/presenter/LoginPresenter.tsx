import type { LoginPresenterProps } from '../types/LoginTypes';
import '../styles/Login.css';

export const LoginPresenter = ({
  formData,
  isSubmitting,
  errorMessage,
  onInputChange,
  onRememberMeChange,
  onSubmit,
}: LoginPresenterProps) => {
  return (
    <main className="login-page">
      <section className="login-page__hero">
        <div className="login-page__badge">Academy Management System</div>
        <h1>One place to run your academy efficiently.</h1>
        <p>
          Manage admissions, attendance, faculty updates, course schedules, and
          communication from a single dashboard.
        </p>
      </section>

      <section className="login-page__form-panel" aria-label="Login form panel">
        <div className="login-card">
          <p className="login-card__eyebrow">Welcome Back</p>
          <h2>Sign in to continue</h2>
          <p className="login-card__support">
            Enter your academy account credentials.
          </p>

          <form className="login-form" onSubmit={onSubmit}>
            <label className="login-form__label" htmlFor="username">
              Username
            </label>
            <input
              id="username"
              type="text"
              placeholder="raja"
              value={formData.username}
              onChange={(event) => onInputChange('username', event.target.value)}
              autoComplete="username"
              required
            />

            <label className="login-form__label" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={(event) => onInputChange('password', event.target.value)}
              autoComplete="current-password"
              required
            />

            <div className="login-form__row">
              <label className="remember-toggle" htmlFor="rememberMe">
                <input
                  id="rememberMe"
                  type="checkbox"
                  checked={formData.rememberMe}
                  onChange={(event) => onRememberMeChange(event.target.checked)}
                />
                <span>Remember me</span>
              </label>
              <button type="button" className="text-link">
                Forgot password?
              </button>
            </div>

            {errorMessage ? (
              <p className="login-form__error" role="alert">
                {errorMessage}
              </p>
            ) : null}

            <button className="login-form__submit" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Signing in...' : 'Login'}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
};
