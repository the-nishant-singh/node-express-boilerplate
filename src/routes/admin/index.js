import { Router } from 'express';
import AuthMiddleware from '../../middleware/authMiddleware';
import userRoutes from './user';

const adminRoutes = Router();

adminRoutes.use((req, res, next) =>
    AuthMiddleware.setRoles(req, res, next, {
        admin: true,
        super_admin: true, // eslint-disable-line
    })
);

adminRoutes.use('/user', userRoutes);

export default adminRoutes;
