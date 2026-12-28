import { imageWithBlurDataURLSchema } from "@/shared/validation";
import z from "zod";

export const diffusorPreviewSchema = z.object({
   id: z.number().int(),
   name: z.string().min(1),
   description: z.string().min(1),
   price: z.number().nonnegative(),
   image: imageWithBlurDataURLSchema,
});

const buyoutOptionSchema = z.object({
   size: z.string().min(1),
   price: z.number().nonnegative(),
});

export const diffusorDetailedSchema = z.object({
   id: z.number().int(),
   name: z.string().min(1),
   description: z.string().min(1),
   aromaProfile: z.string().min(1),
   aromaMood: z.string().min(1),
   buyoutOptions: z.array(buyoutOptionSchema).min(1),
   images: z.array(imageWithBlurDataURLSchema).min(1),
});

export type DiffusorPreview = z.infer<typeof diffusorPreviewSchema>;
export type DiffusorDetailed = z.infer<typeof diffusorDetailedSchema>;
