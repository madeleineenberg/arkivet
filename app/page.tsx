import { AppShell } from "@/components/app-shell";
import { IdentifyFlow } from "@/components/identify-flow";

export default function Home() {
  return (
    <AppShell title="Lägg till">
      <IdentifyFlow />
    </AppShell>
  );
}