import { Router } from 'express';
import AuthMiddleware from '../../middleware/authMiddleware';
import DeviceController from '../../controller/user/device';

const deviceRoutes = Router();

deviceRoutes.get('/', AuthMiddleware.validate, DeviceController.get);
deviceRoutes.get('/with-last-reported', AuthMiddleware.validate, DeviceController.getWithLastReported);
deviceRoutes.post('/', AuthMiddleware.validate, DeviceController.create);
deviceRoutes.patch('/:id', AuthMiddleware.validate, DeviceController.update);
deviceRoutes.delete('/:id', AuthMiddleware.validate, DeviceController.delete);

export default deviceRoutes;
