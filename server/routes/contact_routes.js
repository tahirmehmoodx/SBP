import { Router } from 'express';
import {
  getContactInfo,
  getContactInfoById,
  createContactInfo,
  updateContactInfo,
  deleteContactInfo,
} from '../controller/contact_controller.js';

const router = Router();

router.get('/', getContactInfo);
router.get('/:id', getContactInfoById);
router.post('/', createContactInfo);
router.put('/:id', updateContactInfo);
router.delete('/:id', deleteContactInfo);

export default router;