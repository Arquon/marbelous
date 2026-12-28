import z from "zod";

export const imageWithBlurDataURLSchema = z.object({
   src: z.string().min(1),
   blurDataURL: z.string().min(1),
});
