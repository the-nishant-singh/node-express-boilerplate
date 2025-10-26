import { HttpStatusCode } from 'axios';
import Hasher from '../../utils/hasher';
import AuthValidator from '../../validations/auth';
import { errorResponse, successResponse } from '../../utils/apiResponse';
import TokenProvider from '../../utils/tokenProvider';
import { USER_ROLE } from '../../utils/constants';
import { dbConnection } from '../../database/connection';

const ERRORS = {
    noUser: {
        status: HttpStatusCode.Forbidden,
        message: 'Please check email and password and try again.',
        details: 'Please enter the right details for login ',
    },
    noAccess: {
        status: HttpStatusCode.NotAcceptable,
        message: 'Access Denied',
        details: 'Please conatct the system admin',
    },
    userExixts: {
        status: HttpStatusCode.Forbidden,
        message: 'Email already in use.',
        details: 'Please enter the right details to register.',
    },
};

const SUCCESS = {
    login: {
        status: HttpStatusCode.Ok,
        message: 'Logged in Successfully',
    },
    register: {
        status: HttpStatusCode.Ok,
        message: 'Registered Successfully',
    },
};

class AuthController {
    static login = async (req, res) => {
        try {
            const { email, password } = await AuthValidator.login(req.body);
            const connection = dbConnection();
            const [[user]] = await connection.query('SELECT * FROM users WHERE email=?', [email]);
            if (!user) throw ERRORS.noUser;
            const matchResult = await Hasher.validatePassword(password, user.password);
            if (!matchResult) throw ERRORS.noUser;
            const token = await TokenProvider.getToken(user);

            if (user.userRole === USER_ROLE.SUPER_ADMIN) {
                // do something later
            } else if (!user.hasAccess) throw ERRORS.noAccess;

            user.password = undefined;

            const data = {
                user,
                token,
            };

            successResponse(SUCCESS.login, data, res);
        } catch (error) {
            console.error({ error });
            errorResponse(error, res);
        }
    };

    static register = async (req, res) => {
        try {
            const { name, email, phone, password } = await AuthValidator.register(req.body);
            const connection = dbConnection();
            const [[user]] = await connection.query('SELECT * FROM users WHERE email=?', [email]);

            if (user) throw ERRORS.userExixts;

            const newUser = {
                name,
                email,
                phone,
                password: await Hasher.hashPassword(password),
                userRole: 'user',
                hasAccess: true,
            };

            await connection.query('INSERT INTO users SET name=?,email=?,phone=?,password=?,userRole=?,hasAccess=?', [
                newUser.name,
                newUser.email,
                newUser.phone,
                newUser.password,
                newUser.userRole,
                newUser.hasAccess,
            ]);
            successResponse(SUCCESS.register, {}, res);
        } catch (error) {
            console.error({ error });
            errorResponse(error, res);
        }
    };
}

export default AuthController;
