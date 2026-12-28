import {
  HashRouter,
  Routes,
  Route,
} from 'react-router-dom';

import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import NotFoundPage from './pages/NotFoundPage';
import ProtectedRoute from './routes/ProtectedRoute';
import MainLayout from './layouts/MainLayout';

export default function App() {
  return (
    <HashRouter>
      <Routes>
        {/* Public route */}
        <Route
          path="/login"
          element={<LoginPage />}
        />

        {/* Protected application routes */}
        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route
              path="/"
              element={<DashboardPage />}
            />
          </Route>
        </Route>

        {/* Page not found */}
        <Route
          path="*"
          element={<NotFoundPage />}
        />
      </Routes>
    </HashRouter>
  );
}