"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { useReducedMotion } from "framer-motion";

type Props = HTMLMotionProps<"div"> & { children: React.ReactNode };

export default function MotionDiv({ children, animate, transition, ...props }: Props) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      {...props}
      animate={reduced ? {} : animate}
      transition={reduced ? { duration: 0 } : transition}
    >
      {children}
    </motion.div>
  );
}
