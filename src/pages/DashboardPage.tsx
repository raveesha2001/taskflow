import { useEffect } from 'react';
import { Link } from 'react-router-dom';

import {
  ListTodo,
  Clock,
  LoaderCircle,
  CheckCircle2,
  AlertTriangle,
  Plus,
  ArrowRight,
  CalendarDays,
} from 'lucide-react';

import { useAuthStore } from '../store/authStore';
import { useTaskStore } from '../store/taskStore';

import StatCard from '../components/common/StatCard';
import StatusBadge from '../components/common/StatusBadge';
import LoadingState from '../components/common/LoadingState';
import ErrorState from '../components/common/ErrorState';
import EmptyState from '../components/common/EmptyState';

import {
  getTaskStatistics,
  formatDate,
} from '../utils/taskUtils';

import '../styles/dashboard.css';

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user);

  const {
    tasks,
    isLoading,
    isInitialized,
    error,
    fetchTasks,
  } = useTaskStore();

  // Load the initial task dataset
  useEffect(() => {
    void fetchTasks();
  }, [fetchTasks]);

  // Calculate statistics from the current store
  const stats = getTaskStatistics(tasks);

  // Display the five most recently created tasks
  const recentTasks = [...tasks]
    .sort(
      (a, b) =>
        b.createdDate.localeCompare(a.createdDate) ||
        b.id - a.id,
    )
    .slice(0, 5);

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
    <section className="dashboard-page">
      {/* Dashboard heading */}
      <div className="dashboard-heading">
        <div>
          <div className="dashboard-date">
            <CalendarDays size={16} aria-hidden="true" />
            {currentDate}
          </div>

          <h1>Welcome back, {user?.name ?? 'User'}!</h1>

          <p>
            Here's an overview of your tasks and progress.
          </p>
        </div>

        <Link to="/tasks/new" className="btn-primary">
          <Plus size={19} aria-hidden="true" />
          New Task
        </Link>
      </div>

      {/* Data loading and feedback states */}
      {error ? (
        <ErrorState
          message={error}
          onRetry={() => void fetchTasks()}
        />
      ) : isLoading || !isInitialized ? (
        <LoadingState />
      ) : tasks.length === 0 ? (
        <EmptyState />
      ) : (
        <>
          {/* Task statistics */}
          <div className="dashboard-stats">
            <StatCard
              title="Total Tasks"
              value={stats.total}
              icon={ListTodo}
              variant="primary"
            />

            <StatCard
              title="Pending"
              value={stats.pending}
              icon={Clock}
              variant="warning"
            />

            <StatCard
              title="In Progress"
              value={stats.inProgress}
              icon={LoaderCircle}
              variant="info"
            />

            <StatCard
              title="Completed"
              value={stats.completed}
              icon={CheckCircle2}
              variant="success"
            />

            <StatCard
              title="Overdue"
              value={stats.overdue}
              icon={AlertTriangle}
              variant="danger"
            />
          </div>

          <div className="dashboard-overview">
            {/* Recent tasks */}
            <section className="dashboard-panel">
              <div className="panel-heading">
                <div>
                  <h2>Recent Tasks</h2>
                  <p>Your latest task activity</p>
                </div>

                <Link to="/tasks" className="panel-link">
                  View all
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <ul className="recent-task-list">
                {recentTasks.map((task) => (
                  <li key={task.id}>
                    <Link
                      to={`/tasks/${task.id}`}
                      className="recent-task-row"
                    >
                      <div className="recent-task-icon">
                        <ListTodo
                          size={19}
                          aria-hidden="true"
                        />
                      </div>

                      <div className="recent-task-info">
                        <h3>{task.title}</h3>

                        <p>
                          {task.category} · Due{' '}
                          {formatDate(task.dueDate)}
                        </p>
                      </div>

                      <StatusBadge status={task.status} />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            {/* Task completion progress */}
            <section className="dashboard-panel progress-panel">
              <div className="panel-heading">
                <div>
                  <h2>Task Progress</h2>
                  <p>Keep track of your productivity</p>
                </div>
              </div>

              <div
                className="progress-ring"
                role="progressbar"
                aria-label="Task completion"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={stats.completionRate}
              >
                <svg
                  viewBox="0 0 120 120"
                  aria-hidden="true"
                >
                  <circle
                    className="progress-track"
                    cx="60"
                    cy="60"
                    r="50"
                  />

                  <circle
                    className="progress-indicator"
                    cx="60"
                    cy="60"
                    r="50"
                    pathLength="100"
                    strokeDasharray={`${stats.completionRate} 100`}
                    transform="rotate(-90 60 60)"
                  />
                </svg>

                <div className="progress-label">
                  <strong>{stats.completionRate}%</strong>
                  <span>Completed</span>
                </div>
              </div>

              <p className="progress-summary">
                {stats.completed} of {stats.total} tasks
                completed
              </p>

              <div className="progress-legend">
                <div>
                  <span>
                    <i className="legend-dot completed-dot" />
                    Completed
                  </span>
                  <strong>{stats.completed}</strong>
                </div>

                <div>
                  <span>
                    <i className="legend-dot progress-dot" />
                    In Progress
                  </span>
                  <strong>{stats.inProgress}</strong>
                </div>

                <div>
                  <span>
                    <i className="legend-dot pending-dot" />
                    Pending
                  </span>
                  <strong>{stats.pending}</strong>
                </div>
              </div>
            </section>
          </div>
        </>
      )}
    </section>
  );
}