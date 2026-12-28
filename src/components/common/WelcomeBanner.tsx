import {
  Plus,
  CalendarDays,
  Sparkles,
  Check,
} from 'lucide-react';

import { Link } from 'react-router-dom';
import '../../styles/welcome-banner.css';

interface WelcomeBannerProps {
  userName: string;
  total: number;
  completed: number;
}

// Generate greeting based on local time
function getGreeting(): string {
  const hour = new Date().getHours();

  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';

  return 'Good evening';
}

export default function WelcomeBanner({
  userName,
  total,
  completed,
}: WelcomeBannerProps) {
  const currentDate = new Date().toLocaleDateString(
    'en-GB',
    {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    },
  );

  return (
    <section className="welcome-banner">
      {/* Personalised welcome content */}
      <div className="welcome-content">
        <div className="welcome-eyebrow">
          <Sparkles size={15} aria-hidden="true" />
          Your productivity space
        </div>

        <h1>
          {getGreeting()}, {userName}!
        </h1>

        <p className="welcome-message">
          Small steps. Meaningful progress.
        </p>

        <p className="welcome-summary">
          {total > 0
            ? `You've completed ${completed} of your ${total} tasks.`
            : 'Create your first task and make today count.'}
        </p>

        <div className="welcome-actions">
          <Link
            to="/tasks/new"
            className="welcome-button"
          >
            <Plus size={19} aria-hidden="true" />
            New Task
          </Link>

          <span className="welcome-date">
            <CalendarDays
              size={16}
              aria-hidden="true"
            />
            {currentDate}
          </span>
        </div>
      </div>

      {/* Decorative productivity illustration */}
      <div
        className="welcome-illustration"
        aria-hidden="true"
      >
        <div className="welcome-orbit" />

        <div className="welcome-task-card">
          {[1, 2, 3].map((item) => (
            <div
              className="welcome-task-row"
              key={item}
            >
              <div className="welcome-task-check">
                <Check size={18} />
              </div>

              <div className="welcome-task-lines">
                <span />
                <span />
              </div>
            </div>
          ))}
        </div>

        <Sparkles
          className="welcome-decoration"
          size={30}
        />
      </div>
    </section>
  );
}