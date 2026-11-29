import { CrossIcon } from "@/shared/assets";
import { SwiperNavigation } from "../SwiperNavigation";
import clsx from "clsx";

interface ZoomOverlayProps {
   handlePrev: () => void;
   handleNext: () => void;
   onClose: () => void;
}

export const ZoomOverlay = ({ handleNext, handlePrev, onClose }: ZoomOverlayProps) => {
   const animationClassName = "duration-450 starting:opacity-0 opacity-100";
   const shadowClassName = "shadow-[0_0_12px_2px_rgba(0,0,0,0.2)]";
   const navigationButtonClassName = `absolute top-1/2 w-10 h-10 ${shadowClassName}`;

   const closeButtonClassName = `absolute z-10 right-4 top-4 w-9 h-9 flex items-center justify-center rounded-full ${shadowClassName} cursor-pointer`;

   return (
      <>
         <div className={clsx("fixed inset-0 z-10 contents", animationClassName)}>
            <SwiperNavigation className={clsx("left-20", navigationButtonClassName)} direction="prev" onClick={handlePrev} />
            <SwiperNavigation className={clsx("right-20", navigationButtonClassName)} direction="next" onClick={handleNext} />

            <button className={closeButtonClassName} onClick={onClose}>
               <CrossIcon />
            </button>
         </div>
         <div className={clsx("fixed inset-0 bg-white", animationClassName)} />
      </>
   );
};
