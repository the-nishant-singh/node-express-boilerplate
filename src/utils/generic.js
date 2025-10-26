const TEN_THOUSAND = 10000;

export const stopProcess = (timeToWait = TEN_THOUSAND) => {
    setTimeout(() => {
        process.exit();
    }, timeToWait);
};
