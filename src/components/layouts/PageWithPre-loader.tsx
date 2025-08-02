"use client";

import { useState, useEffect } from "react";
import { simulateDelay } from "@/utils/simulate-delay";
import { AnimatePresence } from "motion/react";
import * as motion from "motion/react-client";

export default function PreloaderWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [hasMounted, setHasMounted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hasExited, setHasExited] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  useEffect(() => {
    if (!hasMounted) return;
    const delaySimulator = async () => {
      try {
        await simulateDelay();
      } catch (error) {
        console.error("Error simulating delay:", error);
      } finally {
        setTimeout(() => {
          setHasExited(true);
        }, 1500);
        setIsLoading(false);
      }
    };
    delaySimulator();
  }, [hasMounted]);

  const letters = ["Z", "I", "N", "G"];

  if (!hasMounted) return null;

  return (
    <>
      <AnimatePresence>
        {!hasExited && (
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed top-0 left-0 flex h-dvh w-screen items-center justify-center overflow-hidden z-[100]"
            aria-hidden={true}
          >
            {/* Curtains */}
            <div className="absolute inset-0 flex z-10 perspective-[1200px]">
              {[...Array(7)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ rotateY: 0, opacity: 1 }}
                  animate={{
                    rotateY: isLoading ? 0 : -90,
                    opacity: isLoading ? 1 : 0,
                  }}
                  transition={{
                    delay: i * 0.15,
                    duration: 0.8,
                    ease: "easeInOut",
                  }}
                  className="flex-1 h-full origin-left bg-softpeach"
                  style={{ transformStyle: "preserve-3d" }}
                />
              ))}
            </div>

            {/* Logo bounce */}
            <h1 className="font-sans font-black text-3xl md:text-5xl tracking-[7%] flex gap-[6px] z-20 relative">
              {letters.map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ y: -100, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    delay: i * 0.3,
                    type: "spring",
                    bounce: 0.6,
                  }}
                  className={`${
                    char === "I"
                      ? "text-mustard"
                      : char === "G"
                      ? "text-indigo"
                      : ""
                  } animate-pulse`}
                >
                  {char}
                </motion.span>
              ))}
            </h1>
          </motion.div>
        )}
      </AnimatePresence>

      {children}
    </>
  );
}
