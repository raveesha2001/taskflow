import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        textAlign: 'center',
        padding: '24px',
      }}
    >
      <div>
        <h1 style={{ fontSize: '80px', color: '#4f46e5' }}>
          404
        </h1>

        <h2>Page not found</h2>

        <p style={{ margin: '16px 0 24px' }}>
          The page you are looking for does not exist.
        </p>

        <Link
          to="/"
          style={{
            display: 'inline-block',
            padding: '12px 24px',
            background: '#4f46e5',
            color: '#ffffff',
            borderRadius: '8px',
          }}
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}