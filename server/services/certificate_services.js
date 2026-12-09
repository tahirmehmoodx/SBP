import { query } from '../config/db.js';

const escapeLikePattern = (value) => value.replace(/[%_\\]/g, '\\$&');

export const findAllCertificates = async () => {
  const { rows } = await query(
    'SELECT * FROM certificates ORDER BY sort_order ASC, issue_date DESC'
  );
  return rows;
};

export const findCertificateById = async (id) => {
  const { rows } = await query('SELECT * FROM certificates WHERE id = $1', [id]);
  return rows[0] ?? null;
};

export const findCertificateIdByTitle = async (title) => {
  const pattern = `%${escapeLikePattern(title.trim())}%`;
  const { rows } = await query(
    `SELECT id
     FROM certificates
     WHERE title ILIKE $1 ESCAPE '\\'
     ORDER BY CASE WHEN LOWER(title) = LOWER($2) THEN 0 ELSE 1 END, id ASC
     LIMIT 1`,
    [pattern, title.trim()]
  );
  return rows[0]?.id ?? null;
};

export const insertCertificate = async ({
  title,
  issuer,
  credential_id = null,
  credential_url = null,
  image_url = null,
  issue_date,
  expiry_date = null,
  does_not_expire = true,
  description = null,
  sort_order = 0,
}) => {
  const resolvedExpiryDate = does_not_expire ? null : expiry_date;

  const { rows } = await query(
    `INSERT INTO certificates (
       title,
       issuer,
       credential_id,
       credential_url,
       image_url,
       issue_date,
       expiry_date,
       does_not_expire,
       description,
       sort_order
     )
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
     RETURNING *`,
    [
      title,
      issuer,
      credential_id,
      credential_url,
      image_url,
      issue_date,
      resolvedExpiryDate,
      does_not_expire,
      description,
      sort_order,
    ]
  );
  return rows[0];
};

export const updateCertificateById = async (
  id,
  {
    title,
    issuer,
    credential_id = null,
    credential_url = null,
    image_url = null,
    issue_date,
    expiry_date = null,
    does_not_expire = true,
    description = null,
    sort_order = 0,
  }
) => {
  const resolvedExpiryDate = does_not_expire ? null : expiry_date;

  const { rows } = await query(
    `UPDATE certificates
     SET title = $1,
         issuer = $2,
         credential_id = $3,
         credential_url = $4,
         image_url = $5,
         issue_date = $6,
         expiry_date = $7,
         does_not_expire = $8,
         description = $9,
         sort_order = $10,
         updated_at = NOW()
     WHERE id = $11
     RETURNING *`,
    [
      title,
      issuer,
      credential_id,
      credential_url,
      image_url,
      issue_date,
      resolvedExpiryDate,
      does_not_expire,
      description,
      sort_order,
      id,
    ]
  );
  return rows[0] ?? null;
};

export const deleteCertificateById = async (id) => {
  const { rows } = await query(
    'DELETE FROM certificates WHERE id = $1 RETURNING *',
    [id]
  );
  return rows[0] ?? null;
};