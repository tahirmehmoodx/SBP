import { query } from '../config/db.js';

const escapeLikePattern = (value) => value.replace(/[%_\\]/g, '\\$&');

export const findAllProjects = async () => {
  const { rows } = await query(
    'SELECT * FROM projects ORDER BY sort_order ASC, created_at DESC'
  );
  return rows;
};

export const findProjectById = async (id) => {
  const { rows } = await query('SELECT * FROM projects WHERE id = $1', [id]);
  return rows[0] ?? null;
};

export const findProjectBySlug = async (slug) => {
  const { rows } = await query('SELECT * FROM projects WHERE slug = $1', [slug]);
  return rows[0] ?? null;
};

export const findProjectIdByTitle = async (title) => {
  const pattern = `%${escapeLikePattern(title.trim())}%`;
  const { rows } = await query(
    `SELECT id
     FROM projects
     WHERE title ILIKE $1 ESCAPE '\\'
     ORDER BY CASE WHEN LOWER(title) = LOWER($2) THEN 0 ELSE 1 END, id ASC
     LIMIT 1`,
    [pattern, title.trim()]
  );
  return rows[0]?.id ?? null;
};

export const insertProject = async ({
  slug,
  title,
  summary,
  tech = [],
  live_url = null,
  repo_url = null,
  status = 'draft',
  featured = false,
  sort_order = 0,
  case_study = null,
}) => {
  const { rows } = await query(
    `INSERT INTO projects (
       slug, title, summary, tech, live_url, repo_url, status, featured, sort_order, case_study
     )
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
     RETURNING *`,
    [slug, title, summary, tech, live_url, repo_url, status, featured, sort_order, case_study]
  );
  return rows[0];
};

export const updateProjectById = async (
  id,
  { slug, title, summary, tech, live_url, repo_url, status, featured, sort_order, case_study }
) => {
  const { rows } = await query(
    `UPDATE projects
     SET slug = $1,
         title = $2,
         summary = $3,
         tech = $4,
         live_url = $5,
         repo_url = $6,
         status = $7,
         featured = $8,
         sort_order = $9,
         case_study = $10,
         updated_at = NOW()
     WHERE id = $11
     RETURNING *`,
    [slug, title, summary, tech, live_url, repo_url, status, featured, sort_order, case_study, id]
  );
  return rows[0] ?? null;
};

export const deleteProjectById = async (id) => {
  const { rows } = await query(
    'DELETE FROM projects WHERE id = $1 RETURNING *',
    [id]
  );
  return rows[0] ?? null;
};