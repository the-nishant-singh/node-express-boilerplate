import { Router } from 'express';
import AuthMiddleware from '../../middleware/authMiddleware';
import RawLogController from '../../controller/user/rawLogs';

const rawLogRoutes = Router();

rawLogRoutes.get('/', AuthMiddleware.validate, RawLogController.get);

export default rawLogRoutes;
