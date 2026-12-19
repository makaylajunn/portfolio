"use client";

import {
  DESKTOP_HERO_LOCK_CLASS,
  attachDesktopLandingSplitListeners,
} from "@/lib/home/desktopLandingSplit";
import { useEffect, useLayoutEffect } from "react";

const DESKTOP_SPLIT_MQ = "(hover: hover) and (min-width: 48rem)";

export function DesktopLandingSplit() {
  useLayoutEffect(() => {
    return attachDesktopLandingSplitListeners();
  }, []);

  useEffect(() => {
    if (window.matchMedia(DESKTOP_SPLIT_MQ).matches) return;
    document.querySelector("main.home-landing")?.classList.remove(DESKTOP_HERO_LOCK_CLASS);
  }, []);

  return null;
}