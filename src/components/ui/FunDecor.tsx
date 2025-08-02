// import * as motion from "motion/react-client";
import { TwistyArrow } from "@/components/svg/icons";
import Image from "next/image";

export const FunDecor = () => {
  return (
    <>
      {/* Doodle */}
      <div className="absolute top-[60%] left-0 rotate-45 w-[80px] h-[30px] z-[-10]">
        <TwistyArrow color="#4b0082" />
      </div>

      <div className="absolute top-1/2 rotate-45 right-0 w-[80px] h-[30px] z-[-10]">
        <TwistyArrow color="#ffdb58" />
      </div>

      {/* Circles */}
      <div className="absolute top-[20%] left-[60%] w-[100px] h-[100px] rounded-full bg-softpeach opacity-50 z-[-10] overflow-hidden">
        <Image
          src="/images/5years.png"
          alt="kid"
          fill
          style={{ objectFit: "cover" }}
          priority
          sizes="100px"
        />
      </div>
      <div className="absolute top-[100%] sm:top-[75%] left-[10%] md:left-[20%] w-[80px] h-[80px] rounded-full bg-seasalt opacity-40 z-[-10] overflow-hidden">
        <Image
          src="/images/8years.png"
          alt="kid"
          fill
          style={{ objectFit: "cover" }}
          priority
          sizes="100px"
        />
      </div>
      <div className="absolute bottom-4 right-[15%] w-[60px] h-[60px] rounded-full bg-teal opacity-30 z-[-10]" />
    </>
  );
};
