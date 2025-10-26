import { HttpStatusCode } from 'axios';
import { errorResponse, successResponse } from '../../utils/apiResponse';
import ProfileValidator from '../../validations/user/profile';
import { dbConnection } from '../../database/connection';
import Hasher from '../../utils/hasher';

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
    emailAlreadyInUse: {
        status: HttpStatusCode.BadRequest,
        message: 'Email already in use',
        details: 'Please conatct the system admin',
    },
    currentPassword: {
        type: HttpStatusCode.Conflict,
        message: 'Invalid current password',
        details: 'Please provide the correct password',
    },
};

const SUCCESS = {
    profile: {
        status: HttpStatusCode.Ok,
        message: 'Fetched Successfully',
    },
    updated: {
        status: HttpStatusCode.Ok,
        message: 'Profile Edited!',
    },
};

class UserController {
    static profile = async (req, res) => {
        try {
            const user = req.user;
            delete user.password;
            successResponse(SUCCESS.profile, user, res);
        } catch (error) {
            console.error({ error });
            errorResponse(error, res);
        }
    };

    static editProfile = async (req, res) => {
        try {
            const userDetails = await ProfileValidator.update(req.body);
            const connection = dbConnection();
            const [[isEmailExits]] = await connection.query('SELECT email FROM users WHERE email = ? AND id <> ?', [userDetails.email, req.user.id]);

            if (isEmailExits) throw ERRORS.emailAlreadyInUse;

            await connection.query(`UPDATE users SET name=?, email=?, phone=?, phoneCountryCode=? WHERE id=?`, [
                userDetails.name,
                userDetails.email,
                userDetails.phone,
                userDetails.phoneCountryCode,
                req.user.id,
            ]);

            successResponse(SUCCESS.updated, {}, res);
        } catch (error) {
            console.error({ error });
            errorResponse(error, res);
        }
    };

    static updatePassword = async (req, res) => {
        try {
            const { currentPassword, newPassword } = await ProfileValidator.updatePassword(req.body);
            const connection = dbConnection();
            const [[user]] = await connection.query('SELECT password FROM users WHERE id=?', [req.user.id]);

            const valid = await Hasher.validatePassword(currentPassword, user.password);

            if (valid) {
                const hashedPassword = await Hasher.hashPassword(newPassword);
                await connection.query(`UPDATE users SET password=? WHERE id=?`, [hashedPassword, req.user.id]);
            } else {
                throw ERRORS.currentPassword;
            }

            successResponse(SUCCESS.updated, {}, res);
        } catch (error) {
            console.error({ error });
            errorResponse(error, res);
        }
    };
}

export default UserController;
