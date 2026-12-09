import { Router } from 'express';
import {
  getEducations,
  getEducationById,
  getEducationByDegree,
  createEducation,
  updateEducation,
  deleteEducation,
} from '../controller/education_controller.js';

const router = Router();

router.get('/', getEducations);
router.get('/id/:id', getEducationById);
router.get('/degree/:degree', getEducationByDegree);
router.post('/', createEducation);
router.put('/:id', updateEducation);
router.delete('/:id', deleteEducation);

export default router;