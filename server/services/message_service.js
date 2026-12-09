import { query } from '../config/db.js';

export const findAllMessages = async () => {
  const { rows } = await query(
    'SELECT * FROM contact_messages ORDER BY created_at DESC'
  );
  return rows;
};

export const findMessageById = async (id) => {
  const { rows } = await query(
    'SELECT * FROM contact_messages WHERE id = $1',
    [id]
  );
  return rows[0] ?? null;
};

export const insertMessage = async ({
  sender_name,
  sender_email,
  subject = null,
  message,
}) => {
  const { rows } = await query(
    `INSERT INTO contact_messages (sender_name, sender_email, subject, message)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [sender_name.trim(), sender_email.trim(), subject?.trim() || null, message.trim()]
  );
  return rows[0];
};

export const updateMessageStatusById = async (id, status) => {
  const { rows } = await query(
    `UPDATE contact_messages
     SET status = $1, updated_at = NOW()
     WHERE id = $2
     RETURNING *`,
    [status, id]
  );
  return rows[0] ?? null;
};

export const deleteMessageById = async (id) => {
  const { rows } = await query(
    'DELETE FROM contact_messages WHERE id = $1 RETURNING *',
    [id]
  );
  return rows[0] ?? null;
};