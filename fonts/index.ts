import localFont from "next/font/local";

export const manropeFont = localFont({
  src: [
    {
      path: "./Manrope-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./Manrope-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "./Manrope-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-manrope",
});