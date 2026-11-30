import type { ReactNode } from "react";

// Ramen runt varje skärm: smal spalt (mobil först), centrerad på större skärmar,
// och skärmens rubrik. Flikfältet läggs till här när samlingsvyn finns.

export function AppShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-4 px-5 pt-7 pb-10">
      <h1 className="font-display text-34 font-semibold">{title}</h1>
      {children}
    </main>
  );
}
