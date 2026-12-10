import { query } from '../config/db.js';

export const findUserByEmail = async (email) => {
  const { rows } = await query(
    'SELECT * FROM users WHERE LOWER(email) = LOWER($1)',
    [email.trim()]
  );
  return rows[0] ?? null;
};

export const findUserById = async (id) => {
  const { rows } = await query(
    'SELECT id, name, email, role, is_active, created_at FROM users WHERE id = $1',
    [id]
  );
  return rows[0] ?? null;
};

export const insertUser = async ({ name, email, password_hash, role = 'user' }) => {
  const { rows } = await query(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES ($1, $2, $3, $4)
     RETURNING id, name, email, role, is_active, created_at`,
    [name.trim(), email.trim().toLowerCase(), password_hash, role]
  );
  return rows[0];
};