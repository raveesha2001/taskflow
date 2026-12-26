import { useAuthStore } from '../store/authStore';

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  return (
    <main style={{ padding: '32px' }}>
      <h1>TaskFlow Dashboard</h1>

      <p style={{ marginTop: '16px' }}>
        Welcome, {user?.name}
      </p>

      <p style={{ marginTop: '8px' }}>
        You have successfully signed in.
      </p>

      <button
        type="button"
        onClick={logout}
        style={{
          marginTop: '24px',
          padding: '12px 24px',
          background: '#4f46e5',
          color: '#ffffff',
          border: 'none',
          borderRadius: '8px',
        }}
      >
        Logout
      </button>
    </main>
  );
}