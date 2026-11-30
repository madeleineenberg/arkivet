import type { ReactNode } from "react";

export function AppShell({ children }: { children: ReactNode }) {
  return <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-5 pt-2 pb-10">{children}</main>;
}
