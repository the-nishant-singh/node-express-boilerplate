import twilio from 'twilio';
import { TWILIO_CONFIG } from '../../config';

const client = new twilio(TWILIO_CONFIG.ACCOUNT_SID, TWILIO_CONFIG.AUTH_TOKEN);

const sendSms = async (toNumber, messageBody) => {
    const message = await client.messages.create({
        body: messageBody,
        from: '+4455665566',
        to: toNumber,
    });
    console.info(`Message sent! SID: ${message.sid}`);
};

export { sendSms };
