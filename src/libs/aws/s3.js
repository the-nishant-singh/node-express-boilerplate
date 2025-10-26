import * as AWS from 'aws-sdk';

const s3 = new AWS.S3();

const uploadFileContentWithName = async (bucket, fileContent, fileName, contentType) => {
    const params = {
        Bucket: bucket,
        Key: fileName, // File name you want to save as in S3
        Body: fileContent,
        ContentType: contentType,
    };
    const data = await s3.upload(params).promise();
    return data;
};

const deleteBackups = async (fileName, bucket) => {
    const params = {
        Bucket: bucket,
        Key: fileName, // File name save in S3
    };
    await s3.deleteObject(params).promise();
};

const startMultipartUpload = async (fileName, bucket) => {
    const params = {
        Bucket: bucket,
        Key: fileName, // File name save in S3
    };
    const uploadData = await s3.createMultipartUpload(params).promise();
    return uploadData;
};

const uploadPartForMultipartUpload = async (buffer, uploadId, partNumber, fileName, bucket) => {
    const params = {
        Bucket: bucket,
        Key: fileName, // File name save in S3
        Body: buffer,
        PartNumber: partNumber, // Any number from one to 10.000
        UploadId: uploadId, // UploadId returned from the startMultipartUpload method
    };
    const data = await s3.uploadPart(params).promise();
    return { ...data, PartNumber: partNumber };
};

const completeMultipartUpload = async (uploadId, parts, fileName, bucket) => {
    const params = {
        Bucket: bucket,
        Key: fileName, // File name save in S3
        UploadId: uploadId,
        MultipartUpload: {
            Parts: parts,
        },
    };
    await s3.completeMultipartUpload(params).promise();
};

export { uploadFileContentWithName, deleteBackups, startMultipartUpload, uploadPartForMultipartUpload, completeMultipartUpload };
