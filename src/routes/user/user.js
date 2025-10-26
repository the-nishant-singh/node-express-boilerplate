import { Router } from 'express';
import AuthMiddleware from '../../middleware/authMiddleware';
import UserController from '../../controller/user/user';

const userRoutes = Router();

userRoutes.use((req, res, next) =>
    AuthMiddleware.setRoles(req, res, next, {
        admin: true,
        user: true,
        super_admin: true, // eslint-disable-line
    })
);

userRoutes.get('/profile', AuthMiddleware.validate, UserController.profile);
userRoutes.patch('/edit-profile', AuthMiddleware.validate, UserController.editProfile);
userRoutes.put('/update-password', AuthMiddleware.validate, UserController.updatePassword);

export default userRoutes;
