"use client";

import { useState, useEffect } from "react";
import NavBar from "@/components/layouts/NavBar";

export default function PageWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted) return null;

  return (
    <>
      <NavBar />
      {children}
    </>
  );
}
