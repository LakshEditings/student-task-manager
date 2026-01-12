import React from 'react';

const FilterBar = ({ filter, setFilter, sort, setSort }) => {
    return (
        <div style={{
            display: 'flex',
            gap: '1rem',
            marginBottom: '2rem',
            flexWrap: 'wrap',
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            padding: '1rem',
            borderRadius: '8px',
        }}>
            <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                style={{
                    padding: '0.5rem',
                    borderRadius: '4px',
                    border: 'none',
                    backgroundColor: 'var(--color-cream)',
                    color: 'var(--color-prussian-blue)',
                    fontWeight: 'bold'
                }}
            >
                <option value="all">All Tasks</option>
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
            </select>

            <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                style={{
                    padding: '0.5rem',
                    borderRadius: '4px',
                    border: 'none',
                    backgroundColor: 'var(--color-cream)',
                    color: 'var(--color-prussian-blue)',
                    fontWeight: 'bold'
                }}
            >
                <option value="newest">Newest First</option>
                <option value="priority">Priority</option>
            </select>
        </div>
    );
};

export default FilterBar;
