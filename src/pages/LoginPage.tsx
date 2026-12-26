import { useState } from 'react';
import type { FormEvent } from 'react';

import {
  Navigate,
  useNavigate,
} from 'react-router-dom';

import {
  CheckCircle2,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  LoaderCircle,
  ListTodo,
  CalendarDays,
  ChartNoAxesCombined,
  AlertCircle,
} from 'lucide-react';

import { useAuthStore } from '../store/authStore';
import '../styles/login.css';

export default function LoginPage() {
  const navigate = useNavigate();

  const { login, token, isLoading, error, clearError } =
    useAuthStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [validationError, setValidationError] =
    useState('');

  if (token) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    clearError();
    setValidationError('');

    if (!email.trim() || !password.trim()) {
      setValidationError(
        'Please enter your email and password.'
      );
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setValidationError(
        'Please enter a valid email address.'
      );
      return;
    }

    if (password.length < 6) {
      setValidationError(
        'Password must contain at least 6 characters.'
      );
      return;
    }

    const success = await login({
      email,
      password,
    });

    if (success) {
      navigate('/', { replace: true });
    }
  };

  return (
    <main className="login-page">

      <section className="login-brand-panel">
        <div className="login-brand">
          <div className="brand-icon">
            <CheckCircle2 size={28} />
          </div>
          <span>TaskFlow</span>
        </div>

        <div className="login-brand-content">
          <span className="brand-eyebrow">
            YOUR PRODUCTIVITY WORKSPACE
          </span>

          <h1>
            Make every
            <br />
            <span>task count.</span>
          </h1>

          <p>
            Organise your work, manage your priorities
            and focus on what matters most.
          </p>

          <div className="login-features">
            <div className="login-feature">
              <ListTodo size={21} />
              <span>Organise your daily tasks</span>
            </div>

            <div className="login-feature">
              <CalendarDays size={21} />
              <span>Stay ahead of deadlines</span>
            </div>

            <div className="login-feature">
              <ChartNoAxesCombined size={21} />
              <span>Track your progress</span>
            </div>
          </div>
        </div>

        <footer className="login-brand-footer">
          TaskFlow &copy; {new Date().getFullYear()}
        </footer>
      </section>

      <section className="login-form-panel">
        <div className="login-form-container">

          <div className="login-mobile-brand">
            <CheckCircle2 size={28} />
            <span>TaskFlow</span>
          </div>

          <header className="login-heading">
            <h2>Welcome back</h2>
            <p>
              Sign in to access your personal workspace.
            </p>
          </header>

          <form onSubmit={handleSubmit} noValidate>

            {(validationError || error) && (
              <div className="login-error" role="alert">
                <AlertCircle size={19} />
                <span>{validationError || error}</span>
              </div>
            )}

            <div className="login-field">
              <label htmlFor="email">
                Email address
              </label>

              <div className="login-input-wrapper">
                <Mail size={19} aria-hidden="true" />

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  autoComplete="email"
                  value={email}
                  required
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setValidationError('');
                    clearError();
                  }}
                />
              </div>
            </div>

            <div className="login-field">
              <label htmlFor="password">
                Password
              </label>

              <div className="login-input-wrapper">
                <LockKeyhole
                  size={19}
                  aria-hidden="true"
                />

                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  value={password}
                  required
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setValidationError('');
                    clearError();
                  }}
                />

                <button
                  type="button"
                  className="password-toggle"
                  aria-label={
                    showPassword
                      ? 'Hide password'
                      : 'Show password'
                  }
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            <button
              className="login-submit"
              type="submit"
              disabled={isLoading}
              aria-busy={isLoading}
            >
              {isLoading ? (
                <>
                  <LoaderCircle
                    size={19}
                    className="login-spinner"
                  />
                  Signing in...
                </>
              ) : (
                <>
                  Sign in
                  <ArrowRight size={19} />
                </>
              )}
            </button>
          </form>

          <div className="login-demo">
            <h3>Demo account</h3>
            <p>Email: test@gmail.com</p>
            <p>Password: abc123</p>

            <button
              type="button"
              disabled={isLoading}
              onClick={() => {
                setEmail('test@gmail.com');
                setPassword('abc123');
                setValidationError('');
                clearError();
              }}
            >
              Use demo credentials
            </button>
          </div>

    
        </div>
      </section>
    </main>
  );
}