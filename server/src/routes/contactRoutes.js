import { Router } from 'express';
import { createContactMessage } from '../controllers/contactController.js';
import { validateContactPayload } from '../middleware/validateRequest.js';

const router = Router();

router.post('/', validateContactPayload, createContactMessage);

export default router;
