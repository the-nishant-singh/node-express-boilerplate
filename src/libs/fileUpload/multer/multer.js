/* eslint-disable */

import multer from 'multer';
import errorResponse from '../../../utils/errorResponse';
/**
 * Multer is basically a middleware to validate any media files to check that whether the file has correct configuration
 */
const multerConfig = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 1024 * 1024 * 2,
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype === 'image/jpg' || file.mimetype === 'image/jpeg' || file.mimetype === 'image/png') {
            cb(null, true);
        } else {
            req.fileValidationError = 'file type is not valid';
            const newError = new Error('file type is not valid');
            return cb(null, false, newError);
        }
    },
});

const multerConfigForCsvXls = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 1024 * 1024 * 2,
    },
    fileFilter: (req, file, cb) => {
        if (
            file.mimetype === 'text/csv' ||
            file.mimetype === 'application/vnd.ms-excel' ||
            file.mimetype === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        ) {
            cb(null, true);
        } else {
            const newError = new Error('file type is not valid');
            cb(newError, false);
        }
    },
});

const upload = multer(multerConfig);
const uploadExcelFiles = multer(multerConfigForCsvXls);
export default upload;
export { uploadExcelFiles };
