import { cacheTag } from "next/cache";
import { createSupabaseClient } from "@/shared/api";
import { diffusorDetailedSchema, diffusorPreviewSchema } from "../model/schema";
import z from "zod";

export const allDiffusorsTag = "diffusors";
export const detailedDiffusorTags = (id: number) => [allDiffusorsTag, `diffusor-${id}`];

export const diffusorService = {
   getAllDiffusors: async () => {
      "use cache";
      cacheTag(allDiffusorsTag);

      const supabase = await createSupabaseClient();
      const { data, error } = await supabase
         .from("diffusors")
         .select("id, name, description:preview_description, price:buyout_options->0->price, image:preview_image")
         .order("id");

      if (error) {
         throw error;
      }

      const parsedResult = z.array(diffusorPreviewSchema).safeParse(data);

      if (!parsedResult.success) {
         throw parsedResult.error;
      }

      return parsedResult.data;
   },
   getDetailedDiffusor: async (id: number) => {
      "use cache";
      cacheTag(...detailedDiffusorTags(id));

      const supabase = await createSupabaseClient();
      const { data, error } = await supabase
         .from("diffusors")
         .select("id, name, description, aromaProfile:aroma_profile, aromaMood:aroma_mood, buyoutOptions:buyout_options, images")
         .eq("id", id)
         .maybeSingle();

      if (error) {
         throw error;
      }

      if (!data) {
         return null;
      }

      const parsedResult = diffusorDetailedSchema.safeParse(data);

      if (!parsedResult.success) {
         throw parsedResult.error;
      }

      return parsedResult.data;
   },
};
