type MarkProps = {
  className?: string;
  /** Under 48px the small mark, whose deeper tones read better at that size (Thapsus-HR's brand sheet). */
  small?: boolean;
  title?: string;
};

/**
 * The Thapsus mark: the sage mark of overlapping rounded shapes that Thapsus-HR uses (its brand sheet of
 * 25 November 2026). A brand asset with its own colours, outside the site's tokens.
 */
export function Mark({ className, small = true, title }: MarkProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- an SVG brand asset at a fixed small size
    <img
      src={small ? "/brand/thapsus-mark-small.svg" : "/brand/thapsus-mark.svg"}
      alt={title ?? ""}
      aria-hidden={title ? undefined : true}
      className={className}
      width={2015}
      height={2024}
      decoding="async"
    />
  );
}

type LockupProps = {
  className?: string;
  markClassName?: string;
};

/** Mark + "Thapsus" wordmark. */
export function Lockup({ className = "", markClassName = "h-[24px] w-[24px]" }: LockupProps) {
  return (
    <span className={`inline-flex items-center gap-[0.45em] font-bold tracking-[-0.03em] ${className}`}>
      <Mark className={markClassName} />
      <span>Thapsus</span>
    </span>
  );
}
