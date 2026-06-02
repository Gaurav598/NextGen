import express from 'express';
import { signup, login } from '../controllers/authController';
import { validateRequest } from '../middleware/validateRequest';
import { signupSchema, loginSchema } from '../schemas/authSchema';

const router = express.Router();

router.post('/signup', validateRequest(signupSchema), signup);
router.post('/login', validateRequest(loginSchema), login);

export default router;
