import { Router } from 'express';
import authRoutes from './auth';
import { errorResponse } from '../utils/apiResponse';
import adminRoutes from './admin';
import userRoutes from './user';

const router = Router();
// Checking health check for api
router.get('/health-check', (req, res) => res.send('Health OK'));
router.use('/auth', authRoutes);
router.use('/admin', adminRoutes);
router.use('/user', userRoutes);

router.use((err, req, res, next) => {
    errorResponse(err, res);
    req.next = next; // unnecessary
});

export default router;
