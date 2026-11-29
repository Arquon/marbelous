import { ZoomContainer } from "@/widgets/zoom";
import { Swiper } from "swiper/react";
import { EffectFade } from "swiper/modules";
import { SwiperSlide } from "swiper/react";
import { ZoomOverlay } from "./ZoomOverlay";
import type { RefObject } from "react";
import { useLayoutEffect, useRef } from "react";
import type SwiperInstance from "swiper";
import Image from "next/image";
import type { ImageWithBlurDataURL } from "@/shared/lib";

interface SwiperZoomProps {
   images: ImageWithBlurDataURL[];
   disableZoom: () => void;
   refs: {
      defaultWrapperRef: RefObject<HTMLDivElement | null>;
      zoomWrapperRef: RefObject<HTMLDivElement | null>;
   };
}

export const DiffusorSwiperZoom = ({ images, refs, disableZoom }: SwiperZoomProps) => {
   const swiperRef = useRef<SwiperInstance>(null);
   const containerRef = useRef<HTMLDivElement>(null);

   const { defaultWrapperRef, zoomWrapperRef } = refs;

   const handlePrev = () => swiperRef.current?.slidePrev();
   const handleNext = () => swiperRef.current?.slideNext();

   useLayoutEffect(() => {
      if (!defaultWrapperRef.current || !zoomWrapperRef.current) return;

      swiperRef.current?.update();

      const defaultWrapperEl = defaultWrapperRef.current;
      const zoomWrapperEl = zoomWrapperRef.current;

      if (zoomWrapperEl.getAnimations().length) return;

      const defaultWrapperDims = defaultWrapperEl.getBoundingClientRect();
      const zoomWrapperDims = zoomWrapperEl.getBoundingClientRect();

      const deltaX = defaultWrapperDims.left - zoomWrapperDims.left;
      const deltaY = defaultWrapperDims.top - zoomWrapperDims.top;
      const scaleX = defaultWrapperDims.width / zoomWrapperDims.width;
      const scaleY = defaultWrapperDims.height / zoomWrapperDims.height;

      zoomWrapperEl.style.transformOrigin = "top left";
      zoomWrapperEl.animate(
         [
            {
               transform: `translate(${deltaX}px, ${deltaY}px) scale(${scaleX}, ${scaleY})`,
            },
            {
               transform: `translate(0,0) scale(1, 1)`,
            },
         ],
         {
            duration: 300,
            easing: "ease-in-out",
         },
      );
   }, [defaultWrapperRef, zoomWrapperRef]);

   const onClose = () => {
      if (!defaultWrapperRef.current || !zoomWrapperRef.current || !containerRef.current) return;

      const defaultWrapperEl = defaultWrapperRef.current;
      const zoomWrapperEl = zoomWrapperRef.current;
      const containerEl = containerRef.current;

      const defaultWrapperDims = defaultWrapperEl.getBoundingClientRect();
      const zoomWrapperDims = zoomWrapperEl.getBoundingClientRect();

      const deltaX = defaultWrapperDims.left - zoomWrapperDims.left;
      const deltaY = defaultWrapperDims.top - zoomWrapperDims.top;
      const scaleX = defaultWrapperDims.width / zoomWrapperDims.width;
      const scaleY = defaultWrapperDims.height / zoomWrapperDims.height;

      zoomWrapperEl.style.transformOrigin = "top left";
      const zoomWrapperAnimation = zoomWrapperEl.animate(
         [
            {
               transform: `translate(0,0) scale(1, 1)`,
            },
            {
               transform: `translate(${deltaX}px, ${deltaY}px) scale(${scaleX}, ${scaleY})`,
            },
         ],
         {
            duration: 300,
            easing: "ease-in-out",
            fill: "forwards",
         },
      );
      containerEl.animate([{ opacity: "100" }, { opacity: "0" }], {
         duration: 300,
         easing: "ease-in-out",
         fill: "forwards",
      });

      zoomWrapperAnimation.addEventListener("finish", () => {
         disableZoom();
      });
   };

   return (
      <ZoomContainer containerRef={containerRef}>
         <ZoomOverlay handleNext={handleNext} handlePrev={handlePrev} onClose={onClose} />
         <div className="w-[min(100cqw,calc(100cqh*4/3))] aspect-[4/3]" ref={zoomWrapperRef}>
            <Swiper
               className="h-full w-full"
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
                        className="object-cover w-full h-full"
                        alt="Diffusor"
                        loading="eager"
                        width={800}
                        height={600}
                     />
                  </SwiperSlide>
               ))}
            </Swiper>
         </div>
      </ZoomContainer>
   );
};
