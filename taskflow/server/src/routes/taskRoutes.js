const express = require('express');
const {
  createTask,
  getTasks,
  getTaskStats,
  getTaskById,
  updateTask,
  updateTaskStatus,
  deleteTask,
} = require('../controllers/taskController');
const { protect } = require('../middleware/authMiddleware');
const { validateObjectId } = require('../middleware/validateMiddleware');

const router = express.Router();

// All task endpoints require a valid JWT token
router.use(protect);

router.get('/stats', getTaskStats);

router.route('/')
  .post(createTask)
  .get(getTasks);

router.route('/:id')
  .all(validateObjectId('id'))
  .get(getTaskById)
  .put(updateTask)
  .delete(deleteTask);

router.patch('/:id/status', validateObjectId('id'), updateTaskStatus);

module.exports = router;
