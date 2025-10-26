import mysql from 'mysql2/promise';
import { DB_CONFIG } from '../config';

let connection;

const dbConnection = () => {
    if (!connection) {
        try {
            connection = mysql.createPool({
                host: DB_CONFIG.DB_HOST,
                user: DB_CONFIG.DB_USER,
                database: DB_CONFIG.DB_DB,
                password: DB_CONFIG.DB_PASS,
            });
            console.info('Database connected!');
        } catch (error) {
            console.error('Error connecting to the database:', error.message);
            throw error;
        }
    }

    return connection;
};

export { dbConnection };
