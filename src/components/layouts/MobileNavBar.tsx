"use client";
import { usePathname } from "next/navigation";
import NavLink from "../ui/NavLinks";
import * as motion from "motion/react-client";
import { useState } from "react";
import FancyButton from "../ui/Button";

export const MobileMenu = ({ isOpen }: { isOpen: boolean }) => {
  const pathname = usePathname();
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);

  const isActivePath = (href: string) => {
    if (hoveredPath) return hoveredPath === href;
    return pathname === href;
  };

  const handleHover = (href: string | null) => {
    setHoveredPath(href);
  };
  return (
    <motion.div
      initial={false}
      animate={{ x: isOpen ? 0 : "100%" }}
      transition={{ type: "spring", stiffness: 200, damping: 25 }}
      className="fixed top-0 right-0 w-full h-screen bg-softpeach z-40 flex flex-col justify-center items-center gap-10 text-2xl"
    >
      <NavLink
        href="/"
        className=""
        isActive={isActivePath("/")}
        onHover={handleHover}
      >
        Home
      </NavLink>
      <NavLink
        href="/about"
        className=""
        isActive={isActivePath("/about")}
        onHover={handleHover}
      >
        About
      </NavLink>
      <NavLink
        href="/contact"
        className=""
        isActive={isActivePath("/contact")}
        onHover={handleHover}
      >
        Contact
      </NavLink>
      <a href="#" className="">
        Sign In
      </a>
      <FancyButton
        text={"Contact Us"}
        classes="bg-indigo text-white py-[6px] shadow-md border-indigo"
        arrowClass="text-indigo bg-white w-12 h-12"
      />
    </motion.div>
  );
};
