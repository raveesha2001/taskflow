import {
  CheckCircle2,
  LayoutDashboard,
  ListTodo,
  PlusCircle,
  LogOut,
  X,
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

// Sidebar navigation items
const navigationItems = [
  {
    label: 'Dashboard',
    path: '/',
    icon: LayoutDashboard,
  },
  {
    label: 'My Tasks',
    path: '/tasks',
    icon: ListTodo,
  },
  {
    label: 'Create Task',
    path: '/tasks/new',
    icon: PlusCircle,
  },
];

export default function Sidebar({
  isOpen,
  onClose,
}: SidebarProps) {
  const logout = useAuthStore((state) => state.logout);

  return (
    <aside
      id="app-sidebar"
      className={`app-sidebar ${isOpen ? 'is-open' : ''}`}>
        
      {/* Application branding */}
      <div className="sidebar-brand">
        <div className="sidebar-brand-icon">
          <CheckCircle2 size={25} aria-hidden="true" />
        </div>

        <span className="sidebar-brand-name">
        TaskFlow
        </span>

        <button
          type="button"
          className="sidebar-close"
          onClick={onClose}
          aria-label="Close navigation">

          <X size={22} aria-hidden="true" />
        </button>
      </div>

      {/* Main navigation */}
      <nav
        className="sidebar-navigation"
        aria-label="Main navigation">

        <p className="sidebar-section-label">
          Workspace
        </p>

        {navigationItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
                key={item.path}
                to={item.path}
                end
                onClick={onClose}
                title={item.label}
                aria-label={item.label}
                className={({ isActive }) =>
                    `sidebar-link ${isActive ? 'active' : ''}`
                }
            >
                <Icon size={20} aria-hidden="true" />

                <span className="sidebar-link-label">
                    {item.label}
                </span>
            </NavLink>
          );
        })}
      </nav>

      {/* Sign out action */}
      <div className="sidebar-footer">
        <button
            type="button"
            className="sidebar-logout"
            onClick={logout}
            title="Logout"
            aria-label="Logout"
        >
            <LogOut size={20} aria-hidden="true" />

            <span className="sidebar-link-label">
                Logout
            </span>
        </button>
      </div>
    </aside>
  );
}