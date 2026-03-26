import { useState, useEffect } from "react";

const navLinks = [
  { label: "SOMOS LA RAÍZ", href: "#hero" },
  { label: "TESOROS", href: "#herencia" },
  { label: "EXPERIENCIAS", href: "#experiencias" },
  { label: "COLECCIÓN", href: "#coleccion" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 w-full z-40 transition-all duration-700 ${
        scrolled
          ? "bg-obsidian/90 backdrop-blur-md border-b border-gold/10"
          : "bg-transparent"
      }`}
    >
      <div className="layout-shell flex items-center justify-between h-16 sm:h-20">
        {/* Left links — desktop */}
        <div className="hidden lg:flex items-center gap-8 xl:gap-10 flex-1">
          {navLinks.slice(0, 2).map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[10px] xl:text-[11px] tracking-[0.25em] text-neutral-400 hover:text-gold transition-colors duration-500 font-inter"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Center Wordmark */}
        <a href="#hero" className="font-cinzel text-[10px] sm:text-[11px] tracking-[0.3em] text-gold/80 hover:text-gold transition-colors duration-500">
          RUTA SAGRADA
        </a>

        {/* Right links — desktop */}
        <div className="hidden lg:flex items-center justify-end gap-8 xl:gap-10 flex-1">
          {navLinks.slice(2).map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[10px] xl:text-[11px] tracking-[0.25em] text-neutral-400 hover:text-gold transition-colors duration-500 font-inter"
            >
              {link.label}
            </a>
          ))}
          {/* Cart / Search */}
          <div className="flex items-center gap-4 ml-4">
            <button className="text-neutral-500 hover:text-gold transition-colors duration-300 p-1">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </button>
            <button className="text-neutral-500 hover:text-gold transition-colors duration-300 p-1">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu button */}
        <button
          className="lg:hidden text-gold p-2 -mr-2 tap-highlight-transparent"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            {mobileOpen ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu — animated slide */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ease-out ${
          mobileOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-obsidian/95 backdrop-blur-lg border-t border-gold/10">
          <div className="flex flex-col items-center py-8 gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-[12px] tracking-[0.3em] text-neutral-300 hover:text-gold transition-colors duration-300 py-1"
              >
                {link.label}
              </a>
            ))}
            {/* Mobile icons */}
            <div className="flex items-center gap-6 mt-2 pt-4 border-t border-gold/10">
              <button className="text-neutral-500 hover:text-gold transition-colors duration-300 p-2">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21l-4.35-4.35" />
                </svg>
              </button>
              <button className="text-neutral-500 hover:text-gold transition-colors duration-300 p-2">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
