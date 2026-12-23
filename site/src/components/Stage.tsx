"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FEED_HEIGHT, FEED_WIDTH, feeds } from "@/lib/styles";
import type { Feed } from "./useFeed";
import styles from "./Stage.module.css";

type Props = {
  feed: Feed;
  priority?: boolean;
  /** Sobrepõe o ficheiro original quando estiver pronto. */
  original?: boolean;
  swipe?: boolean;
  onSelect: (index: number) => void;
};

export const FEED_SIZES = "(min-width: 960px) 500px, calc(100vw - 40px)";

export function Stage({ feed, priority, original, swipe = true, onSelect }: Props) {
  const { wanted, shown, previous, status, attempts, loaded, failed, want } = feed;
  const gesture = useRef<{ id: number; x: number; y: number } | null>(null);
  const [pageZoomed, setPageZoomed] = useState(false);

  // Com a página ampliada, o dedo serve para a percorrer e não para trocar de estilo.
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;
    const update = () => setPageZoomed(viewport.scale > 1.02);
    viewport.addEventListener("resize", update);
    return () => viewport.removeEventListener("resize", update);
  }, []);

  const canSwipe = swipe && !pageZoomed;

  return (
    <div
      className={styles.stage}
      data-swipe={canSwipe || undefined}
      aria-busy={status[wanted] === "loading"}
      onPointerDown={(e) => {
        const valid = canSwipe && e.pointerType === "touch" && e.isPrimary;
        gesture.current = valid ? { id: e.pointerId, x: e.clientX, y: e.clientY } : null;
      }}
      onPointerCancel={() => (gesture.current = null)}
      onPointerUp={(e) => {
        const start = gesture.current;
        gesture.current = null;
        if (!start || start.id !== e.pointerId) return;
        const dx = e.clientX - start.x;
        const dy = e.clientY - start.y;
        if (Math.abs(dx) < 44 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
        onSelect((wanted + (dx < 0 ? 1 : -1) + feeds.length) % feeds.length);
      }}
    >
      {feeds.map((item, i) => {
        if (status[i] === "idle") return null;
        const role = i === shown ? styles.shown : i === previous ? styles.previous : "";
        return (
          <div key={item.name} className={`${styles.layer} ${role}`} aria-hidden={i !== shown}>
            <Image
              key={attempts[i]}
              src={item.src}
              alt={item.alt}
              width={FEED_WIDTH}
              height={FEED_HEIGHT}
              sizes={FEED_SIZES}
              quality={85}
              draggable={false}
              {...(priority && i === 0
                ? { preload: true, fetchPriority: "high" as const }
                : { loading: "eager" as const })}
              onLoad={() => loaded(i)}
              onError={() => failed(i)}
            />
            {original && i === shown && <Original src={item.src} />}
          </div>
        );
      })}

      {status[wanted] === "loading" && (
        <p className={`${styles.note} ${styles.pending}`}>A carregar {feeds[wanted].name}…</p>
      )}
      {status[wanted] === "failed" && (
        <div className={styles.note} role="alert">
          <p>
            Não foi possível carregar {feeds[wanted].name}.
            {shown !== wanted && ` Continuam a ver ${feeds[shown].name}.`}
          </p>
          <button type="button" onClick={() => want(wanted)}>
            Tentar novamente
          </button>
        </div>
      )}
    </div>
  );
}

function Original({ src }: { src: string }) {
  const [ready, setReady] = useState(false);
  return (
    <Image
      src={src}
      alt=""
      width={FEED_WIDTH}
      height={FEED_HEIGHT}
      unoptimized
      loading="eager"
      draggable={false}
      style={{ visibility: ready ? "visible" : "hidden" }}
      onLoad={() => setReady(true)}
    />
  );
}
