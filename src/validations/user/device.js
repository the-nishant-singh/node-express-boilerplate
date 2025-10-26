import * as yup from 'yup';

class DeviceValidator {
    static create = async obj => {
        const validationObj = yup.object().shape({
            deviceId: yup.string().required(),
            deviceType: yup.string().required(),
            deviceName: yup.string().required(),
        });
        return await validationObj.validate(obj, { stripUnknown: true });
    };

    static update = async obj => {
        const validationObj = yup.object().shape({
            deviceType: yup.string().required(),
            deviceName: yup.string().required(),
        });
        return await validationObj.validate(obj, { stripUnknown: true });
    };
}

export default DeviceValidator;
