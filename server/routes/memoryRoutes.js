const express = require('express');
const router = express.Router();
// const { v4: uuidv4 } = require('uuid'); // Removed to avoid install

// In-memory store
let tasks = [];

// GET all tasks
router.get('/', (req, res) => {
    const { status, sort } = req.query;
    let result = [...tasks];

    // Filter
    if (status) {
        if (status === 'pending') result = result.filter(t => !t.completed);
        if (status === 'completed') result = result.filter(t => t.completed);
    }

    // Sort
    if (sort === 'newest') {
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sort === 'priority') {
        const priorityMap = { high: 3, medium: 2, low: 1 };
        result.sort((a, b) => priorityMap[b.priority] - priorityMap[a.priority]);
    } else {
        // Default sort by created at
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    res.json(result);
});

// GET single task
router.get('/:id', (req, res) => {
    const task = tasks.find(t => t._id === req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
});

// POST create task
router.post('/', (req, res) => {
    const { title, description, priority, dueDate } = req.body;
    const newTask = {
        _id: Date.now().toString(), // Simple ID generation
        title,
        description,
        priority: priority || 'medium',
        dueDate,
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
    };

    tasks.push(newTask);
    res.status(201).json(newTask);
});

// PUT update task
router.put('/:id', (req, res) => {
    const index = tasks.findIndex(t => t._id === req.params.id);
    if (index === -1) return res.status(404).json({ message: 'Task not found' });

    const task = tasks[index];
    const updatedTask = {
        ...task,
        ...req.body,
        updatedAt: new Date()
    };

    tasks[index] = updatedTask;
    res.json(updatedTask);
});

// DELETE task
router.delete('/:id', (req, res) => {
    const index = tasks.findIndex(t => t._id === req.params.id);
    if (index === -1) return res.status(404).json({ message: 'Task not found' });

    tasks.splice(index, 1);
    res.json({ message: 'Task deleted' });
});

module.exports = router;
