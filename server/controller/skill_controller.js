import {
  findAllSkills,
  findSkillById,
  findSkillIdByName,
  insertSkill,
  updateSkillById,
  deleteSkillById,
} from '../services/skill_services.js';

export const getSkills = async (req, res) => {
  try {
    const skills = await findAllSkills();
    return res.json(skills);
  } catch (err) {
    console.error('Error fetching skills:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const getSkillById = async (req, res) => {
  try {
    const { id } = req.params;
    const skill = await findSkillById(id);

    if (!skill) {
      return res.status(404).json({ error: 'Skill not found' });
    }

    return res.json(skill);
  } catch (err) {
    console.error('Error fetching skill by ID:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const getSkillByName = async (req, res) => {
  try {
    const { name } = req.params;
    const skillId = await findSkillIdByName(name);

    if (!skillId) {
      return res.status(404).json({ error: 'Skill not found' });
    }

    const skill = await findSkillById(skillId);
    if (!skill) {
      return res.status(404).json({ error: 'Skill not found' });
    }

    return res.json(skill);
  } catch (err) {
    console.error('Error fetching skill by name:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const createSkill = async (req, res) => {
  try {
    const createdSkill = await insertSkill(req.body);
    return res.status(201).json(createdSkill);
  } catch (err) {
    console.error('Error creating skill:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const updateSkill = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedSkill = await updateSkillById(id, req.body);

    if (!updatedSkill) {
      return res.status(404).json({ error: 'Skill not found' });
    }

    return res.json(updatedSkill);
  } catch (err) {
    console.error('Error updating skill:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const deleteSkill = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedSkill = await deleteSkillById(id);

    if (!deletedSkill) {
      return res.status(404).json({ error: 'Skill not found' });
    }

    return res.json(deletedSkill);
  } catch (err) {
    console.error('Error deleting skill:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};