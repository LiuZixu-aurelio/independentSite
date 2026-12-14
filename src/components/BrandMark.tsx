export function BrandMark() {
  return (
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent text-white shadow-sm">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3c3.5 3.6 6 6.6 6 10a6 6 0 1 1-12 0c0-3.4 2.5-6.4 6-10Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M12 10.5v6m0-3.3c1.3-1.1 2.7-1.5 3.6-1.3M12 14.3c-1.2-1-2.5-1.2-3.4-1.1"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
