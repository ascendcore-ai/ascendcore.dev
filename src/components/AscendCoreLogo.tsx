interface AscendCoreLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  iconOnly?: boolean;
}

/**
 * Human-crafted Swiss-grid geometric mark for AscendCore (24x24, exact 2:1 slope):
 * - Path 1 (currentColor): Ascending asymmetric A-frame (left leg cropped at y=13.5, right leg to baseline y=20).
 * - Path 2 (primary): Slanted core bar (y=16..20) separated by a 2.5px negative-space channel, completing
 *   the lower-left foot and sweeping into the center counter as the structural crossbar.
 */
export const AscendCoreLogo = ({
  className = "",
  size = "md",
  iconOnly = false,
}: AscendCoreLogoProps) => {
  const dimensions = {
    sm: { icon: "w-5 h-5", text: "text-[15px]" },
    md: { icon: "w-6 h-6", text: "text-[17px]" },
    lg: { icon: "w-7 h-7", text: "text-xl" },
  }[size];

  return (
    <div className={`inline-flex items-center gap-2.5 select-none group ${className}`}>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${dimensions.icon} text-foreground shrink-0`}
        aria-hidden="true"
      >
        <path
          d="M6.25 13.5L12 2L21 20H16.5L12 11L10.75 13.5H6.25Z"
          fill="currentColor"
        />
        <path
          d="M3 20L5 16H13.5L11.5 20H3Z"
          fill="hsl(var(--primary))"
        />
      </svg>

      {!iconOnly && (
        <span
          className={`${dimensions.text} font-semibold tracking-[-0.03em] text-foreground leading-none`}
        >
          AscendCore
        </span>
      )}
    </div>
  );
};

export default AscendCoreLogo;
