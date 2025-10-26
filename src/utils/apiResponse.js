import moment from 'moment/moment';

const FOUR_HUNDRED = 400;
const TWO_HUNDRED = 200;

const errorResponse = async (errorObj, res) => {
    res.status(errorObj.status || FOUR_HUNDRED).send({
        message: errorObj.message ? errorObj.message : 'Something went wrong',
        success: false,
        error: {
            code: errorObj.status,
            timeStamp: moment().utc().format(),
            path: res?.req?.originalUrl,
            detail: errorObj.details ? errorObj.details : 'Please contact the system administrator',
        },
    });
};

const successResponse = async (successObj, data, res) => {
    res.status(successObj.status || TWO_HUNDRED).send({ success: true, message: successObj.message, data });
};

export { errorResponse, successResponse };
