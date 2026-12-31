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
import CreateTaskPage from './pages/CreateTaskPage';
import EditTaskPage from './pages/EditTaskPage';
import TaskDetailsPage from './pages/TaskDetailsPage';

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
            <Route path="/" element={<DashboardPage />} />

            <Route path="/tasks" element={<TasksPage />} />

            <Route
              path="/tasks/new"
              element={<CreateTaskPage />}
            />

            <Route
              path="/tasks/:id"
              element={<TaskDetailsPage />}
            />

            <Route
              path="/tasks/:id/edit"
              element={<EditTaskPage />}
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