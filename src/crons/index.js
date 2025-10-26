import { CronJob } from 'cron';
import { NODE_ENV } from '../config';
import sampleCron from './sampleCron';

const jobs = [...sampleCron];

const registerCronsJobs = () => {
    if (NODE_ENV === 'PROD') {
        jobs.forEach(job => {
            new CronJob(job.cronPattern, job.triggerFunc, null, true, job.timezone);
        });
    }
};

export default registerCronsJobs;
