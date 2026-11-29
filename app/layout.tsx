import type { Metadata } from "next";
import "@/app/styles/globals.css";
import localFont from "next/font/local";

const myFont = localFont({
   src: [
      {
         path: "../src/_app/fonts/TILDASANS-VF.ttf",
         weight: "300",
         style: "normal",
      },
      {
         path: "../src/_app/fonts/TILDASANS-VF.ttf",
         weight: "400",
         style: "normal",
      },
      {
         path: "../src/_app/fonts/TILDASANS-VF.ttf",
         weight: "500",
         style: "normal",
      },
      {
         path: "../src/_app/fonts/TILDASANS-VF.ttf",
         weight: "600",
         style: "normal",
      },
      {
         path: "../src/_app/fonts/TILDASANS-VF.ttf",
         weight: "700",
         style: "normal",
      },
   ],
   variable: "--font-custom",
   display: "swap",
});

export const metadata: Metadata = {
   title: "Marbelous",
   description: "Marbelous description",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
   return (
      <html lang="en" className={`${myFont.className} h-full antialiased`}>
         <body className="min-h-full flex flex-col">
            <div className="isolate" id="app-root">
               {children}
            </div>
            <div className="isolate" id="modal-root"></div>
         </body>
      </html>
   );
}
