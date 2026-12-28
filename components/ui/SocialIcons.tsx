interface IconProps {
  className?: string;
}

export function FiverrIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M9.5 16.5V10.5H8V8.75H9.5V8.25C9.5 6.8 10.45 6 12 6H13.5V7.75H12.25C11.65 7.75 11.4 8.05 11.4 8.55V8.75H15.5V16.5H13.6V10.5H11.4V16.5H9.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function LinkedInIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M6.94 8.5V18.5H3.69V8.5H6.94ZM5.32 3.5C6.39 3.5 7.25 4.36 7.25 5.42C7.25 6.49 6.39 7.35 5.32 7.35C4.24 7.35 3.38 6.49 3.38 5.42C3.38 4.36 4.24 3.5 5.32 3.5ZM20.5 12.78V18.5H17.26V13.17C17.26 11.83 16.78 10.91 15.58 10.91C14.66 10.91 14.12 11.53 13.88 12.13C13.79 12.35 13.77 12.65 13.77 12.95V18.5H10.52C10.52 18.5 10.56 9.5 10.52 8.5H13.77V9.92C14.2 9.25 14.98 8.3 16.72 8.3C18.88 8.3 20.5 9.71 20.5 12.78Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function InstagramIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="3.5"
        y="3.5"
        width="17"
        height="17"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
    </svg>
  );
}

export function FacebookIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M14.25 20.5V12.75H16.85L17.25 9.75H14.25V7.83C14.25 6.96 14.49 6.37 15.74 6.37H17.35V3.68C17.07 3.64 16.12 3.56 15.01 3.56C12.69 3.56 11.1 4.98 11.1 7.58V9.75H8.5V12.75H11.1V20.5H14.25Z"
        fill="currentColor"
      />
    </svg>
  );
}
