import { SPRITE } from "@/lib/sprite";

export type IconName =
  | "whats" | "phone" | "clock" | "pin" | "mail" | "check" | "box" | "form" | "shield"
  | "server" | "lock" | "hdd" | "hdd-ext" | "pix" | "globe" | "chip" | "usb" | "key" | "bug" | "trash" | "floppy"
  | "print" | "barcode" | "a11y" | "sun" | "moon";

export function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  return (
    <svg className={`i ${className}`.trim()} aria-hidden="true">
      <use href={`#i-${name}`} />
    </svg>
  );
}

/** Folha de ícones: renderizada uma vez no layout. */
export function IconSprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" dangerouslySetInnerHTML={{ __html: SPRITE }} />
  );
}
