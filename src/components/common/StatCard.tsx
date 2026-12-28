import type { LucideIcon } from 'lucide-react';
import '../../styles/components.css';

interface StatCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  variant: 'primary' | 'warning' | 'info' | 'success' | 'danger';
}

export default function StatCard({
  title,
  value,
  icon: Icon,
  variant,
}: StatCardProps) {
  return (
    <article className={`stat-card stat-${variant}`}>
      <div className="stat-icon">
        <Icon size={23} aria-hidden="true" />
      </div>

      <div className="stat-content">
        <p className="stat-title">{title}</p>
        <p className="stat-value">{value}</p>
      </div>
    </article>
  );
}