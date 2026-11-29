import type { ReactNode } from "react";

interface DiffusorLayoutProps {
   media: ReactNode;
   info: ReactNode;
}

export const DiffusorLayout = ({ media, info }: DiffusorLayoutProps) => {
   return (
      <div className="flex gap-10 max-lg:flex-col">
         <div className="flex flex-col w-[clamp(500px,60vw,47.5rem)] aspect-[4/3] shrink-0 gap-1 max-lg:w-full mx-auto">{media}</div>
         <div className="flex-1">{info}</div>
      </div>
   );
};
