/* eslint-disable */

import AWS from 'aws-sdk';
import * as dotenv from 'dotenv';

dotenv.config();

const getSecretValue = async () => {
    const region = 'ap-south-1';
    const client = new AWS.SecretsManager({ region });
    const SecretId = `sensor-data-portal/${process.env.SECRET_ENV || 'local'}`;
    const secrets = await client.getSecretValue({ SecretId }).promise();
    if (secrets.SecretString) {
        return JSON.parse(secrets.SecretString);
    }
    return {};
};

const setSecretEnvs = async () => {
    const secrets = await getSecretValue();
    Object.keys(secrets).forEach(function (key) {
        process.env[key] = secrets[key];
    });
    return secrets;
};

export { setSecretEnvs };
