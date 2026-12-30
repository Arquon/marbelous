import { getBlurDataURL } from "@/shared/lib/server";
import type { ImageWithBlurDataURL } from "@/shared/validation";

type CalculateDiffusorBlurImagesParams = {
   images: ImageWithBlurDataURL[];
   previewImage: ImageWithBlurDataURL;
};

export async function calculateDiffusorImagesWithBlur({ images, previewImage }: CalculateDiffusorBlurImagesParams) {
   const shouldUploadBlurImages = images.some((image) => !image.blurDataURL) || !previewImage.blurDataURL;

   if (!shouldUploadBlurImages) return { images: null, previewImage: null, shouldUploadBlurImages };

   const ensureBlurDataURL = async (image: ImageWithBlurDataURL) => {
      if (image.blurDataURL) return image;
      return { ...image, blurDataURL: await getBlurDataURL({ src: image.src }) };
   };

   const imagesPromises = images.map(ensureBlurDataURL);

   const previewImagePromise = ensureBlurDataURL(previewImage);

   const [previewImageResult, ...imagesResult] = await Promise.all([previewImagePromise, ...imagesPromises]);

   return { images: imagesResult, previewImage: previewImageResult, shouldUploadBlurImages };
}
