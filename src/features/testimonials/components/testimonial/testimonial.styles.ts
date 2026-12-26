import { cva } from "class-variance-authority";

export const containerStyles = cva(
  "relative flex flex-col gap-y-4 rounded-lg  p-8 shadow-[40px_60px_50px_-47px_rgba(72,85,106,0.24)]",
  {
    variants: {
      variant: {
        primary: "bg-purple-500",
        secondary: "bg-grey-500",
        tertiary: "bg-white",
        quaternary: "bg-dark-blue",
      },
    },
  },
);

export const nameStyles = cva("text-preset-2", {
  variants: {
    variant: {
      primary: "text-white",
      secondary: "text-white",
      tertiary: "text-grey-500",
      quaternary: "text-white",
    },
  },
});

export const roleStyles = cva("text-preset-4", {
  variants: {
    variant: {
      primary: "text-purple-50",
      secondary: "text-grey-200",
      tertiary: "text-grey-400",
      quaternary: "text-white",
    },
  },
});

export const avatarStyles = cva("size-7 rounded-full", {
  variants: {
    variant: {
      primary: "border-2 border-purple-300",
      secondary: "",
      tertiary: "",
      quaternary: "border-2 border-purple-500",
    },
  },
});

export const titleStyles = cva("text-preset-1 z-10", {
  variants: {
    variant: {
      primary: "text-white",
      secondary: "text-white",
      tertiary: "text-grey-500",
      quaternary: "text-grey-200",
    },
  },
});

export const quoteStyles = cva("text-preset-3 z-10", {
  variants: {
    variant: {
      primary: "text-purple-50",
      secondary: "text-grey-100",
      tertiary: "text-grey-400",
      quaternary: "text-grey-100",
    },
  },
});
