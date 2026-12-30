"use client";

import { useLayoutEffect, useRef, useState } from "react";

import type { ImageWithBlurDataURL } from "@/shared/validation";
import { DiffusorSwiper } from "./DiffusorSwiper";
import { DiffusorSwiperZoom } from "./zoom/DiffusorSwiperZoom";
import type Swiper from "swiper";

interface DiffusorSwiperProps {
   images: ImageWithBlurDataURL[];
   title: string;
}

export const DiffusorView = ({ images, title: diffusorTitle }: DiffusorSwiperProps) => {
   const defaultWrapperRef = useRef<HTMLDivElement>(null);
   const zoomWrapperRef = useRef<HTMLDivElement>(null);

   const mainSwiperRef = useRef<Swiper>(null);

   const [isZoomEnabled, setIsZoomEnabled] = useState(false);

   const enableZoom = () => {
      document.body.style.overflow = "hidden";
      setIsZoomEnabled(true);
   };

   const disableZoom = () => {
      document.body.style.overflow = "";
      setIsZoomEnabled(false);
   };

   useLayoutEffect(() => {
      return () => {
         document.body.style.overflow = "";
      };
   }, []);

   return (
      <>
         <DiffusorSwiper
            enableZoom={enableZoom}
            title={diffusorTitle}
            images={images}
            refs={{ defaultWrapperRef, zoomWrapperRef }}
            swiperRef={mainSwiperRef}
         />
         {isZoomEnabled && (
            <DiffusorSwiperZoom
               disableZoom={disableZoom}
               images={images}
               refs={{ defaultWrapperRef, zoomWrapperRef }}
               mainSwiperRef={mainSwiperRef}
            />
         )}
      </>
   );
};
