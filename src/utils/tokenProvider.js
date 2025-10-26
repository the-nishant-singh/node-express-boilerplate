import jwt from 'jsonwebtoken';
import { JWT_CONFIG } from '../config';

class TokenProvider {
    static getToken = async user => {
        const token = await jwt.sign(
            {
                id: user.id,
            },
            JWT_CONFIG.SECRET,
            {
                expiresIn: JWT_CONFIG.EXP,
            }
        );

        return token;
    };

    static verifyToken = async token => {
        try {
            const decoded = await jwt.verify(token, JWT_CONFIG.SECRET);
            return decoded;
        } catch (error) {
            if (error.name === 'TokenExpiredError') error.message = 'Session expired, please login again';
            throw error;
        }
    };
}

export default TokenProvider;
