import * as yup from 'yup';

const EIGHT = 8;
class UserValidator {
    static create = async obj => {
        const validationObj = yup.object().shape({
            name: yup.string().required(),
            email: yup.string().email().required(),
            phone: yup.string().required(),
            phoneCountryCode: yup.string().required(),
            password: yup.string().required().min(EIGHT),
            userRole: yup.string().required(),
        });
        return await validationObj.validate(obj, { stripUnknown: true });
    };

    static update = async obj => {
        const validationObj = yup.object().shape({
            name: yup.string().required(),
            email: yup.string().email().required(),
            phone: yup.string().required(),
            phoneCountryCode: yup.string().required(),
            password: yup.string().min(EIGHT).nullable(),
            userRole: yup.string().required(),
        });
        return await validationObj.validate(obj, { stripUnknown: true });
    };

    static access = async obj => {
        const validationObj = yup.object().shape({
            access: yup.boolean().required(),
        });
        return await validationObj.validate(obj, { stripUnknown: true });
    };
}

export default UserValidator;
