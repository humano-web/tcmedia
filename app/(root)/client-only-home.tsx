"use client";

import { lazy, Suspense, useEffect, useState } from "react";
import PageLoading from "@/components/page-loading";

const HomeClient = lazy(() => import("./home-client"));

export default function ClientOnlyHome() {
  const [mounted, setMounted] = useState(false);
  

  useEffect(() => {
    setMounted(true);
  }, []);
  

  return (
    <Suspense fallback={<PageLoading />}>
      {mounted && <HomeClient />}
    </Suspense>
  );
}
