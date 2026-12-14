"use client";

import { useEffect, useRef, useState } from "react";

export function useInView<T extends Element>(limiar = 0.25) {
  const ref = useRef<T | null>(null);
  const [visto, setVisto] = useState(false);

  useEffect(() => {
    const elemento = ref.current;

    if (!elemento) return;

    if (typeof IntersectionObserver === "undefined") {
      const timer = setTimeout(() => setVisto(true), 0);
      return () => clearTimeout(timer);
    }

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisto(true);
          observador.disconnect();
        }
      },
      { threshold: limiar },
    );

    observador.observe(elemento);

    return () => observador.disconnect();
  }, [limiar]);

  return [ref, visto] as const;
}
