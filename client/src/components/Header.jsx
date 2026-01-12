import React from 'react';

const Header = ({ onAddTask }) => {
    return (
        <header style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '2rem',
            paddingBottom: '1rem',
            borderBottom: `2px solid var(--color-blue)`
        }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>Student Task Manager</h1>
            <button
                onClick={onAddTask}
                style={{
                    backgroundColor: 'var(--color-red)',
                    color: 'var(--color-cream)',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '8px',
                    fontWeight: 'bold',
                    fontSize: '1rem',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
                }}
                onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
            >
                + Add Task
            </button>
        </header>
    );
};

export default Header;
