"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./JapaneseLanding.module.css";

type Props = {
  lineUrl: string;
  whatsappUrl: string;
  emailUrl: string;
};

/**
 * Local mobile sticky contact bar modeled on ItalySupport.tsx:
 * hides and marks itself inert whenever an inline contact CTA is visible
 * in the viewport, eliminating mobile button overlap while keeping keyboard
 * focus clean and preserving a safe fallback when JS is disabled.
 */
export default function JapaneseStickyBar({ lineUrl, whatsappUrl, emailUrl }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [yieldBar, setYieldBar] = useState(false);

  useEffect(() => {
    const bar = ref.current;
    if (!bar || typeof IntersectionObserver === "undefined") return;

    const inline = Array.from(
      document.querySelectorAll<HTMLAnchorElement>(
        'a[href*="line.me/"], a[href*="wa.me/"], a[href^="mailto:"]'
      )
    ).filter((a) => !bar.contains(a) && !a.closest("header"));

    if (!inline.length) return;

    const visible = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        setYieldBar(visible.size > 0);
      },
      { threshold: 0.01 }
    );

    inline.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <nav
      ref={ref}
      className={styles.mobile}
      aria-label="お問い合わせショートカット"
      inert={yieldBar || undefined}
      data-yield={yieldBar ? "true" : undefined}
    >
      <a href={lineUrl} target="_blank" rel="noreferrer" aria-label="LINEで相談">
        LINE
      </a>
      <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="WhatsAppで相談">
        WhatsApp
      </a>
      <a href={emailUrl} aria-label="メールで相談">
        Email
      </a>
    </nav>
  );
}
