import { S3 } from 'aws-sdk'

export async function uploadToS3(file: File) {
  const s3 = new S3({
    accessKeyId: process.env.NEXT_PUBLIC_AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.NEXT_PUBLIC_AWS_SECRET_ACCESS_KEY!,
    endpoint: process.env.NEXT_PUBLIC_AWS_ENDPOINT!,
    s3ForcePathStyle: true,
    signatureVersion: 'v4',
    region: process.env.NEXT_PUBLIC_AWS_REGION!,
  })

  const fileKey = `${Date.now()}-${file.name.replace(' ', '-')}`

  await s3
    .putObject({
      Bucket: 'uploads',
      Key: fileKey,
      Body: file,
      ContentType: file.type,
    })
    .promise()


  return fileKey
}
