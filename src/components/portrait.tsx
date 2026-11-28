import Image from "next/image";
import photo from "@/assets/claudiu-harton.png";

// The portrait, in a tall frame with an offset outline. Used on Home and About.
export function Portrait({ index = 0 }: { index?: number }) {
  return (
    <div className="rise relative mx-auto w-full max-w-xs lg:max-w-sm" style={{ "--i": index } as React.CSSProperties}>
      <div aria-hidden className="absolute -bottom-4 -right-4 left-8 top-8 rounded border border-accent" />
      <Image src={photo} alt="Claudiu Harton" priority sizes="(min-width: 1024px) 24rem, 20rem" className="relative aspect-[4/5] w-full rounded object-cover" />
    </div>
  );
}
