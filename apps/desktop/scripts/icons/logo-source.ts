import { readFileSync } from "node:fs";

export function readLogoSource() {
  const logo = readFileSync(
    new URL("../../../../design/canvas/Logo.dc.html", import.meta.url),
    "utf8",
  );
  const marked = (name: string) => {
    const value = new RegExp(`<!-- ${name}:start -->([\\s\\S]*?)<!-- ${name}:end -->`).exec(logo);
    if (!value?.[1]?.trim()) throw new Error(`Missing Logo part: ${name}`);
    return value[1].trim();
  };
  const geometry = (name: string) => {
    const value = new RegExp(`var ${name} = '([^']+)'`).exec(logo)?.[1];
    if (!value) throw new Error(`Missing Logo geometry: ${name}`);
    return value;
  };
  const bodyWidth = Number(/var BODY_W = ([\d.]+);/.exec(logo)?.[1]);
  if (!Number.isFinite(bodyWidth)) throw new Error("Missing Logo width: BODY_W");
  return {
    /** The robot in full colour. */
    robot: marked("robot"),
    /** Its silhouette, painted in one ink. */
    solid: marked("solid"),
    /** The mask that opens the eyes and mouth in the silhouette. */
    cutout: marked("cutout"),
    night: geometry("NIGHT"),
    square: geometry("SQUARE"),
    blob: geometry("BLOB"),
    circle: geometry("CIRCLE"),
    bodyWidth,
  };
}

/** Centres the robot (drawn around 50,46) on the 100-unit canvas at the given scale. */
export function placed(markup: string, scale: number): string {
  return `<g transform="translate(50 50) scale(${scale}) translate(-50 -46)">${markup}</g>`;
}
