import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import TaskList from './components/TaskList';
import Modal from './components/Modal';
import AddTaskForm from './components/AddTaskForm';

const API_BASE_URL = import.meta.env.PROD
  ? '/api/tasks'
  : 'http://127.0.0.1:5000/api/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('newest');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch Tasks
  const fetchTasks = async () => {
    setLoading(true);
    try {
      const url = new URL(API_BASE_URL);
      if (filter !== 'all') {
        url.searchParams.append('status', filter);
      }
      if (sort !== 'newest') {
        url.searchParams.append('sort', sort);
      }

      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to fetch tasks');
      const data = await response.json();
      setTasks(data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError(`Could not load tasks. Please ensure the backend server is running. Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [filter, sort]);

  // Add Task
  const handleAddTask = async (taskData) => {
    try {
      const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(taskData),
      });
      if (!response.ok) throw new Error('Failed to create task');
      fetchTasks();
      setIsModalOpen(false);
    } catch (err) {
      console.error(err);
      alert(`Error creating task: ${err.message}`);
    }
  };

  // Update Task
  const handleUpdateTask = async (taskData) => {
    if (!editingTask) return;
    try {
      const response = await fetch(`${API_BASE_URL}/${editingTask._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(taskData),
      });
      if (!response.ok) throw new Error('Failed to update task');
      fetchTasks();
      setIsModalOpen(false);
      setEditingTask(null);
    } catch (err) {
      console.error(err);
      alert('Error updating task');
    }
  };

  // Toggle Complete
  const handleToggleComplete = async (task) => {
    try {
      const response = await fetch(`${API_BASE_URL}/${task._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !task.completed }),
      });
      if (!response.ok) throw new Error('Failed to update task');
      fetchTasks();
    } catch (err) {
      console.error(err);
      alert('Error updating task status');
    }
  };

  // Delete Task
  const handleDeleteTask = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Failed to delete task');
      fetchTasks();
    } catch (err) {
      console.error(err);
      alert('Error deleting task');
    }
  };

  const openAddModal = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  return (
    <div>
      <Header onAddTask={openAddModal} />

      <main>
        <FilterBar
          filter={filter}
          setFilter={setFilter}
          sort={sort}
          setSort={setSort}
        />

        {loading ? (
          <div style={{ textAlign: 'center', color: 'var(--color-cream)' }}>Loading...</div>
        ) : error ? (
          <div style={{ textAlign: 'center', color: 'var(--color-red)' }}>{error}</div>
        ) : (
          <TaskList
            tasks={tasks}
            onEdit={openEditModal}
            onDelete={handleDeleteTask}
            onToggleComplete={handleToggleComplete}
          />
        )}
      </main>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingTask ? 'Edit Task' : 'Add New Task'}
      >
        <AddTaskForm
          onSubmit={editingTask ? handleUpdateTask : handleAddTask}
          initialData={editingTask}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  );
}

export default App;
