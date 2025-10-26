import { Router } from 'express';
import AuthMiddleware from '../../middleware/authMiddleware';
import UserController from '../../controller/admin/user';

const userRoutes = Router();

userRoutes.get('/', AuthMiddleware.validate, UserController.get);
userRoutes.post('/', AuthMiddleware.validate, UserController.create);
userRoutes.patch('/:id', AuthMiddleware.validate, UserController.update);
userRoutes.delete('/:id', AuthMiddleware.validate, UserController.delete);
userRoutes.put('/access/:id', AuthMiddleware.validate, UserController.updateAccess);

export default userRoutes;
