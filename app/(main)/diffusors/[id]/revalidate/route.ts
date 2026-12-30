import {
   parseDBToDomain,
   diffusorSchema,
   allDiffusorsTag,
   calculateDiffusorImagesWithBlur,
   detailedDiffusorTag,
   diffusorService,
   parseDiffusorId,
} from "@/entities/diffusor";
import { webhookRequestSchema } from "@/shared/validation";
import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

type Params = { params: Promise<{ id: string }> };

export async function POST(request: Request, { params }: Params) {
   const secret = request.headers.get("x-webhook-secret");

   if (secret !== process.env.REVALIDATE_SECRET) {
      return NextResponse.json({ message: "Доступ запрещен" }, { status: 401 });
   }

   const { id } = await params;

   const diffusorId = parseDiffusorId(id);
   if (!diffusorId) {
      return NextResponse.json({ message: "Неверный формат данных" }, { status: 400 });
   }

   let body: unknown;
   try {
      body = await request.json();
   } catch {
      return NextResponse.json({ message: "Неверный тип запроса" }, { status: 400 });
   }

   const parsedBodyResult = webhookRequestSchema.safeParse(body);

   if (!parsedBodyResult.success) {
      return NextResponse.json({ message: "Неверный тип запроса" }, { status: 400 });
   }

   const { data: parsedBody } = parsedBodyResult;
   let revalidated = false;

   switch (parsedBody.type) {
      case "UPDATE": {
         const parsedResult = parseDBToDomain(parsedBody.data);
         const validationResult = diffusorSchema.pick({ images: true, previewImage: true }).safeParse(parsedResult);

         if (!validationResult.success) {
            return NextResponse.json({ message: "Неверный формат данных" }, { status: 400 });
         }

         const { images, previewImage, shouldUploadBlurImages } = await calculateDiffusorImagesWithBlur({
            images: validationResult.data.images,
            previewImage: validationResult.data.previewImage,
         });

         if (shouldUploadBlurImages) {
            await diffusorService.updateDiffusor(diffusorId, { images, previewImage });
         }
         revalidateTag(detailedDiffusorTag(diffusorId), { expire: 0 });
         revalidateTag(allDiffusorsTag, { expire: 0 });
         revalidated = true;
         break;
      }
      case "DELETE": {
         revalidateTag(detailedDiffusorTag(diffusorId), { expire: 0 });
         revalidateTag(allDiffusorsTag, { expire: 0 });
         revalidated = true;
         break;
      }
      default: {
         return NextResponse.json({ message: "Тип запроса не поддерживается" }, { status: 422 });
      }
   }

   return NextResponse.json({ revalidated });
}
