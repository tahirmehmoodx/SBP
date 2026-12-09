import {
  findAllCertificates,
  findCertificateById,
  findCertificateIdByTitle,
  insertCertificate,
  updateCertificateById,
  deleteCertificateById,
} from '../services/certificate_services.js';

export const getCertificates = async (req, res) => {
  try {
    const certificates = await findAllCertificates();
    return res.json(certificates);
  } catch (err) {
    console.error('Error fetching certificates:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const getCertificateById = async (req, res) => {
  try {
    const { id } = req.params;
    const certificate = await findCertificateById(id);

    if (!certificate) {
      return res.status(404).json({ error: 'Certificate not found' });
    }

    return res.json(certificate);
  } catch (err) {
    console.error('Error fetching certificate by ID:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const getCertificateByTitle = async (req, res) => {
  try {
    const { title } = req.params;
    const certificateId = await findCertificateIdByTitle(title);

    if (!certificateId) {
      return res.status(404).json({ error: 'Certificate not found' });
    }

    const certificate = await findCertificateById(certificateId);
    if (!certificate) {
      return res.status(404).json({ error: 'Certificate not found' });
    }

    return res.json(certificate);
  } catch (err) {
    console.error('Error fetching certificate by title:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const createCertificate = async (req, res) => {
  try {
    const createdCertificate = await insertCertificate(req.body);
    return res.status(201).json(createdCertificate);
  } catch (err) {
    console.error('Error creating certificate:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const updateCertificate = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedCertificate = await updateCertificateById(id, req.body);

    if (!updatedCertificate) {
      return res.status(404).json({ error: 'Certificate not found' });
    }

    return res.json(updatedCertificate);
  } catch (err) {
    console.error('Error updating certificate:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const deleteCertificate = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedCertificate = await deleteCertificateById(id);

    if (!deletedCertificate) {
      return res.status(404).json({ error: 'Certificate not found' });
    }

    return res.json(deletedCertificate);
  } catch (err) {
    console.error('Error deleting certificate:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};