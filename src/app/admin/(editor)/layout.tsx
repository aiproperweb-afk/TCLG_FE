import { RequireAuth } from "@/features/auth/RequireAuth";

/** The page editor fills the whole window, outside the dashboard chrome. */
export default function EditorLayout({ children }: { children: React.ReactNode }) {
  return <RequireAuth>{children}</RequireAuth>;
}
