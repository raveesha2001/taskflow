import {
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';

import { useLocation } from 'react-router-dom';

import { useAuthStore } from '../../store/authStore';
import { useLayoutStore } from '../../store/layoutStore';

import ThemeSwitcher from './ThemeSwitcher';

interface HeaderProps {
  isSidebarOpen: boolean;
  onMenuClick: () => void;
}

// Get the current page title
function getPageTitle(pathname: string): string {
  if (pathname === '/') return 'Dashboard';
  if (pathname === '/tasks') return 'My Tasks';
  if (pathname === '/tasks/new') return 'Create Task';
  if (pathname.endsWith('/edit')) return 'Edit Task';
  if (pathname.startsWith('/tasks/')) return 'Task Details';

  return 'TaskFlow';
}

export default function Header({
  isSidebarOpen,
  onMenuClick,
}: HeaderProps) {
  const user = useAuthStore((state) => state.user);
  const location = useLocation();

  const isSidebarCollapsed = useLayoutStore(
    (state) => state.isSidebarCollapsed,
  );

  const toggleSidebar = useLayoutStore(
    (state) => state.toggleSidebar,
  );

  // Generate profile initials
  const initials = (user?.name ?? 'User')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('');

  return (
    <header className="app-header">
      <div className="header-left">

        {/* Desktop sidebar toggle */}
        <button
          type="button"
          className="desktop-sidebar-toggle"
          onClick={toggleSidebar}
          aria-label={
            isSidebarCollapsed
              ? 'Expand sidebar'
              : 'Collapse sidebar'
          }
          aria-expanded={!isSidebarCollapsed}
          aria-controls="app-sidebar"
          title={
            isSidebarCollapsed
              ? 'Expand sidebar'
              : 'Collapse sidebar'
          }
        >
          {isSidebarCollapsed ? (
            <PanelLeftOpen
              size={21}
              aria-hidden="true"
            />
          ) : (
            <PanelLeftClose
              size={21}
              aria-hidden="true"
            />
          )}
        </button>

        {/* Mobile sidebar toggle */}
        <button
          type="button"
          className="header-menu-button"
          onClick={onMenuClick}
          aria-label="Toggle navigation"
          aria-expanded={isSidebarOpen}
          aria-controls="app-sidebar"
        >
          <Menu size={24} aria-hidden="true" />
        </button>

        <span className="header-page-title">
          {getPageTitle(location.pathname)}
        </span>
      </div>

      {/* Appearance and user profile */}
      <div className="header-profile">
        <ThemeSwitcher />

        <div
          className="header-avatar"
          aria-hidden="true"
        >
          {initials}
        </div>

        <div className="header-profile-info">
          <span className="header-user-name">
            {user?.name ?? 'User'}
          </span>

          <span className="header-user-role">
            My workspace
          </span>
        </div>
      </div>
    </header>
  );
}