export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <section>
      <nav className="navbar h-10">Type Shii</nav>
      {children}
      <footer className="footer h-10">©2026</footer>
    </section>
  );
}
