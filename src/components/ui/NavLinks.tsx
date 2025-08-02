"use client";
import { cn } from "@/utils/cn";
import Link from "next/link";
// import { usePathname } from "next/navigation";

interface Props {
  href: string;
  children: React.ReactNode;
  className?: string;
  exact?: boolean;
  onHover?: (path: string | null) => void;
  isActive?: boolean;
}

export default function NavLink({
  href,
  children,
  className,
  // exact = false,
  onHover,
  isActive,
}: Props) {
  // const pathname = usePathname();

  // const isActive = () => {
  //   if (exact) {
  //     return pathname === href;
  //   }

  //   // Handle root path specially
  //   if (href === "/") {
  //     return pathname === "/";
  //   }

  //   // Check if pathname starts with href and if the next character is a slash or doesn't exist
  //   return (
  //     pathname.startsWith(href) &&
  //     (pathname.length === href.length ||
  //       pathname[href.length] === "/" ||
  //       pathname[href.length] === "?")
  //   );
  // };

  return (
    <Link
      href={href}
      className={cn(
        `${className} ${
          isActive ? `border-indigo ` : `border-seasalt`
        } px-6 py-2 w-fit rounded-full hover:border-indigo border transition duration-300 ease-[cubic-bezier(0.5,1.5,0.4,1)]`
      )}
      onMouseEnter={() => onHover?.(href)}
      onMouseLeave={() => onHover?.(null)}
    >
      {children}
    </Link>
  );
}
