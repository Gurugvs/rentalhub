import { v2 as cloudinary } from 'cloudinary';

const enabled = Boolean(
  process.env.CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_API_KEY &&
    process.env.CLOUDINARY_API_SECRET,
);

if (enabled) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
}

export const uploadImages = async (files = []) => {
  if (!files.length) return [];
  if (!enabled) {
    return files.map((_, i) => ({
      url: `https://placehold.co/1200x800?text=Rental+Image+${i + 1}`,
      publicId: `dev-placeholder-${Date.now()}-${i}`,
    }));
  }

  const uploads = await Promise.all(
    files.map((file) =>
      cloudinary.uploader.upload(file.path, {
        folder: 'rentalhub/properties',
      }),
    ),
  );

  return uploads.map((upload) => ({
    url: upload.secure_url,
    publicId: upload.public_id,
  }));
};
