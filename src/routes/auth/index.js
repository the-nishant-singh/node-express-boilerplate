import { Router } from 'express';
// import AuthMiddleware from '../../middleware/authMiddleware';
import AuthController from '../../controller/auth';

const authRoutes = Router();

// authRoutes.use((req, res, next) =>
//   AuthMiddleware.setRoles(req, res, next, {
//     admin: true
//   })
// );

authRoutes.post('/login', AuthController.login);
authRoutes.post('/register', AuthController.register);

export default authRoutes;
