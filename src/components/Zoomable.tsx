"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties, type ReactNode } from "react";

type Props = {
  src: string;
  width: number;
  height: number;
  alt: string;
  className: string;
  style?: CSSProperties;
  children: ReactNode;
};

/* A screenshot tile that opens the full image in a modal dialog. The native
   <dialog> traps focus, closes on Escape and returns focus to the tile. */
export function Zoomable({ src, width, height, alt, className, style, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  const show = () => {
    setOpen(true);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  return (
    <>
      <button type="button" className={`${className} zoomable`} style={style} onClick={show} aria-label={`Enlarge image: ${alt}`}>
        {children}
        <span className="zoomhint" aria-hidden="true">
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M9.5 2.5h4v4M13.5 2.5 9 7M6.5 13.5h-4v-4M2.5 13.5 7 9" />
          </svg>
        </span>
      </button>
      <dialog ref={dialog} className="lightbox" aria-label={alt} onClose={() => setOpen(false)} onClick={close}>
        {open && <Image src={src} alt={alt} width={width} height={height} sizes="96vw" quality={85} />}
        <button type="button" className="lb-close" onClick={close} aria-label="Close enlarged image">
          ×
        </button>
      </dialog>
    </>
  );
}
