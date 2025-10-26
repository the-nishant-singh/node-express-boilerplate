import sgMail from '@sendgrid/mail';
import { SENDGRID_API_KEY } from '../../config';

sgMail.setApiKey(SENDGRID_API_KEY);

const sendDynamicMail = async (to, subject, templateId, dynamicTemplateData) => {
    const msg = {
        to,
        from: 'sample@example.com',
        subject,
        dynamicTemplateData,
        templateId,
    };

    const response = await sgMail.send(msg);
    return { success: true, data: response };
};

export { sendDynamicMail };
