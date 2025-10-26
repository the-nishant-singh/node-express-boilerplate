import * as dotenv from 'dotenv';

dotenv.config();

export const PORT = process.env.PORT;
export const NODE_ENV = process.env.NODE_ENV;
export const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY;

export const BCRYPT_CONFIG = {
    SALT_ROUNDS: process.env.BCRYPT_SALT_ROUNDS,
};

export const JWT_CONFIG = {
    SECRET: process.env.JWT_SECRET,
    EXP: process.env.JWT_EXP,
};

export const TWILIO_CONFIG = {
    ACCOUNT_SID: process.env.TWILIO_ACCOUNT_SID,
    AUTH_TOKEN: process.env.TWILIO_AUTH_TOKEN,
};

export const MQTT_CONFIG = {
    IP: process.env.MQTT_IP,
    PORT: process.env.MQTT_PORT,
    CLIENT_ID: process.env.MQTT_CLIENT_ID,
};

export const DB_CONFIG = {
    DB_HOST: process.env.DB_HOST,
    DB_USER: process.env.DB_USER,
    DB_PASS: process.env.DB_PASS,
    DB_DB: process.env.DB_DB,
};
