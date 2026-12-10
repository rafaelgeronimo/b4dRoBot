import { useId } from "react";

export type LogoVariant = "mark" | "app-mac" | "app-win" | "app-linux" | "tray";
/** The ink of the one-colour tray silhouette; the other variants are always full colour. */
export type LogoTone = "ink" | "paper";
export interface LogoProps {
  variant?: LogoVariant;
  tone?: LogoTone;
  size?: number;
  label?: string;
  className?: string;
}

// Geometry follows design/canvas/Logo.dc.html, the source of the generated icons.
const blob = "M50 6 C80 6 94 20 94 50 C94 80 80 94 50 94 C20 94 6 80 6 50 C6 20 20 6 50 6 Z";
const square = "M0 0 H100 V100 H0 Z";
const roundedSquare = "M22 0 H78 Q100 0 100 22 V78 Q100 100 78 100 H22 Q0 100 0 78 V22 Q0 0 22 0 Z";
const circle = "M50 3 A47 47 0 1 1 49.9 3 Z";
const head = "M16 78 V54 C16 35 31 24 50 24 C69 24 84 35 84 54 V78 Q84 85 77 85 H23 Q16 85 16 78 Z";
const antenna = "M50 26 L50 13";
const brows = "M23 41 L46 50 M77 41 L54 50";
const eyes = [35, 65];

export function Logo({
  variant = "mark",
  tone = "ink",
  size = 96,
  label = "b4dRoBot",
  className,
}: LogoProps) {
  const id = useId();
  const tray = variant === "tray";
  const shape =
    variant === "app-mac"
      ? square
      : variant === "app-linux"
        ? circle
        : variant === "app-win"
          ? blob
          : roundedSquare;
  const scale = tray ? 1.14 : variant === "app-linux" || variant === "app-mac" ? 0.86 : 0.9;
  const ink = `var(--tray-${tone})`;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className={className}
      data-variant={variant}
      style={{ display: "inline-block", flexShrink: 0, verticalAlign: "middle" }}
    >
      <title>{label}</title>
      {tray && (
        <defs>
          <mask id={`${id}-mask`} maskUnits="userSpaceOnUse" x={0} y={0} width={100} height={100}>
            <rect width={100} height={100} fill="var(--logo-mask-solid)" />
            {eyes.map((x) => (
              <circle key={x} cx={x} cy={55} r={10} fill="var(--logo-mask-cutout)" />
            ))}
            <path d={brows} stroke="var(--logo-mask-solid)" strokeWidth={7} strokeLinecap="round" />
            <rect x={36} y={70} width={28} height={9} rx={4} fill="var(--logo-mask-cutout)" />
          </mask>
        </defs>
      )}
      {!tray && (
        <path
          d={shape}
          fill="var(--robot-night)"
          stroke="var(--robot-night)"
          strokeWidth={variant === "app-win" ? 6 : 0}
          strokeLinejoin="round"
        />
      )}
      <g transform={`translate(50 50) scale(${scale}) translate(-50 -46)`}>
        {tray ? (
          <g fill={ink} stroke={ink} mask={`url(#${id}-mask)`}>
            <path d={antenna} strokeWidth={4} strokeLinecap="round" />
            <circle cx={50} cy={12} r={6} />
            <rect x={8} y={49} width={11} height={22} rx={4} />
            <rect x={81} y={49} width={11} height={22} rx={4} />
            <path d={head} strokeWidth={2.5} />
          </g>
        ) : (
          <>
            <path d={antenna} stroke="var(--robot-metal)" strokeWidth={4} strokeLinecap="round" />
            <circle cx={50} cy={12} r={6} fill="var(--robot-eye)" />
            <rect x={8} y={49} width={11} height={22} rx={4} fill="var(--robot-steel)" />
            <rect x={81} y={49} width={11} height={22} rx={4} fill="var(--robot-steel)" />
            <path
              d={head}
              fill="var(--robot-body)"
              stroke="var(--robot-outline)"
              strokeWidth={2.5}
            />
            <path
              d="M23 52 C24 39 35 31 47 30"
              fill="none"
              stroke="var(--robot-shine)"
              strokeWidth={4}
              strokeLinecap="round"
            />
            {eyes.map((x) => (
              <g key={x}>
                <circle cx={x} cy={54} r={11} fill="var(--robot-metal)" />
                <circle cx={x} cy={55} r={8} fill="var(--robot-eye)" />
                <circle cx={x} cy={55} r={3.5} fill="var(--robot-eye-core)" />
              </g>
            ))}
            <path d={brows} stroke="var(--robot-outline)" strokeWidth={7} strokeLinecap="round" />
            <rect x={36} y={70} width={28} height={9} rx={4} fill="var(--robot-outline)" />
            <path
              d="M43 71 V78 M50 71 V78 M57 71 V78"
              stroke="var(--robot-metal)"
              strokeWidth={2.5}
            />
            <circle cx={23} cy={78} r={2} fill="var(--robot-rivet)" />
            <circle cx={77} cy={78} r={2} fill="var(--robot-rivet)" />
          </>
        )}
      </g>
    </svg>
  );
}
