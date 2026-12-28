import { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/common/Sidebar';
import Header from '../components/common/Header';
import '../styles/layout.css';

export default function MainLayout() {
  // Manage mobile sidebar visibility
  const [isSidebarOpen, setIsSidebarOpen] =
    useState(false);

  // Close navigation using the Escape key
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsSidebarOpen(false);
      }
    }

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener(
        'keydown',
        handleKeyDown,
      );
    };
  }, []);

  return (
    <div className="app-layout">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}/>

      {/* Mobile navigation backdrop */}
      {isSidebarOpen && (
        <button
          type="button"
          className="sidebar-backdrop"
          onClick={() => setIsSidebarOpen(false)}
          aria-label="Close navigation"/>
      )}

      <div className="app-main">
        <Header
          isSidebarOpen={isSidebarOpen}
          onMenuClick={() =>
            setIsSidebarOpen((previous) => !previous)
          }/>

        {/* Render the current page */}
        <main className="app-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}