import { Router } from 'express';
import {
  getProjects,
  getProjectById,
  getProjectBySlug,
  getProjectByTitle,
  createProject,
  updateProject,
  deleteProject,
} from '../controller/project_controller.js';

const router = Router();

router.get('/', getProjects);
router.get('/id/:id', getProjectById);
router.get('/slug/:slug', getProjectBySlug);
router.get('/title/:title', getProjectByTitle);
router.post('/', createProject);
router.put('/:id', updateProject);
router.delete('/:id', deleteProject);

export default router;