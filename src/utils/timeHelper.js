import * as momentTz from 'moment-timezone';

export const momentTimeFormater = date => {
    const momentDate = momentTz.tz(date, 'Europe/London');
    return momentDate;
};
