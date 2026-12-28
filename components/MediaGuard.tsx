"use client";
import { useEffect } from "react";

/**
 * Site-wide media download protection (as far as the web allows):
 * blocks right-click save and drag on every image and video,
 * including media added later. Applied once in the root layout.
 */
export default function MediaGuard() {
  useEffect(() => {
    const isMedia = (t: EventTarget | null) =>
      t instanceof HTMLElement && (t.tagName === "IMG" || t.tagName === "VIDEO");
    const onContextMenu = (e: MouseEvent) => { if (isMedia(e.target)) e.preventDefault(); };
    const onDragStart = (e: DragEvent) => { if (isMedia(e.target)) e.preventDefault(); };
    document.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("dragstart", onDragStart);
    return () => {
      document.removeEventListener("contextmenu", onContextMenu);
      document.removeEventListener("dragstart", onDragStart);
    };
  }, []);
  return null;
}
