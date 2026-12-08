const Task = require('../models/Task');

const { PRIORITIES, STATUSES } = Task;

const PRIORITY_WEIGHT = {
  High: 3,
  Medium: 2,
  Low: 1,
};

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const getLocalTodayKey = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const isTaskOverdue = (task, todayKey = getLocalTodayKey()) => {
  if (!task.dueDate || task.status === 'Completed') {
    return false;
  }
  const dueKey = new Date(task.dueDate).toISOString().slice(0, 10);
  return dueKey < todayKey;
};

const parseDueDateInput = (rawDate) => {
  if (rawDate === undefined) return undefined;
  if (rawDate === null || rawDate === '') return null;

  const parsed = new Date(rawDate);
  if (Number.isNaN(parsed.getTime())) {
    const err = new Error('Invalid due date format');
    err.statusCode = 400;
    throw err;
  }
  return parsed;
};

/**
 * Computes dashboard metrics, recent tasks, and upcoming deadlines for a user.
 */
const computeUserStats = async (userId) => {
  const tasks = await Task.find({ user: userId }).sort({ updatedAt: -1 }).lean();
  const todayKey = getLocalTodayKey();

  const totalTasks = tasks.length;
  let pendingTasks = 0;
  let inProgressTasks = 0;
  let completedTasks = 0;
  let overdueTasks = 0;

  for (const task of tasks) {
    if (task.status === 'Pending') pendingTasks += 1;
    else if (task.status === 'In Progress') inProgressTasks += 1;
    else if (task.status === 'Completed') completedTasks += 1;

    if (isTaskOverdue(task, todayKey)) {
      overdueTasks += 1;
    }
  }

  const completionPercentage =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  const recentTasks = [...tasks]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  const upcomingDeadlines = tasks
    .filter((task) => task.status !== 'Completed' && task.dueDate !== null)
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    .slice(0, 5);

  return {
    totalTasks,
    pendingTasks,
    inProgressTasks,
    completedTasks,
    overdueTasks,
    completionPercentage,
    recentTasks,
    upcomingDeadlines,
  };
};

const emitTaskEvent = (req, eventName, payload) => {
  const io = req.app.get('io');
  if (io && req.user) {
    io.to(`user:${req.user._id.toString()}`).emit(eventName, payload);
  }
};

/**
 * POST /api/tasks
 * Creates a new task owned by the authenticated user.
 */
