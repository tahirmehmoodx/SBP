import { Router } from 'express';
import {
  getCertificates,
  getCertificateById,
  getCertificateByTitle,
  createCertificate,
  updateCertificate,
  deleteCertificate,
} from '../controller/certificate_controller.js';

const router = Router();

router.get('/', getCertificates);
router.get('/id/:id', getCertificateById);
router.get('/title/:title', getCertificateByTitle);
router.post('/', createCertificate);
router.put('/:id', updateCertificate);
router.delete('/:id', deleteCertificate);

export default router;