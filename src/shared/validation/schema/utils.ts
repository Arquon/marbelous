import z from "zod";

export const imageWithBlurDataURLSchema = z.object({
   src: z.string().min(1),
   blurDataURL: z.string().min(1).optional(),
});

export type ImageWithBlurDataURL = z.infer<typeof imageWithBlurDataURLSchema>;

export const webhookRequestSchema = z.discriminatedUnion("type", [
   z.object({
      type: z.enum(["INSERT", "UPDATE"]),
      data: z.record(z.string(), z.unknown()),
   }),
   z.object({
      type: z.enum(["DELETE"]),
   }),
]);

export type WebhookRequestSchema = z.infer<typeof webhookRequestSchema>;
