import express from 'express';
import authRoutes from './auth.routes.js';
import userRouters from './user.routes.js';

const router = express.Router();

router.use('/auth', authRoutes);
router.use("/users", userRouters);





export default router;