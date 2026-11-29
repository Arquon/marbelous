"use client";

import { useRef, useState } from "react";
import { SwiperGallery } from "./SwiperGallery";

import type SwiperInstance from "swiper";

import type { ImageWithBlurDataURL } from "@/shared/lib";
import { DiffusorSwiper } from "./DiffusorSwiper";
import { DiffusorSwiperZoom } from "./DiffusorSwiperZoom";

interface DiffusorSwiperProps {
   images: ImageWithBlurDataURL[];
}

export const DiffusorView = ({ images }: DiffusorSwiperProps) => {
   const swiperRef = useRef<SwiperInstance>(null);
   const defaultWrapperRef = useRef<HTMLDivElement>(null);
   const zoomWrapperRef = useRef<HTMLDivElement>(null);

   const [isZoomEnabled, setIsZoomEnabled] = useState(false);

   const enableZoom = () => {
      document.body.style.overflow = "hidden";
      setIsZoomEnabled(true);
   };

   const disableZoom = () => {
      document.body.style.overflow = "";
      setIsZoomEnabled(false);
   };

   return (
      <>
         <div className="flex flex-col w-[clamp(500px,60vw,47.5rem)] shrink-0 gap-1 max-lg:w-full mx-auto">
            <DiffusorSwiper enableZoom={enableZoom} images={images} refs={{ defaultWrapperRef, zoomWrapperRef }} />

            {images.length > 1 && <SwiperGallery images={images} swiperRef={swiperRef} />}
         </div>

         {isZoomEnabled && <DiffusorSwiperZoom disableZoom={disableZoom} images={images} refs={{ defaultWrapperRef, zoomWrapperRef }} />}
      </>
   );
};
