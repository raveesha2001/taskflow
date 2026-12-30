import {
  Search,
  RotateCcw,
  LayoutGrid,
  List,
  X,
} from 'lucide-react';

import type {
  TaskFilterOptions,
  StatusFilter,
  PriorityFilter,
  CategoryFilter,
  TaskSort,
  TaskView,
} from '../../types/taskFilter';

interface TaskFiltersProps {
  filters: TaskFilterOptions;
  view: TaskView;
  onChange: (filters: TaskFilterOptions) => void;
  onViewChange: (view: TaskView) => void;
  onReset: () => void;
}

export default function TaskFilters({
  filters,
  view,
  onChange,
  onViewChange,
  onReset,
}: TaskFiltersProps) {
  return (
    <section
      className="task-filter-panel"
      aria-label="Task filters"
    >
      {/* Search and view controls */}
      <div className="task-filter-top">
        <div className="task-search">
          <Search size={19} aria-hidden="true" />

          <input
            type="search"
            aria-label="Search tasks"
            placeholder="Search tasks..."
            value={filters.search}
            onChange={(event) =>
              onChange({
                ...filters,
                search: event.target.value,
              })
            }
          />

          {filters.search && (
            <button
              type="button"
              className="task-search-clear"
              aria-label="Clear search"
              onClick={() =>
                onChange({
                  ...filters,
                  search: '',
                })
              }
            >
              <X size={17} aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Table and card view switch */}
        <div
          className="task-view-switch"
          role="group"
          aria-label="Task view"
        >
          <button
            type="button"
            className={view === 'table' ? 'active' : ''}
            aria-label="Table view"
            aria-pressed={view === 'table'}
            title="Table view"
            onClick={() => onViewChange('table')}
          >
            <List size={19} aria-hidden="true" />
          </button>

          <button
            type="button"
            className={view === 'card' ? 'active' : ''}
            aria-label="Card view"
            aria-pressed={view === 'card'}
            title="Card view"
            onClick={() => onViewChange('card')}
          >
            <LayoutGrid size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Task filtering controls */}
      <div className="task-filter-grid">
        <div className="task-filter-field">
          <label htmlFor="filter-status">Status</label>

          <select
            id="filter-status"
            value={filters.status}
            onChange={(event) =>
              onChange({
                ...filters,
                status: event.target.value as StatusFilter,
              })
            }
          >
            <option value="All">All statuses</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
            <option value="Overdue">Overdue</option>
          </select>
        </div>

        <div className="task-filter-field">
          <label htmlFor="filter-priority">Priority</label>

          <select
            id="filter-priority"
            value={filters.priority}
            onChange={(event) =>
              onChange({
                ...filters,
                priority: event.target.value as PriorityFilter,
              })
            }
          >
            <option value="All">All priorities</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>

        <div className="task-filter-field">
          <label htmlFor="filter-category">Category</label>

          <select
            id="filter-category"
            value={filters.category}
            onChange={(event) =>
              onChange({
                ...filters,
                category: event.target.value as CategoryFilter,
              })
            }
          >
            <option value="All">All categories</option>
            <option value="Education">Education</option>
            <option value="Work">Work</option>
            <option value="Personal">Personal</option>
            <option value="Health">Health</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="task-filter-field">
          <label htmlFor="filter-sort">Sort by</label>

          <select
            id="filter-sort"
            value={filters.sort}
            onChange={(event) =>
              onChange({
                ...filters,
                sort: event.target.value as TaskSort,
              })
            }
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="dueDate">Due date</option>
            <option value="priority">Priority</option>
            <option value="title">Title (A-Z)</option>
          </select>
        </div>

        <button
          type="button"
          className="task-reset-button"
          onClick={onReset}
        >
          <RotateCcw size={16} aria-hidden="true" />
          Reset
        </button>
      </div>
    </section>
  );
}