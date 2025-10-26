import * as yup from 'yup';

const EIGHT = 8;

class AuthValidator {
    static login = async obj => {
        const validationObj = yup.object().shape({
            email: yup.string().email().required(),
            password: yup.string().required(),
        });
        return await validationObj.validate(obj, { stripUnknown: true });
    };

    static register = async obj => {
        const validationObj = yup.object().shape({
            name: yup.string().required(),
            email: yup.string().email().required(),
            phone: yup.string().required(),
            password: yup.string().min(EIGHT, 'Password should be at least 8 char long.').required(),
        });
        return await validationObj.validate(obj, { stripUnknown: true });
    };
}

export default AuthValidator;
