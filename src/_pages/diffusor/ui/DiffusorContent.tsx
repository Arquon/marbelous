import { diffusorService, parseDiffusorId } from "@/entities/diffusor";
import { DiffusorInformation } from "./information/DiffusorInformation";
import { notFound } from "next/navigation";
import { DiffusorView } from "./view/DiffusorView";
import { DiffusorLayout } from "./DiffusorLayout";

type Props = {
   params: Promise<{ id: string }>;
};
export const DiffusorContent = async ({ params }: Props) => {
   const { id } = await params;

   const diffusorId = parseDiffusorId(id);

   if (!diffusorId) {
      notFound();
   }

   const diffusorDetailed = await diffusorService.getDetailedDiffusor(diffusorId);

   if (!diffusorDetailed) {
      notFound();
   }

   return (
      <DiffusorLayout
         media={<DiffusorView title={diffusorDetailed.name} images={diffusorDetailed.images} />}
         info={<DiffusorInformation diffusor={diffusorDetailed} />}
      />
   );
};
