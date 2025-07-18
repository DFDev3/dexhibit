import { Router } from 'express';
import { getAllProjectsHandler } from '../controllers/projectController';

const router = Router();

router.get('/projects', getAllProjectsHandler);

export default router;
