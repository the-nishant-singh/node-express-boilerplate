import Datauri from 'datauri';
const datauri = new Datauri();
const datauriFunction = (originalname, buffer) => {
    const extname = require('path').extname(originalname);
    return datauri.format(extname, buffer).content;
};
export default datauriFunction;
