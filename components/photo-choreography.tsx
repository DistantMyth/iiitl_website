"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useI18n } from "./provider";

export interface PhotoChoreographyProps {
  images: {
    topLeft: string;
    topRight: string;
    bottomLeft: string;
    bottomRight: string;
  };
  label?: string;
}

export function PhotoChoreography({ images, label }: PhotoChoreographyProps) {
  const rootRef = useRef<HTMLElement>(null);
  const { t } = useI18n();
  const heading = label || t("campus.choreoLabel");

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        gsap.from(root.querySelectorAll(".choreo-card"), {
          y: 32,
          stagger: 0.08,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: { trigger: root, start: "top 85%", once: true },
        });
      },
      root,
    );
    return () => media.revert();
  }, []);

  return (
    <section className="choreo" ref={rootRef} aria-label={heading}>
      <div className="choreo-heading">
        <h2>{heading}</h2>
      </div>
      <div className="choreo-stage">
        <figure className="choreo-card choreo-hero">
          <img
            src={images.topRight}
            alt={t("campus.choreoAlts.campus")}
            loading="lazy"
          />
          <figcaption>{t("campus.choreoCaptions.campus")}</figcaption>
        </figure>
        <figure className="choreo-card choreo-a">
          <img
            src={images.topLeft}
            alt={t("campus.choreoAlts.explore")}
            loading="lazy"
          />
          <figcaption>{t("campus.choreoCaptions.explore")}</figcaption>
        </figure>
        <figure className="choreo-card choreo-c">
          <img
            src={images.bottomLeft}
            alt={t("campus.choreoAlts.practice")}
            loading="lazy"
          />
          <figcaption>{t("campus.choreoCaptions.practice")}</figcaption>
        </figure>
        <figure className="choreo-card choreo-b">
          <img
            src={images.bottomRight}
            alt={t("campus.choreoAlts.milestones")}
            loading="lazy"
          />
          <figcaption>{t("campus.choreoCaptions.milestones")}</figcaption>
        </figure>
      </div>
    </section>
  );
}
