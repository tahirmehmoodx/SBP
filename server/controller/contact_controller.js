import {
  findAllContactInfo,
  findContactInfoById,
  insertContactInfo,
  updateContactInfoById,
  deleteContactInfoById,
} from '../services/contact_services.js';

export const getContactInfo = async (req, res) => {
  try {
    const onlyPublic = req.query.includeHidden !== 'true';
    const items = await findAllContactInfo({ onlyPublic });
    return res.json(items);
  } catch (err) {
    console.error('Error fetching contact info:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const getContactInfoById = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await findContactInfoById(id);

    if (!item) {
      return res.status(404).json({ error: 'Contact info not found' });
    }

    return res.json(item);
  } catch (err) {
    console.error('Error fetching contact info by ID:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const createContactInfo = async (req, res) => {
  try {
    const created = await insertContactInfo(req.body);
    return res.status(201).json(created);
  } catch (err) {
    console.error('Error creating contact info:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const updateContactInfo = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await updateContactInfoById(id, req.body);

    if (!updated) {
      return res.status(404).json({ error: 'Contact info not found' });
    }

    return res.json(updated);
  } catch (err) {
    console.error('Error updating contact info:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const deleteContactInfo = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await deleteContactInfoById(id);

    if (!deleted) {
      return res.status(404).json({ error: 'Contact info not found' });
    }

    return res.json(deleted);
  } catch (err) {
    console.error('Error deleting contact info:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};