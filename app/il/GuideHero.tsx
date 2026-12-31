"use client";
import { preload } from "react-dom";
import m from "./Market.module.css";

export default function GuideHero({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  preload(src, { as: "image", fetchPriority: "high" });
  return (
    <img
      className={m.heroPhoto}
      src={src}
      alt={alt}
      width={960}
      height={640}
      sizes="(max-width: 740px) 100vw, 70vw"
      fetchPriority="high"
    />
  );
}
