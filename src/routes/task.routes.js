const express = require('express')
const router = express.Router()
const {
    getAllTasks,
    getTask,
    createTask,
    updateTask,
    completeTask,
    deleteTask
} = require('../controllers/task.controller')

router.get('/', getAllTasks)
router.get('/:id', getTask)
router.post('/', createTask)
router.put('/:id', updateTask)
router.patch('/:id/complete', completeTask)
router.delete('/:id', deleteTask)

module.exports = router