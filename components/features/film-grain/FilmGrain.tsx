"use client";
import { usePageVisible, useReducedMotion } from "@/lib/hooks";
import styles from "./film-grain.module.css";
export default function FilmGrain() {
  const visible = usePageVisible();
  const reduced = useReducedMotion();
  return <div aria-hidden="true" className={`${styles.grain} ${visible && !reduced ? styles.jitter : ""}`} />;
}
