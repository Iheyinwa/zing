import { cn } from "@/utils/cn";
import * as motion from "motion/react-client";

export const ArrowIcon = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="arrow absolute w-6 h-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 19l14-14M19 5v6m0-6h-6"
      />
    </svg>
  );
};

export const Squiggle = ({
  className,
  color,
}: {
  className?: string;
  color: string;
}) => {
  return (
    <motion.svg
      viewBox="0 0 100 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(className)}
    >
      <motion.path
        d="M0 10 Q25 0 50 10 T100 10"
        stroke={color}
        strokeWidth={1}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{
          duration: 1.2,
          ease: [0.42, 0, 0.58, 1],
          delay: 0.3,
        }}
      />
    </motion.svg>
  );
};

export const TwistyArrow = ({
  color,
  className = "",
}: {
  color: string;
  className?: string;
}) => {
  return (
    <motion.svg
      viewBox="0 0 120 30"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(className)}
      fill="none"
      preserveAspectRatio="none"
    >
      {/* Doodle curve */}
      <motion.path
        d="M2 20 Q10 5, 18 20 Q26 35, 34 20 Q42 5, 50 20 Q58 35, 66 20 Q74 5, 82 20 Q90 35, 98 20 Q106 5, 114 20 Q122 35, 130 20"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{
          duration: 1.5,
          ease: [0.5, 0, 0.3, 1],
        }}
      />
    </motion.svg>
  );
};
