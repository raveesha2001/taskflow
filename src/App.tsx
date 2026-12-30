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
import { useTheme } from './hooks/useTheme';
import './styles/themes.css';
import TasksPage from './pages/TasksPage';

export default function App() {
  // Apply the global workspace theme
  useTheme();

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

            <Route
              path="/tasks"
              element={<TasksPage />}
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