import { Router } from 'express';
import {
  getSkills,
  getSkillById,
  getSkillByName,
  createSkill,
  updateSkill,
  deleteSkill,
} from '../controller/skill_controller.js';

const router = Router();

router.get('/', getSkills);
router.get('/id/:id', getSkillById);
router.get('/name/:name', getSkillByName);
router.post('/', createSkill);
router.put('/:id', updateSkill);
router.delete('/:id', deleteSkill);

export default router;