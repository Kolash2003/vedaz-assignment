import { Router } from 'express';
import { userController } from '../controllers/userController.js';
import { messageController } from '../controllers/messageController.js';

const router = Router();

router.get('/users', userController.getUsers);
router.get('/history', messageController.getHistory);

export default router;
