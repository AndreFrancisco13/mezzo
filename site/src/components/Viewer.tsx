"use client";

import { useEffect, useRef, useState } from "react";
import { feeds } from "@/lib/styles";
import { Picker } from "./Picker";
import { Stage } from "./Stage";
import { useFeed } from "./useFeed";
import styles from "./Viewer.module.css";

type Props = {
  active: number;
  onSelect: (index: number) => void;
  onClose: () => void;
};

export function Viewer({ active, onSelect, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [detail, setDetail] = useState(false);
  const feed = useFeed(active, feeds.length);

  useEffect(() => {
    const el = dialog.current;
    if (el && !el.open) el.showModal();
    closeButton.current?.focus();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, []);

  const select = (index: number) => {
    onSelect(index);
    feed.want(index);
  };

  return (
    <dialog ref={dialog} className={styles.dialog} aria-label="Feed ampliado" onClose={onClose}>
      <div className={styles.bar}>
        <Picker compact active={active} onSelect={select} />
        <div className={styles.actions}>
          <button type="button" className={styles.zoom} aria-pressed={detail} onClick={() => setDetail(!detail)}>
            Ver em detalhe
          </button>
          <button ref={closeButton} type="button" className={styles.close} onClick={() => dialog.current?.close()}>
            Fechar
          </button>
        </div>
      </div>
      {/* O mesmo contentor serve os três feeds: a escala e a posição mantêm-se ao comparar. */}
      <div
        className={styles.canvas}
        data-detail={detail || undefined}
        {...(detail && { tabIndex: 0, role: "region", "aria-label": "Feed em detalhe" })}
      >
        <div className={styles.frame}>
          <Stage feed={feed} original swipe={!detail} onSelect={select} />
        </div>
      </div>
      <p className="sr-only" role="status">
        {feeds[feed.shown].name}, {feed.shown + 1} de 3
      </p>
    </dialog>
  );
}
