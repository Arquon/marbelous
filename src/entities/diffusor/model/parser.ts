import type { Tables } from "@/shared/api";
import type { Diffusor, DiffusorFields } from "./schema";

const FIELD_MAP = {
   id: "id",
   name: "name",
   description: "description",
   previewDescription: "preview_description",
   aromaProfile: "aroma_profile",
   aromaMood: "aroma_mood",
   buyoutOptions: "buyout_options",
   images: "images",
   previewImage: "preview_image",
   createdAt: "created_at",
} as const satisfies Record<keyof Diffusor, keyof Tables<"diffusors">>;

type DomainKey = keyof typeof FIELD_MAP;
type DBKey = (typeof FIELD_MAP)[DomainKey];

type DiffusorFromDB<T> = {
   [K in DomainKey as (typeof FIELD_MAP)[K] extends keyof T ? K : never]: T[(typeof FIELD_MAP)[K] & keyof T];
};

type DiffusorToDB<T extends Partial<DiffusorFields>> = {
   [K in keyof T & DomainKey as (typeof FIELD_MAP)[K]]: T[K];
};

export function parseDomainToDB<T extends Partial<DiffusorFields>>(diffusorFields: T): DiffusorToDB<T> {
   const result: Record<string, unknown> = {};

   for (const domainKey of Object.keys(FIELD_MAP) as Array<DomainKey>) {
      if (domainKey === "id" || domainKey === "createdAt") continue;

      const dbKey = FIELD_MAP[domainKey];
      const value = diffusorFields[domainKey];
      if (value !== undefined) result[dbKey] = value;
   }

   return result as DiffusorToDB<T>;
}

export function parseDBToDomain<T extends Partial<Record<DBKey, unknown>>>(raw: T): DiffusorFromDB<T> {
   const record: Record<string, unknown> = {};

   for (const [domainKey, dbKey] of Object.entries(FIELD_MAP) as Array<[DomainKey, DBKey]>) {
      if (raw[dbKey] !== undefined) record[domainKey] = raw[dbKey];
   }

   return record as DiffusorFromDB<T>;
}

const DIFFUSOR_ID_REGEX = /^[1-9]\d{0,4}$/;
export function parseDiffusorId(raw: string) {
   if (!DIFFUSOR_ID_REGEX.test(raw)) return null;
   const id = Number(raw);
   return id <= 32767 ? id : null;
}
