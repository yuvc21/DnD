// replays on every page change: a soft fade instead of a hard jump
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-fade">{children}</div>;
}
