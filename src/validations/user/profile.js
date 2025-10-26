import * as yup from 'yup';

const EIGHT = 8;
const FOURTY = 40;

class ProfileValidator {
    static update = async obj => {
        const validationObj = yup.object().shape({
            name: yup.string().required(),
            email: yup.string().email().required(),
            phone: yup.string().required(),
            phoneCountryCode: yup.string().required(),
        });
        return await validationObj.validate(obj, { stripUnknown: true });
    };

    static updatePassword = async obj => {
        const update = yup.object({
            currentPassword: yup.string().required(),
            newPassword: yup.string().required().min(EIGHT).max(FOURTY),
            confirmNewPassword: yup
                .string()
                .oneOf([yup.ref('newPassword')], "Passwords don't match")
                .required(),
        });
        return await update.validate(obj, { stripUnknown: true });
    };
}

export default ProfileValidator;
