import { fetchAllSkills, fetchSkillById, fetchSkillId, createSkill, updateSkill, deleteSkill } from '../services/skill_services.js';

export const getAllSkills = async (req, res) => {
    try {
        const skills = await fetchAllSkills(req, res);
        console.log('Fetched skills:', skills);
        res.json(skills);
    } catch (err) {
        console.error('Error fetching skills:', err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

export const getSkillById = async (req, res) => {
    try {
        const skillId = req.params.id;
        const skill = await fetchSkillById(skillId);    
        res.json(skill);
    } catch(err){
        console.error('Error fetching skill by ID:', err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

export const getSkillByName = async (req, res) => {
    try {
        const skillId = await fetchSkillId(req.params.name);
        const result = await fetchSkillById(skillId);
        res.json(result);
    } catch(err){
        console.error('Error fetching skill by name:', err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

export const createNewSkill = async (req, res) => {
    try {
        const skillData = req.body;
        const newSkill = await createSkill(skillData);
        res.status(201).json(newSkill);
    } catch (err) {
        console.error('Error creating skill:', err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

export const updateSkillById = async (req, res) => {
    try {
        const skillId = req.params.id;
        const skillData = req.body;
        const updatedSkill = await updateSkill(skillId, skillData);
        res.json(updatedSkill);
    } catch (err) {
        console.error('Error updating skill:', err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

export const deleteSkillById = async (req, res) => {
    try {
        const skillId = req.params.id;
        const deletedSkill = await deleteSkill(skillId);
        res.json(deletedSkill);
    } catch (err) {
        console.error('Error deleting skill: ', err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}