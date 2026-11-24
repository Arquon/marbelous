"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { SwiperGallery } from "./SwiperGallery";
import { SwiperNavigation } from "./SwiperNavigation";

import type SwiperInstance from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";

import type { ImageWithBlurDataURL } from "@/shared/lib";
import { clsx } from "clsx";
import { CrossIcon } from "@/shared/assets";

interface DiffusorSwiperProps {
   images: ImageWithBlurDataURL[];
}

export const DiffusorSwiper = ({ images }: DiffusorSwiperProps) => {
   const swiperRef = useRef<SwiperInstance>(null);
   const wrapperRef = useRef<HTMLDivElement>(null);
   const prevDimsRef = useRef<DOMRect>(null);

   const [isZoomEnabled, setIsZoomEnabled] = useState(false);

   const enableZoom = () => {
      if (isZoomEnabled) return;
      if (wrapperRef.current) {
         prevDimsRef.current = wrapperRef.current.getBoundingClientRect();
      }
      setIsZoomEnabled(true);
      document.body.style.overflow = "hidden";
   };

   const disableZoom = () => {
      if (wrapperRef.current) {
         prevDimsRef.current = wrapperRef.current.getBoundingClientRect();
      }
      setIsZoomEnabled(false);
      document.body.style.overflow = "";
   };

   useLayoutEffect(() => {
      if (!wrapperRef.current || !prevDimsRef.current) return;

      swiperRef.current?.update();

      const el = wrapperRef.current;
      const { width, height, left, top } = el.getBoundingClientRect();
      const { width: prevWidth, height: prevHeight, left: prevLeft, top: prevTop } = prevDimsRef.current;

      const deltaX = prevLeft - left;
      const deltaY = prevTop - top;
      const scaleX = prevWidth / width;
      const scaleY = prevHeight / height;

      el.style.transformOrigin = "left top";
      el.animate(
         [
            {
               transform: `translate(${deltaX}px, ${deltaY}px) scale(${scaleX}, ${scaleY})`,
            },
            {
               transform: `translate(0, 0) scale(1, 1)`,
            },
         ],
         {
            duration: 450,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
         },
      );
   }, [isZoomEnabled]);

   const zoomWrapperClassName = clsx("flex items-center justify-center", {
      "p-4 inset-0 fixed z-10": isZoomEnabled,
      "w-full h-full": !isZoomEnabled,
   });

   const swiperWrapperClassName = clsx("relative z-2 aspect-[4/3]", {
      "max-h-full max-w-full": isZoomEnabled,
      "w-full max-h-full": !isZoomEnabled,
   });

   const imageClassName = clsx("h-full w-full object-contain", {
      "object-contain": isZoomEnabled,
      " cursor-zoom-in": !isZoomEnabled,
   });

   const zoomBackgroundClassName = clsx("fixed inset-0 bg-white duration-450 pointer-events-none", {
      "opacity-0": !isZoomEnabled,
      "opacity-100": isZoomEnabled,
   });

   const defaultNavigationClassName = clsx({
      "opacity-100 delay-350 duration-250": !isZoomEnabled,
      "opacity-0  pointer-events-none": isZoomEnabled,
   });

   const zoomNavigationClassName = clsx({
      "opacity-0  pointer-events-none": !isZoomEnabled,
      "opacity-100 delay-350 duration-250": isZoomEnabled,
   });

   const handlePrev = () => swiperRef.current?.slidePrev();
   const handleNext = () => swiperRef.current?.slideNext();

   return (
      <div className="flex flex-col w-[clamp(500px,60vw,47.5rem)] shrink-0 gap-1 max-lg:w-full mx-auto">
         <div className={zoomWrapperClassName}>
            <div className={swiperWrapperClassName} ref={wrapperRef}>
               <Swiper
                  className="w-full h-full"
                  modules={[EffectFade]}
                  loop
                  effect="fade"
                  slidesPerView={1}
                  onSwiper={(swiper) => (swiperRef.current = swiper)}
               >
                  {images.map((img) => (
                     <SwiperSlide className="w-full h-full" key={img.src}>
                        <Image
                           src={img.src}
                           blurDataURL={img.blurDataURL}
                           placeholder="blur"
                           sizes="100vw"
                           className={imageClassName}
                           alt="Diffusor"
                           loading="eager"
                           width={800}
                           height={600}
                           onClick={enableZoom}
                        />
                     </SwiperSlide>
                  ))}

                  <SwiperNavigation className={defaultNavigationClassName} direction="prev" onClick={handlePrev} />
                  <SwiperNavigation className={defaultNavigationClassName} direction="next" onClick={handleNext} />
               </Swiper>
            </div>

            <SwiperNavigation className={zoomNavigationClassName} direction="prev" onClick={handlePrev} />
            <SwiperNavigation className={zoomNavigationClassName} direction="next" onClick={handleNext} />

            {isZoomEnabled && (
               <button
                  className="absolute z-10 right-4 top-4 w-9 h-9 flex items-center justify-center rounded-full shadow-lg cursor-pointer"
                  onClick={disableZoom}
               >
                  <CrossIcon />
               </button>
            )}
            <div className={zoomBackgroundClassName} />
         </div>
         {images.length > 1 && <SwiperGallery images={images} swiperRef={swiperRef} />}
      </div>
   );
};
