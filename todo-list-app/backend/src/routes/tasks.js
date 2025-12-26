const express = require('express');
const TasksController = require('../controllers/tasksController');

const router = express.Router();
const tasksController = new TasksController();

router.post('/tasks', tasksController.addTask.bind(tasksController));
router.get('/tasks', tasksController.getTasks.bind(tasksController));
router.delete('/tasks/:id', tasksController.deleteTask.bind(tasksController));

module.exports = router;