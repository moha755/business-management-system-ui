import { useState } from 'react';
import { useApp, Task } from '../context/AppContext';
import { Plus, MoreVertical, Edit2, Trash2, ListTodo, ArrowRight } from 'lucide-react';
import { TaskModal } from '../components/TaskModal';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';

const TASK_TYPE = 'TASK';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: 'To Do' | 'In Progress' | 'Done') => void;
}

function TaskCard({ task, onEdit, onDelete, onStatusChange }: TaskCardProps) {
  const { employees } = useApp();
  const [showActions, setShowActions] = useState(false);
  
  const assignedEmployee = employees.find(emp => emp.id === task.assignedTo);

  const [{ isDragging }, drag] = useDrag({
    type: TASK_TYPE,
    item: { id: task.id, status: task.status },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const priorityColors = {
    Low: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400',
    Medium: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400',
    High: 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400',
  };

  const moveToStatus = (newStatus: 'To Do' | 'In Progress' | 'Done') => {
    if (newStatus !== task.status) {
      onStatusChange(task.id, newStatus);
    }
  };

  return (
    <div
      ref={drag}
      className={`bg-white dark:bg-gray-700 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-gray-600 cursor-move hover:shadow-md transition-shadow ${
        isDragging ? 'opacity-50' : ''
      }`}
    >
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-medium text-gray-900 dark:text-white flex-1 pr-2">
          {task.title}
        </h3>
        <div className="relative">
          <button
            onClick={() => setShowActions(!showActions)}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-600"
          >
            <MoreVertical className="w-4 h-4" />
          </button>
          {showActions && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setShowActions(false)}
              />
              <div className="absolute right-0 mt-1 w-40 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-600 py-1 z-20">
                <button
                  onClick={() => {
                    onEdit(task);
                    setShowActions(false);
                  }}
                  className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
                >
                  <Edit2 className="w-4 h-4" />
                  Edit
                </button>
                <button
                  onClick={() => {
                    onDelete(task.id);
                    setShowActions(false);
                  }}
                  className="w-full px-4 py-2 text-left text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </div>
            </>
          )}
        </div>
      </div>
      
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
        {task.description}
      </p>

      <div className="flex items-center justify-between">
        <span className={`px-2 py-1 text-xs rounded-full ${priorityColors[task.priority]}`}>
          {task.priority}
        </span>
        {assignedEmployee && (
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs">
              {assignedEmployee.name.charAt(0).toUpperCase()}
            </div>
          </div>
        )}
      </div>

      {/* Quick status change buttons */}
      <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-600 flex gap-2">
        {task.status !== 'To Do' && (
          <button
            onClick={() => moveToStatus('To Do')}
            className="flex-1 px-2 py-1 text-xs text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-600 rounded transition-colors"
          >
            To Do
          </button>
        )}
        {task.status !== 'In Progress' && (
          <button
            onClick={() => moveToStatus('In Progress')}
            className="flex-1 px-2 py-1 text-xs text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-600 rounded transition-colors"
          >
            In Progress
          </button>
        )}
        {task.status !== 'Done' && (
          <button
            onClick={() => moveToStatus('Done')}
            className="flex-1 px-2 py-1 text-xs text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-600 rounded transition-colors"
          >
            Done
          </button>
        )}
      </div>
    </div>
  );
}

interface KanbanColumnProps {
  title: string;
  status: 'To Do' | 'In Progress' | 'Done';
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onDrop: (taskId: string, newStatus: 'To Do' | 'In Progress' | 'Done') => void;
  onStatusChange: (id: string, status: 'To Do' | 'In Progress' | 'Done') => void;
}

function KanbanColumn({ title, status, tasks, onEdit, onDelete, onDrop, onStatusChange }: KanbanColumnProps) {
  const [{ isOver }, drop] = useDrop({
    accept: TASK_TYPE,
    drop: (item: { id: string; status: string }) => {
      if (item.status !== status) {
        onDrop(item.id, status);
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  const columnColors = {
    'To Do': 'bg-gray-100 dark:bg-gray-800',
    'In Progress': 'bg-blue-50 dark:bg-blue-900/20',
    'Done': 'bg-green-50 dark:bg-green-900/20',
  };

  return (
    <div
      ref={drop}
      className={`flex-1 min-w-[300px] ${columnColors[status]} rounded-xl p-4 transition-colors ${
        isOver ? 'ring-2 ring-blue-500' : ''
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
          {title}
          <span className="px-2 py-0.5 text-xs bg-white dark:bg-gray-700 rounded-full">
            {tasks.length}
          </span>
        </h2>
      </div>
      
      <div className="space-y-3">
        {tasks.length > 0 ? (
          tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
              onStatusChange={onStatusChange}
            />
          ))
        ) : (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400 text-sm">
            Drop tasks here or<br />click buttons to move
          </div>
        )}
      </div>
    </div>
  );
}

function TasksContent() {
  const { tasks, addTask, updateTask, deleteTask } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [modalMode, setModalMode] = useState<'add' | 'edit'>('add');

  const handleAddClick = () => {
    setModalMode('add');
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleEditClick = (task: Task) => {
    setModalMode('edit');
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleSave = (taskData: Omit<Task, 'id' | 'createdAt'>) => {
    if (modalMode === 'edit' && editingTask) {
      updateTask(editingTask.id, taskData);
    } else {
      addTask(taskData);
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this task?')) {
      deleteTask(id);
    }
  };

  const handleDrop = (taskId: string, newStatus: 'To Do' | 'In Progress' | 'Done') => {
    updateTask(taskId, { status: newStatus });
  };

  const handleStatusChange = (id: string, status: 'To Do' | 'In Progress' | 'Done') => {
    updateTask(id, { status });
  };

  const todoTasks = tasks.filter(t => t.status === 'To Do');
  const inProgressTasks = tasks.filter(t => t.status === 'In Progress');
  const doneTasks = tasks.filter(t => t.status === 'Done');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Tasks</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage and track your team's tasks
          </p>
        </div>
        <button
          onClick={handleAddClick}
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Create Task
        </button>
      </div>

      {/* Kanban Board */}
      {tasks.length > 0 ? (
        <div className="flex gap-4 overflow-x-auto pb-4">
          <KanbanColumn
            title="To Do"
            status="To Do"
            tasks={todoTasks}
            onEdit={handleEditClick}
            onDelete={handleDelete}
            onDrop={handleDrop}
            onStatusChange={handleStatusChange}
          />
          <KanbanColumn
            title="In Progress"
            status="In Progress"
            tasks={inProgressTasks}
            onEdit={handleEditClick}
            onDelete={handleDelete}
            onDrop={handleDrop}
            onStatusChange={handleStatusChange}
          />
          <KanbanColumn
            title="Done"
            status="Done"
            tasks={doneTasks}
            onEdit={handleEditClick}
            onDelete={handleDelete}
            onDrop={handleDrop}
            onStatusChange={handleStatusChange}
          />
        </div>
      ) : (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-12 text-center">
          <ListTodo className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-500 dark:text-gray-400 mb-4">No tasks yet</p>
          <button
            onClick={handleAddClick}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Create Your First Task
          </button>
        </div>
      )}

      {/* Task Modal */}
      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        task={editingTask}
        mode={modalMode}
      />
    </div>
  );
}

export function Tasks() {
  return (
    <DndProvider backend={HTML5Backend}>
      <TasksContent />
    </DndProvider>
  );
}
