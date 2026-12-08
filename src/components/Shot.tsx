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
  /* Above-the-fold images: fetch early and preload. */
  eager?: boolean;
  /* Click to enlarge. Off only for decorative imagery such as the hero collage. */
  zoom?: boolean;
};

/* A product screenshot inside a framed tile. The tile sets the aspect ratio;
   the image fills it from the top left, so tall screens crop to their header. */
export function Shot({ image, sizes, className, style, phone, eager, zoom = true }: Props) {
  const im = images[image];
  const cls = ["shot", phone && "phone", className].filter(Boolean).join(" ");
  const pic = (
    <Image
      src={im.src}
      alt={im.alt}
      fill
      sizes={sizes}
      quality={85}
      preload={eager}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
    />
  );
  if (!zoom) {
    return (
      <div className={cls} style={style}>
        {pic}
      </div>
    );
  }
  return (
    <Zoomable src={im.src} width={im.width} height={im.height} alt={im.alt} className={cls} style={style}>
      {pic}
    </Zoomable>
  );
}
