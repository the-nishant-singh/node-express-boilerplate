import { Router } from 'express';
import userLRoutes from './user';
import AuthMiddleware from '../../middleware/authMiddleware';

const userRoutes = Router();

userRoutes.use((req, res, next) =>
    AuthMiddleware.setRoles(req, res, next, {
        user: true,
    })
);

userRoutes.use('/user', userLRoutes);
export default userRoutes;
