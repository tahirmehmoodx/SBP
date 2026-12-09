import { query } from '../config/db.js';

const escapeLikePattern = (value) => value.replace(/[%_\\]/g, '\\$&');

export const findAllSkills = async () => {
  const { rows } = await query('SELECT * FROM skills ORDER BY sort_order ASC, id ASC');
  return rows;
};

export const findSkillById = async (id) => {
  const { rows } = await query('SELECT * FROM skills WHERE id = $1', [id]);
  return rows[0] ?? null;
};

export const findSkillIdByName = async (name) => {
  const pattern = `%${escapeLikePattern(name.trim())}%`;
  const { rows } = await query(
    `SELECT id
     FROM skills
     WHERE name ILIKE $1 ESCAPE '\\'
     ORDER BY CASE WHEN LOWER(name) = LOWER($2) THEN 0 ELSE 1 END, id ASC
     LIMIT 1`,
    [pattern, name.trim()]
  );
  return rows[0]?.id ?? null;
};

export const insertSkill = async ({ category, name, description, url, sort }) => {
  const { rows } = await query(
    `INSERT INTO skills (category, name, description, url, sort_order)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [category, name, description, url, sort]
  );
  return rows[0];
};

export const updateSkillById = async (id, { category, name, description, url, sort }) => {
  const { rows } = await query(
    `UPDATE skills
     SET category = $1, name = $2, description = $3, url = $4, sort_order = $5
     WHERE id = $6
     RETURNING *`,
    [category, name, description, url, sort, id]
  );
  return rows[0] ?? null;
};

export const deleteSkillById = async (id) => {
  const { rows } = await query(
    'DELETE FROM skills WHERE id = $1 RETURNING *',
    [id]
  );
  return rows[0] ?? null;
};