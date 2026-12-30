import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import { AuthProvider, MOCK_CREDENTIALS, useAuth } from './context/AuthContext';

function LoginTestComponent() {
  const { user, login } = useAuth();

  return (
    <div>
      <button onClick={() => login('any@example.com', '123456')}>
        Try invalid credentials
      </button>
      <span>{user || 'Not logged in'}</span>
    </div>
  );
}

beforeEach(() => {
  localStorage.clear();
  window.history.replaceState({}, '', '/');
});

test('renders the sign-in page', () => {
  render(
    <AuthProvider>
      <App />
    </AuthProvider>
  );

  expect(screen.getByRole('heading', { name: /login to your account/i })).toBeInTheDocument();
  expect(screen.queryByText(MOCK_CREDENTIALS.email)).not.toBeInTheDocument();
  expect(screen.queryByText(MOCK_CREDENTIALS.password)).not.toBeInTheDocument();
});

test('rejects credentials that do not match the mock account', () => {
  render(
    <AuthProvider>
      <LoginTestComponent />
    </AuthProvider>
  );

  fireEvent.click(screen.getByRole('button', { name: 'Try invalid credentials' }));

  expect(screen.getByText('Not logged in')).toBeInTheDocument();
  expect(localStorage.getItem('peopledesk-user')).toBeNull();
});

test('clears a saved session that does not match the mock account', () => {
  localStorage.setItem('peopledesk-user', 'any@example.com');
  window.history.pushState({}, '', '/dashboard');

  render(
    <AuthProvider>
      <App />
    </AuthProvider>
  );

  expect(screen.getByRole('heading', { name: /login to your account/i })).toBeInTheDocument();
  expect(localStorage.getItem('peopledesk-user')).toBeNull();
});

test('lands on the dashboard after login and opens Employees from navigation', async () => {
  render(
    <AuthProvider>
      <App />
    </AuthProvider>
  );

  fireEvent.change(screen.getByPlaceholderText('Enter your email'), {
    target: { value: MOCK_CREDENTIALS.email }
  });
  fireEvent.change(screen.getByPlaceholderText('Enter your password'), {
    target: { value: MOCK_CREDENTIALS.password }
  });
  fireEvent.click(screen.getByRole('button', { name: 'Login' }));

  expect(await screen.findByRole('heading', { name: 'Dashboard' })).toBeInTheDocument();
  expect(screen.queryByRole('table')).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole('link', { name: 'Employees' }));

  expect(await screen.findByRole('heading', { name: 'Employees' })).toBeInTheDocument();
  expect(screen.getByRole('table')).toBeInTheDocument();
});

test('shows an employee profile and returns to the employee list', async () => {
  localStorage.setItem('peopledesk-user', 'demo@peopledesk.com');
  window.history.pushState({}, '', '/employees/1');

  render(
    <AuthProvider>
      <App />
    </AuthProvider>
  );

  expect(screen.getByRole('heading', { name: 'Aarav Sharma' })).toBeInTheDocument();
  expect(screen.getByText('aarav.sharma@peopledesk.example')).toBeInTheDocument();
  expect(screen.getByText('+1-555-1001')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('link', { name: /back to employees/i }));

  expect(await screen.findByRole('heading', { name: 'Employees' })).toBeInTheDocument();
  expect(screen.getByText('Aarav Sharma')).toBeInTheDocument();
});

