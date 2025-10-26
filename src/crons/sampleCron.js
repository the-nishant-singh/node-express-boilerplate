const sampleCron = async () => {
    try {
        // do something
    } catch (err) {
        console.info('error in sampleCron >>>>>>>>');
        console.error(err);
    }
};

export default [
    {
        cronPattern: `30 5 * * *`,
        triggerFunc: sampleCron,
        timezone: 'Europe/London',
    },
];
