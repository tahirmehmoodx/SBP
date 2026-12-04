import { query } from '../config/db.js';

export const fetchAllSkills = async (req, res) => {
    const result = await query('SELECT * FROM skills');
    return result.rows;
};

export const fetchSkillById = async (id) => {
    const result = await query('SELECT * FROM skills WHERE id = $1', [id]);
    return result.rows[0];
};

export const fetchSkillId = async (name) =>{
    const result = await query("SELECT id from skills WHERE name == $1", [name])
    return result
}

export const createSkill = async (skillData) => {
    const { category, name, description, url, sort } = skillData;
    const result = await query('INSERT INTO skills (category, name, description, url, sort) VALUES ($1, $2, $3, $4, $5) RETURNING *', [category, name, description, url, sort]);
    return result.rows[0];
}

export const updateSkill = async (id, skillData) => {
    const { category, name, description, url, sort } = skillData;
    const result = await query('UPDATE skills SET category = $1, name = $2, description = $3, url = $4, sort = $5 WHERE id = $6 RETURNING *', [category, name, description, url, sort, id]);
    return result.rows[0];
}

export const deleteSkill = async (id) => {
    const result = await query('DELETE FROM skills WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
}