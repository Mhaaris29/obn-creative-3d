"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { UniverseCanvasLoader } from "@/components/universe/UniverseCanvasLoader";

gsap.registerPlugin(ScrollTrigger);

const journey = [
  {
    number: "01",
    label: "WEBSITE DEVELOPMENT",
    title: "Web experiences",
    description: "The first environment takes shape as a digital space: clear, useful and unmistakably yours. We build business websites, e-commerce experiences and custom platforms around real customer journeys.",
    signal: "Shape your digital home",
  },
  {
    number: "02",
    label: "SEO & ORGANIC GROWTH",
    title: "Search visibility",
    description: "The universe finds its signal. Technical foundations, useful content, local search and thoughtful optimisation help the right people discover your business.",
    signal: "Become easier to discover",
  },
  {
    number: "03",
    label: "DIGITAL MARKETING",
    title: "Connected campaigns",
    description: "Ideas travel further through connected campaigns. We bring paid search, social media and lead generation together with focused messaging and measurable goals.",
    signal: "Turn attention into action",
  },
  {
    number: "04",
    label: "APP DEVELOPMENT",
    title: "Useful applications",
    description: "A new layer of the experience takes shape in the palm of your hand. We create purposeful mobile and web applications that make digital interactions simpler.",
    signal: "Make every interaction count",
  },
  {
    number: "05",
    label: "DIGITAL STRATEGY",
    title: "A clearer direction",
    description: "Every connection becomes part of a bigger picture. We help align technology, customer experience and growth priorities into a practical roadmap.",
    signal: "Move forward with clarity",
  },
];

export function ScrollExperience() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const stage = element.querySelector<HTMLElement>("[data-universe-stage]");
    const steps = gsap.utils.toArray<HTMLElement>("[data-universe-step]", element);
    if (!stage || steps.length === 0) return;

    const mm = gsap.matchMedia();
    stage.dataset.scene = "0";

    const activate = (index: number) => {
      stage.dataset.scene = String(index);
      steps.forEach((step, stepIndex) => {
        step.classList.toggle("is-active", stepIndex === index);
        step.setAttribute("aria-current", stepIndex === index ? "step" : "false");
      });
    };

    activate(0);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const triggers = steps.map((step, index) =>
        ScrollTrigger.create({
          trigger: step,
          start: "top 58%",
          end: "bottom 42%",
          onEnter: () => activate(index),
          onEnterBack: () => activate(index),
        }),
      );

      const entrance = gsap.fromTo(
        element.querySelector(".universe-visual"),
        { opacity: 0.55, y: 28 },
        {
          opacity: 1,
          y: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: element,
            start: "top 78%",
            end: "top 28%",
            scrub: 0.8,
          },
        },
      );

      return () => {
        triggers.forEach((trigger) => trigger.kill());
        entrance.scrollTrigger?.kill();
        entrance.kill();
      };
    });

    return () => {
      mm.revert();
      delete stage.dataset.scene;
    };
  }, []);

  return (
    <div className="universe-journey" ref={root}>
      <div className="universe-visual">
        <div className="universe-visual-top">
          <span className="universe-live-dot" />
          <span>OBN DIGITAL UNIVERSE</span>
          <span className="universe-visual-index">01 — 05</span>
        </div>
        <div className="universe-stage" data-universe-stage data-scene="0">
          <UniverseCanvasLoader />
        </div>
        <div className="universe-visual-bottom">
          <span>ONE CORE. MANY POSSIBILITIES.</span>
          <span className="universe-orbit-caption">SCROLL TO TRANSFORM</span>
        </div>
      </div>

      <div className="universe-steps">
        {journey.map((item, index) => (
          <article
            className={"universe-step" + (index === 0 ? " is-active" : "")}
            data-universe-step
            key={item.number}
            aria-current={index === 0 ? "step" : "false"}
          >
            <div className="universe-step-meta">
              <span>{item.number} / 05</span>
              <span>{item.label}</span>
            </div>
            <div className="universe-step-body">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className="universe-step-signal">
                {item.signal} <ArrowUpRight size={14} />
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
