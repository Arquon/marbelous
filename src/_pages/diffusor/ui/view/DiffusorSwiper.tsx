"use client";

import Image from "next/image";
import type { RefObject } from "react";
import { useRef } from "react";
import { SwiperNavigation } from "./SwiperNavigation";

import type SwiperInstance from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";

import type { ImageWithBlurDataURL } from "@/shared/lib";
import { SwiperGallery } from "./SwiperGallery";

interface DiffusorSwiperProps {
   images: ImageWithBlurDataURL[];
   refs: {
      defaultWrapperRef: RefObject<HTMLDivElement | null>;
      zoomWrapperRef: RefObject<HTMLDivElement | null>;
   };
   enableZoom: () => void;
}

export const DiffusorSwiper = ({ images, refs, enableZoom }: DiffusorSwiperProps) => {
   const swiperRef = useRef<SwiperInstance>(null);
   const { defaultWrapperRef } = refs;

   const handlePrev = () => swiperRef.current?.slidePrev();
   const handleNext = () => swiperRef.current?.slideNext();

   return (
      <>
         <div className="w-full h-full" ref={defaultWrapperRef}>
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
                        sizes="(max-width: 1024px) 100vw, 760px"
                        className="h-full w-full object-cover cursor-zoom-in"
                        alt="Diffusor"
                        loading="eager"
                        width={800}
                        height={600}
                        onClick={enableZoom}
                     />
                  </SwiperSlide>
               ))}

               <SwiperNavigation className="bg-white w-7.5 h-7.5 absolute top-1/2 -translate-y-1/2 left-5" direction="prev" onClick={handlePrev} />
               <SwiperNavigation className="bg-white w-7.5 h-7.5 absolute top-1/2 -translate-y-1/2 right-5" direction="next" onClick={handleNext} />
            </Swiper>
         </div>
         {images.length > 1 && <SwiperGallery images={images} swiperRef={swiperRef} />}
      </>
   );
};
