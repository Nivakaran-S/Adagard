"use client";
import { reducedMotion } from "./motion";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

/** Eased wheel scrolling. Off for reduced motion; touch keeps native scrolling. */
export default function SmoothScroll() {
  useEffect(() => {
    if (reducedMotion()) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, duration: 1.05 });
    return () => lenis.destroy();
  }, []);
  return null;
}
