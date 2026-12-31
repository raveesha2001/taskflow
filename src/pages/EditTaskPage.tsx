import { useEffect } from 'react';

import {
  Link,
  useNavigate,
  useParams,
} from 'react-router-dom';

import { ArrowLeft } from 'lucide-react';

import TaskForm from '../components/tasks/TaskForm';
import LoadingState from '../components/common/LoadingState';
import ErrorState from '../components/common/ErrorState';
import EmptyState from '../components/common/EmptyState';

import { useTaskStore } from '../store/taskStore';
import type { TaskFormData } from '../types/task';

export default function EditTaskPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    tasks,
    fetchTasks,
    updateTask,
    isInitialized,
    isLoading,
    error,
  } = useTaskStore();

  const task = tasks.find(
    (item) => item.id === Number(id),
  );

  useEffect(() => {
    void fetchTasks();
  }, [fetchTasks]);

  // Update the selected task
  function handleUpdate(data: TaskFormData) {
    if (!task) return;

    updateTask(task.id, data);

    navigate('/tasks', {
      state: { message: 'Task updated successfully.' },
    });
  }

  return (
    <section className="task-editor-page">
      <Link to="/tasks" className="task-back-link">
        <ArrowLeft size={18} aria-hidden="true" />
        Back to My Tasks
      </Link>

      <div className="task-editor-heading">
        <h1>Edit Task</h1>
        <p>Update your existing task information.</p>
      </div>

      {error ? (
        <ErrorState
          message={error}
          onRetry={() => void fetchTasks()}
        />
      ) : isLoading || !isInitialized ? (
        <LoadingState />
      ) : !task ? (
        <EmptyState
          title="Task not found"
          message="This task does not exist or has been deleted."
          showAction={false}
        />
      ) : (
        <TaskForm
          key={task.id}
          isEditing
          initialValues={{
            title: task.title,
            description: task.description,
            category: task.category,
            priority: task.priority,
            status: task.status,
            dueDate: task.dueDate,
          }}
          onSubmit={handleUpdate}
        />
      )}
    </section>
  );
}