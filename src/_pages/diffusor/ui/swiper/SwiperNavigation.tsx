import { ArrowIcon } from "@/shared/assets";
import clsx from "clsx";

interface SwiperNavigationProps {
   direction: "prev" | "next";
   onClick: () => void;
   className?: string;
}

export const SwiperNavigation = ({ direction, className: propsClassName, onClick }: SwiperNavigationProps) => {
   const className = clsx("rounded-full z-3 flex items-center justify-center cursor-pointer", propsClassName, {
      "rotate-90": direction === "prev",
      "-rotate-90": direction === "next",
   });

   return (
      <button className={className} onClick={onClick}>
         <ArrowIcon className="w-3 h-auto" fill="black" />
      </button>
   );
};
