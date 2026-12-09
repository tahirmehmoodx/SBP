import {
  findAllMessages,
  findMessageById,
  insertMessage,
  updateMessageStatusById,
  deleteMessageById,
} from '../services/message_service.js';

const VALID_STATUSES = ['unread', 'read', 'replied', 'archived'];

export const getMessages = async (req, res) => {
  try {
    const messages = await findAllMessages();
    return res.json(messages);
  } catch (err) {
    console.error('Error fetching messages:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const getMessageById = async (req, res) => {
  try {
    const { id } = req.params;
    const message = await findMessageById(id);

    if (!message) {
      return res.status(404).json({ error: 'Message not found' });
    }

    return res.json(message);
  } catch (err) {
    console.error('Error fetching message by ID:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const createMessage = async (req, res) => {
  try {
    const { sender_name, sender_email, message } = req.body;

    if (!sender_name?.trim() || !sender_email?.trim() || !message?.trim()) {
      return res.status(400).json({
        error: 'sender_name, sender_email, and message are required',
      });
    }

    const created = await insertMessage(req.body);
    return res.status(201).json(created);
  } catch (err) {
    console.error('Error creating message:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const updateMessageStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!VALID_STATUSES.includes(status)) {
      return res.status(400).json({
        error: `Invalid status. Allowed values: ${VALID_STATUSES.join(', ')}`,
      });
    }

    const updated = await updateMessageStatusById(id, status);

    if (!updated) {
      return res.status(404).json({ error: 'Message not found' });
    }

    return res.json(updated);
  } catch (err) {
    console.error('Error updating message status:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const deleteMessage = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await deleteMessageById(id);

    if (!deleted) {
      return res.status(404).json({ error: 'Message not found' });
    }

    return res.json(deleted);
  } catch (err) {
    console.error('Error deleting message:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};