"use client";

import Image from "next/image";
import { feeds } from "@/lib/styles";
import styles from "./Picker.module.css";

type Props = {
  active: number;
  onSelect: (index: number) => void;
  compact?: boolean;
};

export function Picker({ active, onSelect, compact }: Props) {
  return (
    <div className={`${styles.picker} ${compact ? styles.compact : ""}`} role="group" aria-label="Estilo do feed">
      {feeds.map((item, i) => (
        <button
          key={item.name}
          type="button"
          className={styles.option}
          aria-pressed={i === active}
          onClick={() => onSelect(i)}
        >
          <span className={styles.thumb}>
            <Image src={item.src} alt="" width={1086} height={1448} sizes="124px" loading="eager" />
          </span>
          <span className={styles.label}>
            <span className={styles.number}>{item.number}</span> {item.name}
          </span>
          <svg className={styles.check} viewBox="0 0 20 20" aria-hidden="true">
            <path d="M4.5 10.5l3.6 3.6 7.4-8" fill="none" stroke="currentColor" strokeWidth="2.6" />
          </svg>
        </button>
      ))}
    </div>
  );
}