const createTask = async (req, res, next) => {
  try {
    const title = (req.body.title || '').trim();
    const description = (req.body.description || '').trim();
    const priority = req.body.priority || 'Medium';
    const status = req.body.status || 'Pending';
    const dueDate = parseDueDateInput(req.body.dueDate);

    if (!title) {
      return res.status(400).json({
        success: false,
        message: 'Task title is required',
      });
    }

    if (!PRIORITIES.includes(priority)) {
      return res.status(400).json({
        success: false,
        message: 'Priority must be Low, Medium, or High',
      });
    }

    if (!STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Status must be Pending, In Progress, or Completed',
      });
    }

    const task = await Task.create({
      title,
      description,
      priority,
      status,
      dueDate: dueDate === undefined ? null : dueDate,
      completedAt: status === 'Completed' ? new Date() : null,
      user: req.user._id,
    });

    const stats = await computeUserStats(req.user._id);
    emitTaskEvent(req, 'task:created', { task: task.toJSON(), stats });

    return res.status(201).json({
      success: true,
      message: 'Task created successfully',
      task: task.toJSON(),
      stats,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * GET /api/tasks
 * Retrieves all tasks for the authenticated user with search, filters, and sorting.
 */
const getTasks = async (req, res, next) => {
  try {
    const {
      search = '',
      status = 'All',
      priority = 'All',
      sortBy = 'createdAt',
      order = 'desc',
    } = req.query;

    const filter = { user: req.user._id };

    if (status && status !== 'All') {
      if (!STATUSES.includes(status)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid status filter',
        });
      }
      filter.status = status;
    }

    if (priority && priority !== 'All') {
      if (!PRIORITIES.includes(priority)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid priority filter',
        });
      }
      filter.priority = priority;
    }

    const trimmedSearch = String(search).trim();
    if (trimmedSearch) {
      const regex = new RegExp(escapeRegex(trimmedSearch), 'i');
      filter.$or = [{ title: regex }, { description: regex }];
    }

    let tasks = await Task.find(filter).lean();

    const direction = order === 'asc' ? 1 : -1;

    tasks.sort((a, b) => {
      if (sortBy === 'dueDate') {
        if (!a.dueDate && !b.dueDate) {
          return new Date(b.createdAt) - new Date(a.createdAt);
        }
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return (new Date(a.dueDate) - new Date(b.dueDate)) * direction;
      }

      if (sortBy === 'priority') {
        const diff = (PRIORITY_WEIGHT[a.priority] - PRIORITY_WEIGHT[b.priority]) * direction;
        if (diff !== 0) return diff;
        return new Date(b.createdAt) - new Date(a.createdAt);
      }

      if (sortBy === 'updatedAt') {
        return (new Date(a.updatedAt) - new Date(b.updatedAt)) * direction;
      }

      return (new Date(a.createdAt) - new Date(b.createdAt)) * direction;
    });

    const stats = await computeUserStats(req.user._id);

    return res.status(200).json({
      success: true,
      count: tasks.length,
      tasks,
      stats,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * GET /api/tasks/stats
 * Returns dashboard statistics for the authenticated user.
 */
const getTaskStats = async (req, res, next) => {
  try {
    const stats = await computeUserStats(req.user._id);
    return res.status(200).json({
      success: true,
      stats,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * GET /api/tasks/:id
 * Returns a single task if owned by the authenticated user.
 */
const getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    if (task.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this task',
      });
    }

    return res.status(200).json({
      success: true,
      task: task.toJSON(),
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * PUT /api/tasks/:id
 * Updates a task owned by the authenticated user.
 */
const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    if (task.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to modify this task',
      });
    }

    const { title, description, priority, status, dueDate } = req.body;

    if (title !== undefined) {
      const trimmedTitle = String(title).trim();
      if (!trimmedTitle) {
        return res.status(400).json({
          success: false,
          message: 'Task title cannot be empty',
        });
      }
      task.title = trimmedTitle;
    }

    if (description !== undefined) {
      task.description = String(description).trim();
    }

    if (priority !== undefined) {
      if (!PRIORITIES.includes(priority)) {
        return res.status(400).json({
          success: false,
          message: 'Priority must be Low, Medium, or High',
        });
      }
      task.priority = priority;
    }

    if (status !== undefined) {
      if (!STATUSES.includes(status)) {
        return res.status(400).json({
          success: false,
          message: 'Status must be Pending, In Progress, or Completed',
        });
      }
      if (task.status !== status) {
        task.status = status;
        task.completedAt = status === 'Completed' ? new Date() : null;
      }
    }

    if (dueDate !== undefined) {
      task.dueDate = parseDueDateInput(dueDate);
    }

    await task.save();

    const stats = await computeUserStats(req.user._id);
    emitTaskEvent(req, 'task:updated', { task: task.toJSON(), stats });

    return res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      task: task.toJSON(),
      stats,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * PATCH /api/tasks/:id/status
 * Updates only the status of a task owned by the authenticated user.
 */
const updateTaskStatus = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    if (task.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this task status',
      });
    }

    const { status } = req.body;
    if (!status || !STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Status must be Pending, In Progress, or Completed',
      });
    }

    task.status = status;
    task.completedAt = status === 'Completed' ? new Date() : null;
    await task.save();

    const stats = await computeUserStats(req.user._id);
    emitTaskEvent(req, 'task:updated', { task: task.toJSON(), stats });

    return res.status(200).json({
      success: true,
      message: 'Task status updated',
      task: task.toJSON(),
      stats,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * DELETE /api/tasks/:id
 * Deletes a task owned by the authenticated user.
 */
const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    if (task.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this task',
      });
    }

    const deletedId = task._id;
    await task.deleteOne();

    const stats = await computeUserStats(req.user._id);
    emitTaskEvent(req, 'task:deleted', { deletedId, stats });

    return res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
      deletedId,
      stats,
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createTask,
  getTasks,
  getTaskStats,
  getTaskById,
  updateTask,
  updateTaskStatus,
  deleteTask,
};
