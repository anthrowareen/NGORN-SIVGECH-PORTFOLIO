export default function SiteBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="site-grid absolute inset-0" />
      <div className="site-glow absolute inset-0" />
    </div>
  );
}
