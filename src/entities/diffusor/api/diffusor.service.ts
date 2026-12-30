import { cacheTag } from "next/cache";
import { createSupabaseClient } from "@/shared/api";
import { diffusorDetailedSchema, diffusorPreviewSchema, type DiffusorFields } from "../model/schema";
import z from "zod";
import { parseDBToDomain, parseDomainToDB } from "../model/parser";

export const allDiffusorsTag = "diffusors";
export const detailedDiffusorTag = (id: number) => `diffusor-${id}`;

export const diffusorService = {
   getAllDiffusors: async () => {
      "use cache";
      cacheTag(allDiffusorsTag);

      const supabase = await createSupabaseClient();
      const { data, error } = await supabase.from("diffusors").select("id, name, preview_description, buyout_options, preview_image").order("id");

      if (error) {
         throw error;
      }

      const parsedResult = data.map(parseDBToDomain);
      const validatedResult = z.array(diffusorPreviewSchema).safeParse(parsedResult);

      if (!validatedResult.success) {
         throw validatedResult.error;
      }

      return validatedResult.data;
   },
   getDetailedDiffusor: async (id: number) => {
      "use cache";
      cacheTag(detailedDiffusorTag(id));

      const supabase = await createSupabaseClient();
      const { data, error } = await supabase
         .from("diffusors")
         .select("id, name, description, aroma_profile, aroma_mood, buyout_options, images")
         .eq("id", id)
         .maybeSingle();

      if (error) {
         throw error;
      }

      if (!data) {
         return null;
      }

      const parsedResult = parseDBToDomain(data);
      const validatedResult = diffusorDetailedSchema.safeParse(parsedResult);

      if (!validatedResult.success) {
         throw validatedResult.error;
      }

      return validatedResult.data;
   },
   updateDiffusor: async (id: number, diffusorFields: Partial<DiffusorFields>) => {
      const parsedFields = parseDomainToDB(diffusorFields);

      const supabase = await createSupabaseClient();
      const { error } = await supabase.from("diffusors").update(parsedFields).eq("id", id);

      if (error) {
         throw error;
      }
   },
};
