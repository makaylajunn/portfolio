"use client";

import { attachDesktopLandingSplitListeners } from "@/lib/home/desktopLandingSplit";
import { useEffect, useLayoutEffect } from "react";

const DESKTOP_SPLIT_MQ = "(hover: hover) and (min-width: 48rem)";

export function DesktopLandingSplit() {
  useLayoutEffect(() => {
    return attachDesktopLandingSplitListeners();
  }, []);

  useEffect(() => {
    if (window.matchMedia(DESKTOP_SPLIT_MQ).matches) return;
    const main = document.querySelector("main.home-landing");
    main?.removeAttribute("data-scene");
    main?.classList.remove("home-landing--hero-lock");
  }, []);

  return null;
}