const { S3Client } = require('@aws-sdk/client-s3');

const b2Client = new S3Client({
  endpoint: process.env.B2_ENDPOINT,
  region: process.env.B2_REGION,
  credentials: {
    accessKeyId: process.env.B2_KEY_ID,
    secretAccessKey: process.env.B2_APPLICATION_KEY,
  },
  forcePathStyle: false,
});

module.exports = { b2Client, BUCKET: process.env.B2_BUCKET_NAME, BUCKET_URL: process.env.B2_BUCKET_URL };
