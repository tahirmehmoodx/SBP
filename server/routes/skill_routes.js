import { Router } from 'express';
import { getAllSkills, getSkillById, getSkillByName, createNewSkill, updateSkillById, deleteSkillById } from '../controller/skill_controller.js';


const router = Router();

router.get('/', getAllSkills);
router.get("/id/:slug", getSkillById);
router.get("/:name", getSkillByName);
router.post('/', createNewSkill);
router.put('/:id', updateSkillById);
router.delete('/:id', deleteSkillById);



export default router;