test('paginates employee rows and updates the displayed range', () => {
  localStorage.setItem('peopledesk-user', 'demo@peopledesk.com');
  window.history.pushState({}, '', '/employees');

  render(
    <AuthProvider>
      <App />
    </AuthProvider>
  );

  expect(screen.getByText('Showing 1-10 of 35 employees')).toBeInTheDocument();
  expect(screen.getByText('Aarav Sharma')).toBeInTheDocument();
  expect(screen.queryByText('Rahul Verma')).not.toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Previous page' })).toBeDisabled();

  fireEvent.click(screen.getByRole('button', { name: 'Next page' }));

  expect(screen.getByText('Showing 11-20 of 35 employees')).toBeInTheDocument();
  expect(screen.getByText('Rahul Verma')).toBeInTheDocument();
  expect(screen.queryByText('Aarav Sharma')).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Page 4' }));

  expect(screen.getByText('Showing 31-35 of 35 employees')).toBeInTheDocument();
  expect(screen.getByText('Gaurav Chauhan')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Next page' })).toBeDisabled();
});

test('combines employee search with department and status filters', () => {
  localStorage.setItem('peopledesk-user', 'demo@peopledesk.com');
  window.history.pushState({}, '', '/employees');

  render(
    <AuthProvider>
      <App />
    </AuthProvider>
  );

  fireEvent.change(screen.getByRole('searchbox', { name: 'Search employees' }), {
    target: { value: 'RAHUL.VERMA@PEOPLEDESK.EXAMPLE' }
  });
  fireEvent.change(screen.getByRole('combobox', { name: 'Department' }), {
    target: { value: 'Engineering' }
  });
  fireEvent.change(screen.getByRole('combobox', { name: 'Status' }), {
    target: { value: 'Active' }
  });

  expect(screen.getByText('Rahul Verma')).toBeInTheDocument();
  expect(screen.getByText('Showing 1-1 of 1 employees')).toBeInTheDocument();

  fireEvent.change(screen.getByRole('combobox', { name: 'Department' }), {
    target: { value: 'Finance' }
  });

  expect(screen.getByText('No employees match your search and filters.')).toBeInTheDocument();
  expect(screen.getByText('Showing 0-0 of 0 employees')).toBeInTheDocument();
});

test('sorts employees by name and joining date', () => {
  localStorage.setItem('peopledesk-user', 'demo@peopledesk.com');
  window.history.pushState({}, '', '/employees');

  render(
    <AuthProvider>
      <App />
    </AuthProvider>
  );

  const sortBy = screen.getByRole('combobox', { name: 'Sort by' });
  const sortDirection = screen.getByRole('combobox', { name: 'Sort direction' });
  const table = screen.getByRole('table');

  fireEvent.change(sortBy, { target: { value: 'name' } });
  fireEvent.change(sortDirection, { target: { value: 'desc' } });

  let rows = within(table).getAllByRole('row');
  expect(within(rows[1]).getByText('Zoya Shaikh')).toBeInTheDocument();

  fireEvent.change(sortBy, { target: { value: 'joiningDate' } });
  fireEvent.change(sortDirection, { target: { value: 'asc' } });

  rows = within(table).getAllByRole('row');
  expect(within(rows[1]).getByText('Gaurav Chauhan')).toBeInTheDocument();
});

test('opens the user menu and logs out from it', async () => {
  localStorage.setItem('peopledesk-user', 'demo@peopledesk.com');
  window.history.pushState({}, '', '/dashboard');

  render(
    <AuthProvider>
      <App />
    </AuthProvider>
  );

  expect(screen.queryByRole('group', { name: 'User menu' })).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Open user menu' }));

  const userMenu = screen.getByRole('group', { name: 'User menu' });
  expect(userMenu).toBeInTheDocument();
  expect(screen.getByText('demo@peopledesk')).toBeInTheDocument();
  expect(localStorage.getItem('peopledesk-user')).toBe('demo@peopledesk.com');

  fireEvent.click(within(userMenu).getByRole('button', { name: 'Logout' }));

  expect(await screen.findByRole('heading', { name: /login to your account/i })).toBeInTheDocument();
  expect(localStorage.getItem('peopledesk-user')).toBeNull();
});

test('closes the user menu from its trigger, outside click, or Escape', () => {
  localStorage.setItem('peopledesk-user', 'demo@peopledesk.com');
  window.history.pushState({}, '', '/dashboard');

  render(
    <AuthProvider>
      <App />
    </AuthProvider>
  );

  fireEvent.click(screen.getByRole('button', { name: 'Open user menu' }));
  expect(screen.getByRole('group', { name: 'User menu' })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Close user menu' }));
  expect(screen.queryByRole('group', { name: 'User menu' })).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Open user menu' }));
  fireEvent.pointerDown(document.body);
  expect(screen.queryByRole('group', { name: 'User menu' })).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Open user menu' }));
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(screen.queryByRole('group', { name: 'User menu' })).not.toBeInTheDocument();
});

test('opens and closes navigation on the dashboard and employees pages', async () => {
  localStorage.setItem('peopledesk-user', 'demo@peopledesk.com');
  window.history.pushState({}, '', '/dashboard');

  render(
    <AuthProvider>
      <App />
    </AuthProvider>
  );

  expect(screen.getByRole('link', { name: 'Employees' })).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Close navigation' }));
  expect(screen.queryByRole('link', { name: 'Employees' })).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Open navigation' }));
  fireEvent.click(screen.getByRole('link', { name: 'Employees' }));

  expect(await screen.findByRole('heading', { name: 'Employee directory' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Dashboard' })).toBeVisible();

  fireEvent.click(screen.getByRole('button', { name: 'Close navigation' }));
  expect(screen.queryByRole('link', { name: 'Dashboard' })).not.toBeInTheDocument();
});

test('opens the mobile navigation as a drawer and closes it from inside', () => {
  const originalWidth = window.innerWidth;
  Object.defineProperty(window, 'innerWidth', { configurable: true, value: 390 });
  localStorage.setItem('peopledesk-user', 'demo@peopledesk.com');
  window.history.pushState({}, '', '/dashboard');

  try {
    render(
      <AuthProvider>
        <App />
      </AuthProvider>
    );

    expect(screen.queryByRole('link', { name: 'Dashboard' })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Open navigation' }));
    expect(screen.getByRole('link', { name: 'Dashboard' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Employees' })).toBeVisible();

    fireEvent.click(screen.getByRole('button', { name: 'Close mobile navigation' }));
    expect(screen.queryByRole('link', { name: 'Dashboard' })).not.toBeInTheDocument();
  } finally {
    Object.defineProperty(window, 'innerWidth', {
      configurable: true,
      value: originalWidth
    });
  }
});
