import { query } from '../config/db.js';

const escapeLikePattern = (value) => value.replace(/[%_\\]/g, '\\$&');

export const findAllEducations = async () => {
  const { rows } = await query(
    'SELECT * FROM education ORDER BY sort_order ASC, start_date DESC'
  );
  return rows;
};

export const findEducationById = async (id) => {
  const { rows } = await query('SELECT * FROM education WHERE id = $1', [id]);
  return rows[0] ?? null;
};

export const findEducationIdByDegree = async (degree) => {
  const pattern = `%${escapeLikePattern(degree.trim())}%`;
  const { rows } = await query(
    `SELECT id
     FROM education
     WHERE degree ILIKE $1 ESCAPE '\\'
     ORDER BY CASE WHEN LOWER(degree) = LOWER($2) THEN 0 ELSE 1 END, id ASC
     LIMIT 1`,
    [pattern, degree.trim()]
  );
  return rows[0]?.id ?? null;
};

export const insertEducation = async ({
  institution,
  degree,
  field_of_study = null,
  location = null,
  start_date,
  end_date = null,
  is_continued = false,
  obtained_marks = null,
  total_marks = null,
  grade = null,
  description = null,
  sort_order = 0,
}) => {
  const resolvedEndDate = is_continued ? null : end_date;

  const { rows } = await query(
    `INSERT INTO education (
       institution,
       degree,
       field_of_study,
       location,
       start_date,
       end_date,
       is_continued,
       obtained_marks,
       total_marks,
       grade,
       description,
       sort_order
     )
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
     RETURNING *`,
    [
      institution,
      degree,
      field_of_study,
      location,
      start_date,
      resolvedEndDate,
      is_continued,
      obtained_marks,
      total_marks,
      grade,
      description,
      sort_order,
    ]
  );
  return rows[0];
};

export const updateEducationById = async (
  id,
  {
    institution,
    degree,
    field_of_study = null,
    location = null,
    start_date,
    end_date = null,
    is_continued = false,
    obtained_marks = null,
    total_marks = null,
    grade = null,
    description = null,
    sort_order = 0,
  }
) => {
  const resolvedEndDate = is_continued ? null : end_date;

  const { rows } = await query(
    `UPDATE education
     SET institution = $1,
         degree = $2,
         field_of_study = $3,
         location = $4,
         start_date = $5,
         end_date = $6,
         is_continued = $7,
         obtained_marks = $8,
         total_marks = $9,
         grade = $10,
         description = $11,
         sort_order = $12,
         updated_at = NOW()
     WHERE id = $13
     RETURNING *`,
    [
      institution,
      degree,
      field_of_study,
      location,
      start_date,
      resolvedEndDate,
      is_continued,
      obtained_marks,
      total_marks,
      grade,
      description,
      sort_order,
      id,
    ]
  );
  return rows[0] ?? null;
};

export const deleteEducationById = async (id) => {
  const { rows } = await query(
    'DELETE FROM education WHERE id = $1 RETURNING *',
    [id]
  );
  return rows[0] ?? null;
};