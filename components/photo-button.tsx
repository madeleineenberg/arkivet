type Props = {
  onFile: (file: File) => void;
  disabled?: boolean;
  label?: string;
  variant?: "primary" | "secondary";
};

const variants = {
  primary: "h-16 bg-accent text-17 text-on-accent",
  secondary: "h-13 border border-line-strong text-15 text-ink",
};

export function PhotoButton({ onFile, disabled = false, label = "Fota omslaget", variant = "primary" }: Props) {
  return (
    <label
      className={`flex cursor-pointer items-center justify-center gap-3 rounded-button px-4 text-center font-semibold has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink has-disabled:cursor-not-allowed has-disabled:opacity-60 ${variants[variant]}`}
    >
      <svg
        aria-hidden="true"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="flex-none"
      >
        <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
        <circle cx="12" cy="13" r="3.5" />
      </svg>
      {label}
      <input
        type="file"
        accept="image/*"
        capture="environment"
        disabled={disabled}
        className="sr-only"
        onChange={(e) => {
          const file = e.target.files?.[0];
          // Töm fältet, annars kommer inget nytt onChange om man väljer samma bild igen.
          e.target.value = "";
          if (file) onFile(file);
        }}
      />
    </label>
  );
}