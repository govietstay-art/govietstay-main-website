import type { ReactNode } from "react";

// Keep the navigation reset, but leave the legacy portal to the legacy home.
export default function Template({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
