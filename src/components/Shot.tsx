import Image from "next/image";
import type { CSSProperties } from "react";
import { images, type ImageKey } from "@/lib/images";
import { Zoomable } from "./Zoomable";

type Props = {
  image: ImageKey;
  /* The rendered width at each breakpoint, so the browser fetches the right size. */
  sizes: string;
  className?: string;
  style?: CSSProperties;
  phone?: boolean;
  /* A complete application window: shown whole, at its own proportions, in a
     plain browser frame. Used the same way for every web product. */
  browser?: boolean;
  /* Shown whole, at its own proportions, without a frame. */
  natural?: boolean;
  /* Above-the-fold images: fetch early and preload. */
  eager?: boolean;
  /* Click to enlarge. Turn off only for purely decorative imagery. */
  zoom?: boolean;
};

/* A product screenshot. Phone screens fill a tile that sets the aspect ratio;
   web screenshots (browser or natural) are never cropped. */
export function Shot({ image, sizes, className, style, phone, browser, natural, eager, zoom = true }: Props) {
  const im = images[image];
  const whole = browser || natural;
  const cls = ["shot", phone && "phone", browser && "browser", natural && "natural", className].filter(Boolean).join(" ");
  const loading = {
    preload: eager,
    loading: eager ? ("eager" as const) : ("lazy" as const),
    fetchPriority: eager ? ("high" as const) : undefined,
  };
  const pic = whole ? (
    <Image src={im.src} alt={im.alt} width={im.width} height={im.height} sizes={sizes} quality={85} {...loading} />
  ) : (
    <Image src={im.src} alt={im.alt} fill sizes={sizes} quality={85} {...loading} />
  );
  const body = browser ? (
    <>
      <span className="bar" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      {pic}
    </>
  ) : (
    pic
  );
  if (!zoom) {
    return (
      <div className={cls} style={style}>
        {body}
      </div>
    );
  }
  return (
    <Zoomable src={im.src} width={im.width} height={im.height} alt={im.alt} className={cls} style={style}>
      {body}
    </Zoomable>
  );
}
