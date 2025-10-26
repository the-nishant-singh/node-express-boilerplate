import TokenProvider from '../utils/tokenProvider';
import { HttpStatusCode } from 'axios';
import { errorResponse } from '../utils/apiResponse';
import { USER_ROLE } from '../utils/constants';
import { dbConnection } from '../database/connection';

const ERRORS = {
    default: {
        status: HttpStatusCode.Unauthorized,
        message: 'Please login again to continue.',
        details: 'Please provide login details to continue',
    },
    privilege: {
        status: HttpStatusCode.Unauthorized,
        message: 'You have no permission to make this request.',
        details: 'Please contact the administrator',
    },
    noAccess: {
        status: HttpStatusCode.NotAcceptable,
        message: 'Access Denied',
        details: 'Please contact the administrator',
    },
};

class AuthMiddleware {
    roles = {};

    static async setRoles(req, res, next, roles) {
        req.routeRoles = roles;
        next();
    }

    // this function is used for checking token validation and privilage
    static async validate(req, res, next) {
        try {
            const token = String(req.headers.authorization).split(' ')[1];

            if (!token || token === 'null') throw ERRORS.default;

            const decoded = await TokenProvider.verifyToken(token);
            const connection = dbConnection();
            const [[user]] = await connection.query('SELECT * FROM users WHERE id=?', [decoded.id]);

            if (!user) throw ERRORS.default;

            req.user = user;

            if (user.userRole === USER_ROLE.SUPER_ADMIN) {
                // do something later
            } else if (!user.hasAccess) throw ERRORS.noAccess;

            if (!req.routeRoles[user.userRole]) throw ERRORS.privilege;

            return next();
        } catch (error) {
            console.error(error);
            return errorResponse(error || ERRORS.default, res, new Error().stack);
        }
    }
}

export default AuthMiddleware;
