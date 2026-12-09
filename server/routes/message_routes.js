import { Router } from 'express';
import {
  getMessages,
  getMessageById,
  createMessage,
  updateMessageStatus,
  deleteMessage,
} from '../controller/message_controller.js';

const router = Router();

router.get('/', getMessages);
router.get('/:id', getMessageById);
router.post('/', createMessage);
router.patch('/:id/status', updateMessageStatus);
router.delete('/:id', deleteMessage);

export default router;