import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "onDark" | "green";
type ButtonSize = "md" | "sm" | "lg";

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

interface LinkButtonProps extends BaseProps {
  href: string;
  external?: boolean;
}

interface ActionButtonProps extends BaseProps {
  href?: undefined;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
}

type ButtonProps = LinkButtonProps | ActionButtonProps;

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-ink text-tile hover:bg-green",
  secondary: "bg-mint text-ink hover:bg-green hover:text-tile",
  onDark: "bg-tile text-ink hover:bg-mint",
  green: "bg-green text-tile hover:bg-ink",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-2.5 text-[16px] font-medium rounded-[14px]",
  md: "px-6 py-3.5 text-[16px] font-medium rounded-[16px]",
  lg: "px-7 py-4 text-[18px] font-medium rounded-[16px]",
};

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    className = "",
    children,
  } = props;

  const classes = [
    "inline-flex items-center justify-center gap-2 leading-none whitespace-nowrap interactive-color cursor-pointer",
    variantClasses[variant],
    sizeClasses[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (typeof props.href === "string") {
    if (props.external) {
      return (
        <a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={props.href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      disabled={props.disabled}
      onClick={props.onClick}
      className={`${classes} disabled:opacity-50 disabled:cursor-not-allowed`}
    >
      {children}
    </button>
  );
}
