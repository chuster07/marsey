"use client";

import { useEffect, useState } from "react";
import { Agentation } from "agentation";

export default function MarseyAnnotator() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isDev = process.env.NODE_ENV === "development";
    const params = new URLSearchParams(window.location.search);
    const hasFlag = params.get("editar") === "1" || params.get("annotate") === "1";
    if (isDev || hasFlag) {
      setEnabled(true);
    }
  }, []);

  if (!enabled) return null;
  return <Agentation />;
}
