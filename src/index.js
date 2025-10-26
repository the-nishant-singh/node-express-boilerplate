import express from 'express';
import cors from 'cors';
// import { setSecretEnvs } from './libs/aws/secretsManager';
// import { checkAwsSecrets } from '@nishantsingh/verifyenv';
import { check } from '@nishantsingh/verifyenv';
import { errorResponse } from './utils/apiResponse';
import { HttpStatusCode } from 'axios';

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

const startApp = async () => {
    // const secrets = await setSecretEnvs();
    // console.log(secrets)
    const { PORT } = await import('./config');
    const { default: routes } = await import('./routes');
    const { dbConnection } = await import('./database/connection');
    const { default: registerCronsJobs } = await import('./crons');

    // checkAwsSecrets({ reverseCheck: true, secrets });
    check();
    dbConnection();
    registerCronsJobs();

    app.use('/api', routes);
    app.use('*', (req, res) => errorResponse(Errors.not, res));
    app.listen(PORT, () => console.info('Backend server is running on port', PORT));
};

startApp();
