import "./SweepButton.css";

type SweepButtonProps = {
  /** Shape: round if true, rectangular if false (default false) */
  rounded?: boolean;
  /** Sweep direction: "left" (→) or "bottom" (↑). Default "left" */
  direction?: "left" | "bottom";
  /** Renders as <a> when provided */
  href?: string;
  /** Renders as <button> when href is omitted */
  onClick?: () => void;
  /** Button type: "button" | "submit" | "reset". Ignored when href is set */
  type?: "button" | "submit" | "reset";
  /** Accessible label */
  ariaLabel?: string;
  /** Link target (e.g. _blank) */
  target?: string;
  /** Link rel (e.g. noopener noreferrer) */
  rel?: string;
  /** Download attribute for <a> — string sets the filename, true uses default */
  download?: boolean | string;
  /** Extra class names */
  className?: string;
  /** Disabled state */
  disabled?: boolean;
  children: React.ReactNode;
};

export function SweepButton({
  rounded = false,
  direction = "left",
  href,
  onClick,
  type = "button",
  ariaLabel,
  target,
  rel,
  download,
  className = "",
  disabled = false,
  children,
}: SweepButtonProps) {
  const classes = [
    "sweep-button",
    `sweep-button--${direction}`,
    rounded ? "sweep-button--rounded" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        target={target}
        download={download || undefined}
        rel={rel}
        aria-label={ariaLabel}
      >
        <span className="sweep-button__content">{children}</span>
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      aria-label={ariaLabel}
      disabled={disabled}
    >
      <span className="sweep-button__content">{children}</span>
    </button>
  );
}
