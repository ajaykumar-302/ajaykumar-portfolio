import { v2 as cloudinary } from 'cloudinary'

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
})

export interface UploadResult {
  url: string
  publicId: string
  width: number
  height: number
  format: string
  bytes: number
}

export async function uploadImage(
  file: Buffer | string,
  folder: string = 'portfolio',
  options: Record<string, unknown> = {}
): Promise<UploadResult> {
  const result = await cloudinary.uploader.upload(
    file instanceof Buffer
      ? `data:image/png;base64,${file.toString('base64')}`
      : file,
    {
      folder,
      resource_type: 'auto',
      ...options,
    }
  )

  return {
    url: result.secure_url,
    publicId: result.public_id,
    width: result.width,
    height: result.height,
    format: result.format,
    bytes: result.bytes,
  }
}

export async function uploadFile(
  file: Buffer,
  folder: string = 'portfolio/documents',
  fileName?: string
): Promise<UploadResult> {
  const result = await cloudinary.uploader.upload(
    `data:application/octet-stream;base64,${file.toString('base64')}`,
    {
      folder,
      resource_type: 'raw',
      public_id: fileName,
    }
  )

  return {
    url: result.secure_url,
    publicId: result.public_id,
    width: 0,
    height: 0,
    format: result.format,
    bytes: result.bytes,
  }
}

export async function deleteFile(publicId: string, resourceType: 'image' | 'raw' = 'image'): Promise<void> {
  await cloudinary.uploader.destroy(publicId, { resource_type: resourceType })
}

export function getOptimizedUrl(publicId: string, options: Record<string, unknown> = {}): string {
  return cloudinary.url(publicId, {
    fetch_format: 'auto',
    quality: 'auto',
    ...options,
  })
}

export function getTransformationUrl(
  publicId: string,
  width: number,
  height: number,
  crop: 'fill' | 'scale' | 'fit' = 'fill'
): string {
  return cloudinary.url(publicId, {
    width,
    height,
    crop,
    fetch_format: 'auto',
    quality: 'auto',
  })
}

export { cloudinary }