type Props = {
  onFile: (file: File) => void;
  disabled?: boolean;
};

export function PhotoButton({ onFile, disabled = false }: Props) {
  return (
    <label
      className="flex h-16 cursor-pointer items-center justify-center gap-3 rounded-button bg-accent text-17 font-semibold text-on-accent has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink has-disabled:cursor-not-allowed has-disabled:opacity-60"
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
      >
        <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
        <circle cx="12" cy="13" r="3.5" />
      </svg>
      Fota omslaget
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