"use client";

import dynamic from "next/dynamic";

const UniverseCanvas = dynamic(
  () => import("./UniverseCanvas").then((module) => module.UniverseCanvas),
  {
    ssr: false,
    loading: () => <div className="orb-fallback" aria-hidden="true" />,
  },
);

export function UniverseCanvasLoader() {
  return <UniverseCanvas />;
}
