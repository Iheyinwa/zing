"use client";
import { usePathname } from "next/navigation";
import NavLink from "../ui/NavLinks";
import { useState } from "react";
import FancyButton from "../ui/Button";
import { MobileMenuToggle } from "../ui/MobileMenuToggle";
import { MobileMenu } from "./MobileNavBar";

const NavBar = () => {
  const pathname = usePathname();
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActivePath = (href: string) => {
    if (hoveredPath) return hoveredPath === href;
    return pathname === href;
  };

  const handleHover = (href: string | null) => {
    setHoveredPath(href);
  };
  return (
    <nav className="flex justify-between items-center py-3 px-[10px] md:py-5 my-5 md:px-[30px] mx-4 md:mx-6 sticky md:h-[90px]">
      <h1 className="font-sans font-black text-3xl md:text-5xl tracking-[7%]">
        Z<span className="text-mustard">I</span>N
        <span className="text-indigo">G</span>
      </h1>
      <ul className="hidden lg:flex justify-between gap-[20px] items-center">
        <li>
          <NavLink
            href="/"
            onHover={handleHover}
            isActive={isActivePath("/")}
            className=""
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            href="/about"
            onHover={handleHover}
            isActive={isActivePath("/about")}
            className=""
          >
            About
          </NavLink>
        </li>
        <li>
          <NavLink
            href="/contact"
            onHover={handleHover}
            isActive={isActivePath("/contact")}
            className=""
          >
            Contact
          </NavLink>
        </li>
      </ul>

      <div className="hidden lg:flex justify-between gap-6 items-center">
        <a href="#" className="">
          Sign In
        </a>
        <FancyButton
          text={"Contact Us"}
          classes={"border-indigo py-1 "}
          arrowClass="text-white bg-indigo w-12 h-12"
        />
      </div>
      {/* Mobile menu toggle */}
      <MobileMenuToggle
        isOpen={isMenuOpen}
        onToggle={() => setIsMenuOpen(!isMenuOpen)}
      />

      {/* Mobile menu slide-in */}
      <MobileMenu isOpen={isMenuOpen} />
    </nav>
  );
};

export default NavBar;
