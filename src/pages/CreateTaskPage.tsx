import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

import TaskForm from '../components/tasks/TaskForm';
import LoadingState from '../components/common/LoadingState';
import ErrorState from '../components/common/ErrorState';

import { useTaskStore } from '../store/taskStore';
import type { TaskFormData } from '../types/task';

export default function CreateTaskPage() {
  const navigate = useNavigate();

  const {
    addTask,
    fetchTasks,
    isInitialized,
    isLoading,
    error,
  } = useTaskStore();

  useEffect(() => {
    void fetchTasks();
  }, [fetchTasks]);

  // Create task and return to the list
  function handleCreate(data: TaskFormData) {
    addTask(data);

    navigate('/tasks', {
      state: { message: 'Task created successfully.' },
    });
  }

  return (
    <section className="task-editor-page">
      <Link to="/tasks" className="task-back-link">
        <ArrowLeft size={18} aria-hidden="true" />
        Back to My Tasks
      </Link>

      <div className="task-editor-heading">
        <h1>Create Task</h1>
        <p>Add a new task to your personal workspace.</p>
      </div>

      {error ? (
        <ErrorState
          message={error}
          onRetry={() => void fetchTasks()}
        />
      ) : isLoading || !isInitialized ? (
        <LoadingState />
      ) : (
        <TaskForm onSubmit={handleCreate} />
      )}
    </section>
  );
}