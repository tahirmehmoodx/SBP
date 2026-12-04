import { Router } from 'express';
import { getAllProjects } from '../controller/project_controller.js';


const router = Router();

router.get('/', getAllProjects);

export default router;

