"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ScrollExperience() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
        mobile: "(max-width: 899px) and (prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const isDesktop = context.conditions?.desktop;
        const orb = element.querySelector<HTMLElement>(".orb-stage");
        const core = element.querySelector<HTMLElement>(".orb-core");
        if (!orb || !core) return;

        const travel = gsap.timeline({
          scrollTrigger: {
            trigger: ".services-section",
            start: "top 85%",
            end: "bottom 25%",
            scrub: 1.2,
          },
        });

        travel
          .to(orb, {
            x: isDesktop ? -150 : -40,
            y: isDesktop ? 230 : 120,
            scale: isDesktop ? 0.72 : 0.82,
            rotate: isDesktop ? 18 : 8,
            ease: "none",
          })
          .to(
            core,
            {
              borderRadius: "34%",
              rotate: 105,
              filter: "hue-rotate(32deg)",
              ease: "none",
            },
            0,
          );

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

    return () => mm.revert();
  }, []);

  return <div ref={root} className="pointer-events-none absolute inset-0" aria-hidden="true" />;
}
