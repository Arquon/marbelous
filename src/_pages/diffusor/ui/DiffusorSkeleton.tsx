import { Skeleton } from "@/shared/ui";
import { DiffusorLayout } from "./DiffusorLayout";

interface DiffusorSkeletonProps {}

export const DiffusorSkeleton = ({}: DiffusorSkeletonProps) => {
   return (
      <DiffusorLayout
         media={<Skeleton className="w-full h-full" />}
         info={
            <div className="h-full min-h-120 flex flex-col gap-5">
               <Skeleton className="h-11 max-md:h-8" />
               <Skeleton className="flex-1 h-full" />
            </div>
         }
      />
   );
};
