import type { LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

import '../../styles/components.css';

interface StatCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  variant:
    | 'primary'
    | 'warning'
    | 'info'
    | 'success'
    | 'danger';
  to?: string;
}

export default function StatCard({
  title,
  value,
  icon: Icon,
  variant,
  to,
}: StatCardProps) {
  const content = (
    <>
      <div className="stat-icon">
        <Icon size={23} aria-hidden="true" />
      </div>

      {to && (
        <ArrowUpRight
          className="stat-navigation-icon"
          size={17}
          aria-hidden="true"
        />
      )}

      <div className="stat-content">
        <p className="stat-title">{title}</p>
        <p className="stat-value">{value}</p>
      </div>
    </>
  );

  const className = `stat-card stat-${variant}`;

  // Render a navigable statistics card
  if (to) {
    return (
      <Link
        to={to}
        className={`${className} stat-clickable`}
        aria-label={`View ${title}: ${value}`}
      >
        {content}
      </Link>
    );
  }

  return (
    <article className={className}>
      {content}
    </article>
  );
}