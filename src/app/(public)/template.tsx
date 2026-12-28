// Re-mounts on every navigation, so each page fades in softly
export default function PublicTemplate({ children }: { children: React.ReactNode }) {
  return <div className="animate-in duration-500 fade-in">{children}</div>;
}
