// fades and lifts the section when switching tabs; the buttons above stay still
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="section-fade">{children}</div>;
}
