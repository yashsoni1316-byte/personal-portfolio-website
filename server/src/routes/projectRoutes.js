import { Router } from 'express';
import {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
} from '../controllers/projectController.js';
import { validateProjectPayload } from '../middleware/validateRequest.js';
import { requireAdminAuth } from '../middleware/adminAuth.js';

const router = Router();

// Public read endpoints
router.get('/', getProjects);
router.get('/:id', getProjectById);

// Protected admin write endpoints
router.post('/', requireAdminAuth, validateProjectPayload, createProject);
router.put('/:id', requireAdminAuth, validateProjectPayload, updateProject);
router.delete('/:id', requireAdminAuth, deleteProject);

export default router;
