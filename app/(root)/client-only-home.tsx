"use client";

import { useEffect, useState } from "react";
import HomeClient from "./home-client";
import Sponsors from "@/components/sponsors";
import Footer from "@/components/footer";
import { useMotionValue } from "framer-motion";

export default function ClientOnlyHome() {
  const [mounted, setMounted] = useState(false);
  

  useEffect(() => {
    setMounted(true);
  }, []);
  

  return (
    <>
      {mounted && <HomeClient />}
    </>
  );
}
