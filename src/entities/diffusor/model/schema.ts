import { imageWithBlurDataURLSchema } from "@/shared/validation";
import z from "zod";

const buyoutOptionSchema = z.object({
   size: z.string().min(1),
   price: z.number().nonnegative(),
});

export const diffusorSchema = z.object({
   id: z.number().int(),
   name: z.string().min(1),
   description: z.string().min(1),
   previewDescription: z.string().min(1),
   aromaProfile: z.string().min(1),
   aromaMood: z.string().min(1),
   buyoutOptions: z.array(buyoutOptionSchema).min(1),
   images: z.array(imageWithBlurDataURLSchema).min(1),
   previewImage: imageWithBlurDataURLSchema,
   createdAt: z.string(),
});
export type Diffusor = z.infer<typeof diffusorSchema>;

export const diffusorPreviewSchema = diffusorSchema
   .pick({
      id: true,
      name: true,
      previewDescription: true,
      buyoutOptions: true,
      previewImage: true,
   })
   .transform((previewDiffusor) => ({
      ...previewDiffusor,
      description: previewDiffusor.previewDescription,
      price: previewDiffusor.buyoutOptions[0].price,
      image: previewDiffusor.previewImage,
   }));
export type DiffusorPreview = z.infer<typeof diffusorPreviewSchema>;

export const diffusorDetailedSchema = diffusorSchema.pick({
   id: true,
   name: true,
   description: true,
   aromaProfile: true,
   aromaMood: true,
   buyoutOptions: true,
   images: true,
});
export type DiffusorDetailed = z.infer<typeof diffusorDetailedSchema>;

export const diffusorFieldsSchema = diffusorSchema.omit({
   id: true,
   createdAt: true,
});
export type DiffusorFields = z.infer<typeof diffusorFieldsSchema>;

export const diffusorImagesSchema = diffusorSchema.pick({ images: true, previewImage: true });
export type DiffusorImages = z.infer<typeof diffusorImagesSchema>;
