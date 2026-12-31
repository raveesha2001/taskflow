import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';

import {
  Link,
  useLocation,
  useNavigate,
  useSearchParams,
} from 'react-router-dom';

import { Plus, ListTodo } from 'lucide-react';
import { useTaskStore } from '../store/taskStore';
import ConfirmationModal from '../components/common/ConfirmationModal';
import Toast from '../components/common/Toast';

import type {
  TaskFilterOptions,
  StatusFilter,
  TaskView,
} from '../types/taskFilter';

import TaskFilters from '../components/tasks/TaskFilters';
import TaskTable from '../components/tasks/TaskTable';
import TaskCard from '../components/tasks/TaskCard';

import LoadingState from '../components/common/LoadingState';
import ErrorState from '../components/common/ErrorState';
import EmptyState from '../components/common/EmptyState';

import { filterAndSortTasks } from '../utils/taskUtils';

import '../styles/tasks.css';

// Default task filter values
const defaultFilters: TaskFilterOptions = {
  search: '',
  status: 'All',
  priority: 'All',
  category: 'All',
  sort: 'newest',
};

// Validate status received from dashboard links
function getStatusFilter(
  value: string | null,
): StatusFilter {
  switch (value) {
    case 'Pending':
    case 'In Progress':
    case 'Completed':
    case 'Overdue':
      return value;

    default:
      return 'All';
  }
}

export default function TasksPage() {
  const {
    tasks,
    isLoading,
    isInitialized,
    error,
    fetchTasks,
    deleteTask,
  } = useTaskStore();

  const [searchParams, setSearchParams] =
    useSearchParams();

  const location = useLocation();
  const navigate = useNavigate();

  // Local modal and notification state
  const [deleteTaskId, setDeleteTaskId] =
    useState<number | null>(null);

  const [toast, setToast] = useState<{
    message: string;
    type: 'success' | 'error';
  } | null>(null);

  const selectedTask = tasks.find(
    (task) => task.id === deleteTaskId,
  );

  const closeToast = useCallback(() => {
    setToast(null);
  }, []);

  // Local filter and view state
  const [localFilters, setLocalFilters] =
    useState<TaskFilterOptions>(defaultFilters);

  const [view, setView] = useState<TaskView>(() =>
    window.matchMedia('(max-width: 700px)').matches
      ? 'card'
      : 'table',
  );

  // Synchronise status with the URL
  const status = getStatusFilter(
    searchParams.get('status'),
  );

  const filters = useMemo(
    () => ({
      ...localFilters,
      status,
    }),
    [localFilters, status],
  );

  // Load task data when required
  useEffect(() => {
    void fetchTasks();
  }, [fetchTasks]);

  // Receive feedback from create and edit pages
  useEffect(() => {
    const message = location.state?.message;

    if (typeof message !== 'string') return;

    const timer = window.setTimeout(() => {
      setToast({
        message,
        type: 'success',
      });

      // Clear navigation state to prevent repeated notifications
      navigate(
        {
          pathname: location.pathname,
          search: location.search,
          hash: location.hash,
        },
        {
          replace: true,
          state: null,
        },
      );
    }, 0);

    return () => window.clearTimeout(timer);
  }, [location, navigate]);

  // Calculate matching tasks
  const filteredTasks = useMemo(
    () => filterAndSortTasks(tasks, filters),
    [tasks, filters],
  );

  function handleFilterChange(
    nextFilters: TaskFilterOptions,
  ) {
    setLocalFilters(nextFilters);

    if (nextFilters.status !== status) {
      const nextParams = new URLSearchParams(
        searchParams,
      );

      if (nextFilters.status === 'All') {
        nextParams.delete('status');
      } else {
        nextParams.set('status', nextFilters.status);
      }

      setSearchParams(nextParams, { replace: true });
    }
  }

  // Reset all search and filter values
  function handleReset() {
    setLocalFilters(defaultFilters);
    setSearchParams({}, { replace: true });
  }

  // Open delete confirmation
  function handleDelete(id: number) {
    setDeleteTaskId(id);
  }

  // Delete task after user confirmation
  function handleConfirmDelete() {
    if (!selectedTask) return;

    try {
      deleteTask(selectedTask.id);
        requestAnimationFrame(() => {
          document.getElementById('tasks-heading')?.focus();
        });

      setToast({
        message: 'Task deleted successfully.',
        type: 'success',
      });
    } catch {
      setToast({
        message: 'Unable to delete task. Please try again.',
        type: 'error',
      });
    } finally {
      setDeleteTaskId(null);
    }
  }  

  return (
    <section className="tasks-page">
      {/* Page heading */}
      <div className="tasks-page-heading">
        <div>
          <div className="tasks-page-eyebrow">
            <ListTodo size={17} aria-hidden="true" />
            Task management
          </div>

          <h1 id="tasks-heading" tabIndex={-1}>
            My Tasks
          </h1>

          <p>
            Organise, prioritise and manage your work.
          </p>
        </div>

        <Link to="/tasks/new" className="btn-primary">
          <Plus size={19} aria-hidden="true" />
          New Task
        </Link>
      </div>

      {/* Search, filters and sorting */}
      <TaskFilters
        filters={filters}
        view={view}
        onChange={handleFilterChange}
        onViewChange={setView}
        onReset={handleReset}
      />

      {/* Task data states */}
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
          <div
            className="task-results-heading"
            role="status"
          >
            Showing {filteredTasks.length} of{' '}
            {tasks.length} tasks
          </div>

          {filteredTasks.length === 0 ? (
            <div className="task-no-results">
              <EmptyState
                title="No matching tasks"
                message="Try changing your search or filters."
                showAction={false}
              />

              <button
                type="button"
                className="btn-primary"
                onClick={handleReset}
              >
                Clear filters
              </button>
            </div>
          ) : view === 'table' ? (
            <TaskTable
              tasks={filteredTasks}
              onDelete={handleDelete}
            />
          ) : (
            <div className="task-card-grid">
              {filteredTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </>
      )}
      {/* Delete confirmation modal */}
      {selectedTask && (
        <ConfirmationModal
          title="Delete task?"
          message={`Are you sure you want to delete "${selectedTask.title}"?`}
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeleteTaskId(null)}
        />
      )}

      {/* Operation feedback */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={closeToast}
        />
      )}
    </section>
  );
}