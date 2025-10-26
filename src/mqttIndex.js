import { checkAwsSecrets } from '@nishantsingh/verifyenv';
import { setSecretEnvs } from './libs/aws/secretsManager';

const startMqtttSubscriber = async () => {
    const secrets = await setSecretEnvs();
    const { default: mqttSubscriber } = await import('./libs/mqtt/mqtt');
    const { dbConnection } = await import('./database/connection');

    checkAwsSecrets({ reverseCheck: true, secrets });
    const connection = dbConnection();
    mqttSubscriber(connection);
};

startMqtttSubscriber();
