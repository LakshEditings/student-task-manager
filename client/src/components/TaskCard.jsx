import React from 'react';
import { Calendar, Trash2, CheckCircle, Circle, Edit } from 'lucide-react';

const TaskCard = ({ task, onEdit, onDelete, onToggleComplete }) => {
    const priorityColors = {
        high: 'var(--color-dark-red)',
        medium: 'var(--color-red)',
        low: 'var(--color-blue)',
    };

    return (
        <div style={{
            backgroundColor: 'var(--color-cream)',
            color: 'var(--color-prussian-blue)',
            padding: '1.5rem',
            borderRadius: '12px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            position: 'relative',
            opacity: task.completed ? 0.7 : 1,
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <h3 style={{
                    margin: 0,
                    color: 'var(--color-prussian-blue)',
                    textDecoration: task.completed ? 'line-through' : 'none'
                }}>
                    {task.title}
                </h3>
                <span style={{
                    backgroundColor: priorityColors[task.priority] || priorityColors.medium,
                    color: 'var(--color-cream)',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '20px',
                    fontSize: '0.75rem',
                    textTransform: 'uppercase',
                    fontWeight: 'bold'
                }}>
                    {task.priority}
                </span>
            </div>

            <p style={{ fontSize: '0.9rem', color: '#444' }}>{task.description}</p>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: '#666' }}>
                    <Calendar size={14} />
                    <span>{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No Date'}</span>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                        onClick={() => onToggleComplete(task)}
                        style={{ background: 'none', color: 'var(--color-prussian-blue)' }}
                        title={task.completed ? "Mark Incomplete" : "Mark Complete"}
                    >
                        {task.completed ? <CheckCircle size={20} /> : <Circle size={20} />}
                    </button>

                    <button
                        onClick={() => onEdit(task)}
                        style={{ background: 'none', color: 'var(--color-blue)' }}
                        title="Edit"
                    >
                        <Edit size={20} />
                    </button>

                    <button
                        onClick={() => onDelete(task._id)}
                        style={{ background: 'none', color: 'var(--color-red)' }}
                        title="Delete"
                    >
                        <Trash2 size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TaskCard;
