import { query } from '../config/db.js';

export const findAllContactInfo = async ({ onlyPublic = true } = {}) => {
  const sql = onlyPublic
    ? 'SELECT * FROM contact_info WHERE is_public = TRUE ORDER BY is_primary DESC, sort_order ASC, id ASC'
    : 'SELECT * FROM contact_info ORDER BY is_primary DESC, sort_order ASC, id ASC';

  const { rows } = await query(sql);
  return rows;
};

export const findContactInfoById = async (id) => {
  const { rows } = await query('SELECT * FROM contact_info WHERE id = $1', [id]);
  return rows[0] ?? null;
};

export const insertContactInfo = async ({
  label,
  channel,
  value,
  url = null,
  is_primary = false,
  is_public = true,
  sort_order = 0,
}) => {
  const { rows } = await query(
    `INSERT INTO contact_info (
       label, channel, value, url, is_primary, is_public, sort_order
     )
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING *`,
    [label, channel, value, url, is_primary, is_public, sort_order]
  );
  return rows[0];
};

export const updateContactInfoById = async (
  id,
  { label, channel, value, url = null, is_primary = false, is_public = true, sort_order = 0 }
) => {
  const { rows } = await query(
    `UPDATE contact_info
     SET label = $1,
         channel = $2,
         value = $3,
         url = $4,
         is_primary = $5,
         is_public = $6,
         sort_order = $7,
         updated_at = NOW()
     WHERE id = $8
     RETURNING *`,
    [label, channel, value, url, is_primary, is_public, sort_order, id]
  );
  return rows[0] ?? null;
};

export const deleteContactInfoById = async (id) => {
  const { rows } = await query(
    'DELETE FROM contact_info WHERE id = $1 RETURNING *',
    [id]
  );
  return rows[0] ?? null;
};