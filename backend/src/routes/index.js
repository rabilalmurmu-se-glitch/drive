import express from 'express';
import authRoutes from './auth.routes.js';
import userRouters from './user.routes.js';
import fileRouters from './file.routes.js';

const router = express.Router();

router.use('/auth', authRoutes);
router.use("/users", userRouters);
router.use("/files", fileRouters);


export default router;