const Task = require('../models/task.model')

// GET all tasks
const getAllTasks = async (req, res) => {
    try {
        const { status, priority } = req.query

        let filter = {}

        if (status === 'completed') filter.completed = true
        if (status === 'pending') filter.completed = false
        if (priority) filter.priority = priority

        const tasks = await Task.find(filter).sort({ createdAt: -1 })
        res.json(tasks)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

// GET one task
const getTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id)
        if (!task) {
            return res.status(404).json({ error: 'Task not found' })
        }
        res.json(task)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

// POST create task
const createTask = async (req, res) => {
    try {
        const { title, description, priority, deadline } = req.body

        if (!title) {
            return res.status(400).json({ error: 'Title is required' })
        }

        const task = await Task.create({
            title,
            description,
            priority,
            deadline
        })

        res.status(201).json(task)
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}

// PUT update task
const updateTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        )

        if (!task) {
            return res.status(404).json({ error: 'Task not found' })
        }

        res.json(task)
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}

// PATCH mark complete
const completeTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            { completed: true },
            { new: true }
        )

        if (!task) {
            return res.status(404).json({ error: 'Task not found' })
        }

        res.json(task)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

// DELETE task
const deleteTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id)

        if (!task) {
            return res.status(404).json({ error: 'Task not found' })
        }

        res.status(204).end()
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

module.exports = { getAllTasks, getTask, createTask, updateTask, completeTask, deleteTask }