"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Preloader from "./Preloader";

export default function PreloaderWrapper() {
  const pathname = usePathname();
  const [shownPath, setShownPath] = useState(pathname);
  const [isLoading, setIsLoading] = useState(true);

  // Switch the loader on during the same render as a page change,
  // so the new page never flashes up before it.
  if (shownPath !== pathname) {
    setShownPath(pathname);
    setIsLoading(true);
  }

  // Keep it up for at least a second, and on first load until everything has arrived.
  useEffect(() => {
    let hasLoaded = false;
    let timerComplete = false;

    const timer = setTimeout(() => {
      timerComplete = true;
      if (hasLoaded) {
        setIsLoading(false);
      }
    }, 1000);

    const handleLoad = () => {
      hasLoaded = true;
      if (timerComplete) {
        setIsLoading(false);
      }
    };

    if (document.readyState === "complete") {
      hasLoaded = true;
    } else {
      window.addEventListener("load", handleLoad);
    }

    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", handleLoad);
    };
  }, [pathname]);

  return isLoading && <Preloader />;
}
