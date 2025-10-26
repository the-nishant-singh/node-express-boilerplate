import { HttpStatusCode } from 'axios';
import { errorResponse, successResponse } from '../../utils/apiResponse';
import UserValidator from '../../validations/admin/users';
import Hasher from '../../utils/hasher';
import { dbConnection } from '../../database/connection';

const SUCCESS = {
    fetched: {
        status: HttpStatusCode.Ok,
        message: 'Fetched Successfully',
    },
    created: {
        status: HttpStatusCode.Created,
        message: 'Created Successfully',
    },
    updated: {
        status: HttpStatusCode.Accepted,
        message: 'Updated Successfully',
    },
    deleted: {
        status: HttpStatusCode.Accepted,
        message: 'Deleted Successfully',
    },
};

const ERRORS = {
    userExists: {
        status: HttpStatusCode.Conflict,
        message: 'User already exists',
        details: 'Please contact the administrator',
    },
};

class UserController {
    static get = async (req, res) => {
        try {
            const { limit, skip } = req.query;
            const connection = dbConnection();
            const [countRows] = await connection.query('SELECT COUNT(*) AS total FROM users WHERE userRole != ?', ['super_admin']);
            const total = countRows[0].total;
            const [users] = await connection.query(
                'SELECT id, name, email, phone, phoneCountryCode, userRole, hasAccess FROM users WHERE userRole != ? ORDER BY id DESC LIMIT ? OFFSET ?',
                ['super_admin', Number(limit), Number(skip)]
            );
            successResponse(SUCCESS.fetched, { users, total }, res);
        } catch (error) {
            errorResponse(error, res);
        }
    };

    static create = async (req, res) => {
        try {
            const { name, email, phone, phoneCountryCode, password, userRole } = await UserValidator.create(req.body);
            const connection = dbConnection();
            const [[existingUser]] = await connection.query('SELECT * FROM users WHERE email = ?', [email]);
            if (existingUser) throw ERRORS.userExists;
            const user = {
                name,
                email,
                phone,
                phoneCountryCode,
                password: await Hasher.hashPassword(password),
                userRole,
                hasAccess: true,
            };
            await connection.query('INSERT INTO users SET name=?,email=?,phone=?,phoneCountryCode=?,password=?,userRole=?,hasAccess=?', [
                user.name,
                user.email,
                user.phone,
                user.phoneCountryCode,
                user.password,
                user.userRole,
                user.hasAccess,
            ]);
            successResponse(SUCCESS.created, {}, res);
        } catch (error) {
            errorResponse(error, res);
        }
    };

    static update = async (req, res) => {
        try {
            const { name, email, phone, phoneCountryCode, password, userRole } = await UserValidator.update(req.body);
            const { id } = req.params;
            const user = {
                name,
                email,
                phone,
                phoneCountryCode,
                userRole,
            };
            if (password) user.password = await Hasher.hashPassword(password);
            const connection = dbConnection();
            await connection.query(
                `UPDATE users SET name=?, email=?, phone=?, phoneCountryCode=?, userRole=? ${password ? `,password="${user.password}"` : ''} WHERE id=?`,
                [user.name, user.email, user.phone, user.phoneCountryCode, user.userRole, id]
            );
            successResponse(SUCCESS.updated, {}, res);
        } catch (error) {
            errorResponse(error, res);
        }
    };

    static delete = async (req, res) => {
        try {
            const { id } = req.params;
            const connection = dbConnection();
            await connection.query('DELETE FROM users WHERE id=?', [id]);
            successResponse(SUCCESS.deleted, {}, res);
        } catch (error) {
            errorResponse(error, res);
        }
    };

    static updateAccess = async (req, res) => {
        try {
            const { id } = req.params;
            const { access } = await UserValidator.access(req.body);
            const connection = dbConnection();
            await connection.query('UPDATE users SET hasAccess=? WHERE id=?', [access, id]);
            successResponse(SUCCESS.updated, {}, res);
        } catch (error) {
            errorResponse(error, res);
        }
    };
}

export default UserController;
