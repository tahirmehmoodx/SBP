import {
  findAllEducations,
  findEducationById,
  findEducationIdByDegree,
  insertEducation,
  updateEducationById,
  deleteEducationById,
} from '../services/education_services.js';

export const getEducations = async (req, res) => {
  try {
    const educations = await findAllEducations();
    return res.json(educations);
  } catch (err) {
    console.error('Error fetching education records:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const getEducationById = async (req, res) => {
  try {
    const { id } = req.params;
    const education = await findEducationById(id);

    if (!education) {
      return res.status(404).json({ error: 'Education record not found' });
    }

    return res.json(education);
  } catch (err) {
    console.error('Error fetching education record by ID:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const getEducationByDegree = async (req, res) => {
  try {
    const { degree } = req.params;
    const educationId = await findEducationIdByDegree(degree);

    if (!educationId) {
      return res.status(404).json({ error: 'Education record not found' });
    }

    const education = await findEducationById(educationId);
    if (!education) {
      return res.status(404).json({ error: 'Education record not found' });
    }

    return res.json(education);
  } catch (err) {
    console.error('Error fetching education record by degree:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const createEducation = async (req, res) => {
  try {
    const createdEducation = await insertEducation(req.body);
    return res.status(201).json(createdEducation);
  } catch (err) {
    console.error('Error creating education record:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const updateEducation = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedEducation = await updateEducationById(id, req.body);

    if (!updatedEducation) {
      return res.status(404).json({ error: 'Education record not found' });
    }

    return res.json(updatedEducation);
  } catch (err) {
    console.error('Error updating education record:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const deleteEducation = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedEducation = await deleteEducationById(id);

    if (!deletedEducation) {
      return res.status(404).json({ error: 'Education record not found' });
    }

    return res.json(deletedEducation);
  } catch (err) {
    console.error('Error deleting education record:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};