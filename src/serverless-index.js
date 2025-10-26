import express from 'express';
import cors from 'cors';
import { errorResponse } from './utils/apiResponse';
import { HttpStatusCode } from 'axios';
import serverless from 'serverless-http';
import routes from './routes';

const Errors = {
    not: {
        status: HttpStatusCode.NotFound,
        message: 'No Route Found!',
        details: 'Please contact administrator for details!',
    },
};

const app = express();
app.use(express.json());
app.use(cors());

// const { PORT, CORS_CONFIG } = await import('./config');
// const { default: routes } = await import('./routes');
app.use('/api', routes);
app.use('*', (req, res) => errorResponse(Errors.not, res));

module.exports.handler = serverless(app);
