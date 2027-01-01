import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';

import {
  MemoryRouter,
  Routes,
  Route,
} from 'react-router-dom';

import ProtectedRoute from '../routes/ProtectedRoute';
import { useAuthStore } from '../store/authStore';

function renderProtectedPage() {
  return render(
    <MemoryRouter initialEntries={['/tasks']}>
      <Routes>
        <Route
          path="/login"
          element={<h1>Login Page</h1>}
        />

        <Route element={<ProtectedRoute />}>
          <Route
            path="/tasks"
            element={<h1>Protected Tasks</h1>}
          />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
}

describe('Protected route authentication', () => {
  beforeEach(() => {
    sessionStorage.clear();

    useAuthStore.setState({
      user: null,
      token: null,
      isLoading: false,
      error: null,
    });
  });

  it('redirects unauthenticated users to login', () => {
    renderProtectedPage();

    expect(
      screen.getByRole('heading', {
        name: 'Login Page',
      }),
    ).toBeInTheDocument();
  });

  it('allows authenticated users to access protected pages', () => {
    useAuthStore.setState({
      token: 'test-token',
      user: {
        id: 1,
        name: 'Test User',
        email: 'test@gmail.com',
      },
    });

    renderProtectedPage();

    expect(
      screen.getByRole('heading', {
        name: 'Protected Tasks',
      }),
    ).toBeInTheDocument();
  });

  it('clears authentication state after logout', () => {
    useAuthStore.setState({
      token: 'test-token',
      user: {
        id: 1,
        name: 'Test User',
        email: 'test@gmail.com',
      },
    });

    useAuthStore.getState().logout();

    expect(useAuthStore.getState().token).toBeNull();
    expect(useAuthStore.getState().user).toBeNull();
  });
});