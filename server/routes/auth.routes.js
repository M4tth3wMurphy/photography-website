import express from 'express';
import { registerUser, loginUser } from '../controllers/auth.controller.js';
import { protect } from '../middleware/auth.middleware.js';
import { getMe } from '../controllers/auth.controller.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/me', protect, getMe);

export default router;