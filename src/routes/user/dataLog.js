import { Router } from 'express';
import AuthMiddleware from '../../middleware/authMiddleware';
import DataLogController from '../../controller/user/dataLog';

const dataLogRoutes = Router();

dataLogRoutes.get('/', AuthMiddleware.validate, DataLogController.get);
dataLogRoutes.get('/last-three', AuthMiddleware.validate, DataLogController.getLastThreevalues);
dataLogRoutes.get('/last-reported', AuthMiddleware.validate, DataLogController.getLastReported);

export default dataLogRoutes;
