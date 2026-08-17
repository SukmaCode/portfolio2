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

export const jakartaFont = localFont({
    src: [
        {
            path: "./PlusJakartaSans-Regular.ttf",
            weight: "400",
            style: "normal",
        },
        {
            path: "./PlusJakartaSans-Bold.ttf",
            weight: "700",
            style: "normal",
        },
        {
            path: "./PlusJakartaSans-SemiBold.ttf",
            weight: "600",
            style: "normal",
        },
    ],
    variable: "--font-jakarta",
})

export const poppinsFont = localFont({
    src: [
        {
            path: "./Poppins-Regular.ttf",
            weight: "400",
            style: "normal",
        },
        {
            path: "./Poppins-Bold.ttf",
            weight: "700",
            style: "normal",
        },
        {
            path: "./Poppins-SemiBold.ttf",
            weight: "600",
            style: "normal",
        },
    ],
    variable: "--font-poppins",
})