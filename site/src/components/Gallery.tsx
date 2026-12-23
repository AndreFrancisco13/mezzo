"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { feeds } from "@/lib/styles";
import { Picker } from "./Picker";
import { Stage } from "./Stage";
import { useFeed } from "./useFeed";
import { Viewer } from "./Viewer";
import styles from "./Gallery.module.css";

type Connection = { saveData?: boolean; effectiveType?: string };

export function Gallery() {
  // Única fonte da escolha, partilhada pela galeria e pelo diálogo.
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const feed = useFeed(active, feeds.length);
  const { shown, previous, preload, want } = feed;

  const select = useCallback(
    (index: number) => {
      setActive(index);
      want(index);
    },
    [want],
  );

  // Prepara os outros dois feeds depois da primeira pintura, se a ligação o permitir.
  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: Connection }).connection;
    if (connection?.saveData || connection?.effectiveType?.includes("2g")) return;
    let timer: ReturnType<typeof setTimeout>;
    const schedule = () => {
      timer = setTimeout(preload, 250);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", schedule);
    };
  }, [preload]);

  const close = useCallback(() => {
    setOpen(false);
    openButton.current?.focus({ preventScroll: true });
  }, []);

  return (
    <>
      <div className={styles.picker}>
        <Picker active={active} onSelect={select} />
        <noscript>
          <p className={styles.links}>
            {feeds.map((item) => (
              <a key={item.name} href={item.src}>
                Abrir {item.name}
              </a>
            ))}
          </p>
        </noscript>
      </div>

      <figure className={styles.figure}>
        <Stage feed={feed} priority onSelect={select} />
        <div className={styles.toolbar}>
          <span>
            <span className="sr-only">Feed </span>
            {feeds[shown].number} / 03
          </span>
          <button
            ref={openButton}
            type="button"
            aria-haspopup="dialog"
            className={styles.enlarge}
            onClick={() => setOpen(true)}
          >
            Ampliar feed
          </button>
        </div>
        <figcaption className={styles.caption}>
          Simulações criadas com IA. A produção será adaptada à equipa, ao espaço e aos produtos
          reais da Mezzo.
        </figcaption>
      </figure>

      {/* As três descrições ocupam a mesma célula, por isso a mais longa reserva a altura. */}
      <div className={styles.description}>
        {feeds.map((item, i) => (
          <p
            key={item.name}
            className={i === shown ? (previous === null ? styles.first : styles.current) : undefined}
          >
            <strong>{item.name}.</strong> {item.description}
          </p>
        ))}
      </div>
      <p className="sr-only" role="status">
        {previous !== null && `${feeds[shown].name}, ${shown + 1} de 3`}
      </p>

      {open && <Viewer active={active} onSelect={select} onClose={close} />}
    </>
  );
}
