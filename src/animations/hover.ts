import { Variants } from "motion/react";

export const hoverScale: Variants = {
  initial: {
    scale: 1,
  },
  hover: {
    scale: 1.05,
    transition: {
      duration: 0.3,
      ease: "easeInOut",
    },
  },
};

export const hoverLift: Variants = {
  initial: {
    y: 0,
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
  },
  hover: {
    y: -8,
    boxShadow: "0 12px 40px rgba(0, 0, 0, 0.2)",
    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
};

export const hoverGlow: Variants = {
  initial: {
    boxShadow: "0 0 0 rgba(13, 110, 253, 0)",
  },
  hover: {
    boxShadow: "0 0 20px rgba(13, 110, 253, 0.3)",
    transition: {
      duration: 0.3,
      ease: "easeInOut",
    },
  },
};
