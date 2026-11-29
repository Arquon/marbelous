import clsx from "clsx";
import type { RefObject } from "react";
import { type ReactNode } from "react";
import { createPortal } from "react-dom";

interface ZoomContainerProps {
   children: ReactNode;
   className?: string;
   containerRef?: RefObject<HTMLDivElement | null>;
}

export const ZoomContainer = ({ children, containerRef, className: propsClassName }: ZoomContainerProps) => {
   const container = document.getElementById("modal-root");

   return container
      ? createPortal(
           <div className={clsx("p-5 fixed inset-0 duration-450", propsClassName)} ref={containerRef}>
              <div className="w-full h-full flex items-center justify-center" style={{ containerType: "size" }}>
                 {children}
              </div>
           </div>,
           container,
        )
      : container;
};
