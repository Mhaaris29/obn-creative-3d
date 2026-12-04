"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ScrollExperience() {
  useEffect(() => {
    const stage = document.querySelector<HTMLElement>(".orb-stage");
    if (!stage) return;

    const mm = gsap.matchMedia();
    stage.dataset.progress = "0";

    mm.add(
      {
        desktop: "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
        mobile: "(max-width: 899px) and (prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const isDesktop = context.conditions?.desktop;

        const travel = gsap.timeline({
          scrollTrigger: {
            trigger: ".services-section",
            start: "top 85%",
            end: "bottom 25%",
            scrub: 1.2,
            onUpdate: (self) => {
              stage.dataset.progress = self.progress.toFixed(3);
            },
            onLeaveBack: () => {
              stage.dataset.progress = "0";
            },
          },
        });

        travel.to(stage, {
          x: isDesktop ? -150 : -40,
          y: isDesktop ? 230 : 120,
          scale: isDesktop ? 0.72 : 0.82,
          rotate: isDesktop ? 18 : 8,
          ease: "none",
        });

        gsap.utils.toArray<HTMLElement>(".service-card").forEach((card, index) => {
          gsap.fromTo(
            card,
            { y: 34, opacity: 0.35 },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 88%",
                toggleActions: "play none none reverse",
              },
              delay: index * 0.035,
            },
          );
        });

        return () => {
          travel.scrollTrigger?.kill();
          travel.kill();
        };
      },
    );

    return () => {
      mm.revert();
      delete stage.dataset.progress;
    };
  }, []);

  return null;
}
