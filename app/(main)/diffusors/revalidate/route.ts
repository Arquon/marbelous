import { allDiffusorsTag, calculateDiffusorImagesWithBlur, diffusorService, parseDBToDomain, diffusorSchema } from "@/entities/diffusor";
import { webhookRequestSchema } from "@/shared/validation";
import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";

export async function POST(request: NextRequest) {
   const secret = request.headers.get("x-webhook-secret");

   if (secret !== process.env.REVALIDATE_SECRET) {
      return NextResponse.json({ message: "Доступ запрещен" }, { status: 401 });
   }

   let body: unknown;
   try {
      body = await request.json();
   } catch {
      return NextResponse.json({ message: "Неверный тип запроса" }, { status: 400 });
   }

   const validatedBodyResult = webhookRequestSchema.safeParse(body);

   if (!validatedBodyResult.success) {
      return NextResponse.json({ message: "Неверный тип запроса" }, { status: 400 });
   }

   const { data: validatedBody } = validatedBodyResult;
   let revalidated = false;

   switch (validatedBody.type) {
      case "INSERT":
         const parsedResult = parseDBToDomain(validatedBody.data);
         const validatedResult = diffusorSchema.pick({ images: true, previewImage: true, id: true }).safeParse(parsedResult);

         if (!validatedResult.success) {
            return NextResponse.json({ message: "Неверный формат данных" }, { status: 400 });
         }

         const { data: validatedData } = validatedResult;

         const { images, previewImage, shouldUploadBlurImages } = await calculateDiffusorImagesWithBlur({
            images: validatedData.images,
            previewImage: validatedData.previewImage,
         });

         if (shouldUploadBlurImages) {
            await diffusorService.updateDiffusor(validatedData.id, { images, previewImage });
         }

         revalidated = true;
         revalidateTag(allDiffusorsTag, { expire: 0 });
         break;
      default: {
         return NextResponse.json({ message: "Тип запроса не поддерживается" }, { status: 422 });
      }
   }

   return NextResponse.json({ revalidated });
}
