import React from 'react';
import TaskCard from './TaskCard';

const TaskList = ({ tasks, onEdit, onDelete, onToggleComplete }) => {
    if (tasks.length === 0) {
        return (
            <div style={{ textAlign: 'center', marginTop: '4rem', opacity: 0.7 }}>
                <h2>No tasks found</h2>
                <p>Add a new task to get started!</p>
            </div>
        );
    }

    return (
        <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '1.5rem',
        }}>
            {tasks.map(task => (
                <TaskCard
                    key={task._id}
                    task={task}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onToggleComplete={onToggleComplete}
                />
            ))}
        </div>
    );
};

export default TaskList;
