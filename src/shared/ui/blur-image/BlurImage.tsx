"use client";

import clsx from "clsx";
import Image from "next/image";
import { useState, type ComponentProps } from "react";

interface BlurImageProps extends ComponentProps<typeof Image> {}

export const BlurImage = ({ className: propsClassName, blurDataURL, alt, ...restProps }: BlurImageProps) => {
   const [isLoaded, setIsLoaded] = useState(false);

   const imageClassName = clsx(propsClassName, "duration-100", {
      "opacity-0": !isLoaded,
      "opacity-100": isLoaded,
   });

   const blurClassName = clsx("absolute inset-0 blur-md overflow-hidden duration-100", {
      "opacity-100": !isLoaded,
      "opacity-0": isLoaded,
   });

   return (
      <>
         {blurDataURL && <Image unoptimized src={blurDataURL} fill className={blurClassName} alt={alt} />}

         <Image
            {...restProps}
            alt={alt}
            className={imageClassName}
            fill
            onLoad={() => {
               setIsLoaded(true);
            }}
         />
      </>
   );
};
