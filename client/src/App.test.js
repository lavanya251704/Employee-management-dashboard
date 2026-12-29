import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import { AuthProvider, useAuth } from './context/AuthContext';

function LoginTestComponent() {
  const { user, login } = useAuth();

  return (
    <button onClick={() => login('any@example.com', '123456')}>
      {user || 'Login'}
    </button>
  );
}

beforeEach(() => {
  localStorage.clear();
});

test('renders the sign-in page', () => {
  render(
    <AuthProvider>
      <App />
    </AuthProvider>
  );

  expect(screen.getByRole('heading', { name: /login to your account/i })).toBeInTheDocument();
});

test('allows any non-empty login credentials', () => {
  render(
    <AuthProvider>
      <LoginTestComponent />
    </AuthProvider>
  );

  fireEvent.click(screen.getByRole('button', { name: 'Login' }));

  expect(screen.getByRole('button', { name: 'any@example.com' })).toBeInTheDocument();
});
