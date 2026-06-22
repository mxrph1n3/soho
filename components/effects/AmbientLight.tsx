"use client";

import { motion } from "framer-motion";
import { duration } from "@/lib/motion/easing";

export function AmbientLight() {
  return (
    <>
      <motion.div
        className="pointer-events-none absolute -left-[20%] top-[10%] h-[55vh] w-[55vw] rounded-full opacity-[0.07]"
        style={{
          background:
            "radial-gradient(circle, rgba(198,123,52,0.9) 0%, transparent 70%)",
        }}
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -30, 20, 0],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{
          duration: duration.ambient * 3,
          repeat: Infinity,
          ease: "linear",
        }}
        aria-hidden="true"
      />
      <motion.div
        className="pointer-events-none absolute -right-[15%] bottom-[5%] h-[45vh] w-[45vw] rounded-full opacity-[0.04]"
        style={{
          background:
            "radial-gradient(circle, rgba(222,168,93,0.8) 0%, transparent 65%)",
        }}
        animate={{
          x: [0, -30, 25, 0],
          y: [0, 20, -15, 0],
        }}
        transition={{
          duration: duration.ambient * 2.5,
          repeat: Infinity,
          ease: "linear",
        }}
        aria-hidden="true"
      />
    </>
  );
}
