/** A template remounts on every navigation, which replays the page entrance. */
export default function MainTemplate({ children }: { children: React.ReactNode }) {
  return <div className="page-transition">{children}</div>;
}
