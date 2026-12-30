import { Link } from 'react-router-dom';

import type { Task } from '../../types/task';

import StatusBadge from '../common/StatusBadge';
import PriorityBadge from '../common/PriorityBadge';
import TaskActions from './TaskActions';

import {
  formatDate,
  isTaskOverdue,
} from '../../utils/taskUtils';

interface TaskTableProps {
  tasks: Task[];
  onDelete: (id: number) => void;
}

export default function TaskTable({
  tasks,
  onDelete,
}: TaskTableProps) {
  return (
    <div
      className="task-table-container"
      role="region"
      aria-label="Task table"
      tabIndex={0}
    >
      <table className="task-table">
        <caption className="sr-only">
          List of matching tasks
        </caption>

        <thead>
          <tr>
            <th scope="col">Task name</th>
            <th scope="col">Category</th>
            <th scope="col">Priority</th>
            <th scope="col">Status</th>
            <th scope="col">Due date</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>

        <tbody>
          {tasks.map((task) => (
            <tr key={task.id}>
              <td>
                <Link
                  to={`/tasks/${task.id}`}
                  className="task-title-link"
                >
                  {task.title}
                </Link>

                <p className="task-table-description">
                  {task.description}
                </p>
              </td>

              <td>{task.category}</td>

              <td>
                <PriorityBadge priority={task.priority} />
              </td>

              <td>
                <StatusBadge status={task.status} />
              </td>

              <td>
                <span
                  className={
                    isTaskOverdue(task)
                      ? 'task-overdue'
                      : ''
                  }
                >
                  {formatDate(task.dueDate)}
                </span>

                {isTaskOverdue(task) && (
                  <span className="task-overdue-label">
                    Overdue
                  </span>
                )}
              </td>

              <td>
                <TaskActions
                  taskId={task.id}
                  taskTitle={task.title}
                  onDelete={onDelete}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}