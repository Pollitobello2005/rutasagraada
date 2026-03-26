const footerLinks = [
  {
    title: "NAVEGACIÓN",
    links: [
      { label: "Somos La Raíz", href: "#hero" },
      { label: "Herencia", href: "#herencia" },
      { label: "Colección", href: "#coleccion" },
      { label: "Experiencias", href: "#experiencias" },
    ],
  },
  {
    title: "LEGAL",
    links: [
      { label: "Términos y Condiciones", href: "#" },
      { label: "Política de Privacidad", href: "#" },
      { label: "Aviso Legal", href: "#" },
    ],
  },
  {
    title: "CONTACTO",
    links: [
      { label: "Prensa", href: "#" },
      { label: "Colaboraciones", href: "#" },
      { label: "Distribución", href: "#" },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="relative border-t border-gold/5">
      <div className="layout-shell py-12 sm:py-16 md:py-24">
        {/* Top section — Logo + Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 md:gap-8">
          {/* Brand column */}
          <div className="sm:col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <svg width="28" height="28" viewBox="0 0 40 40" fill="none">
                <circle cx="20" cy="20" r="18" stroke="#C9A84C" strokeWidth="0.8" fill="none" opacity="0.5" />
                <path
                  d="M20 5 L23 15 L33 15 L25 21 L28 32 L20 25 L12 32 L15 21 L7 15 L17 15 Z"
                  fill="#C9A84C"
                  opacity="0.6"
                />
              </svg>
              <span className="font-cinzel text-[11px] tracking-[0.3em] text-neutral-400">
                RUTA SAGRADA
              </span>
            </div>
            <p className="text-[10px] leading-relaxed text-neutral-600 font-inter max-w-[200px]">
              Curadores del fútbol mexicano. Donde la tradición ancestral se encuentra con la pasión del juego.
            </p>
          </div>

          {/* Link columns */}
          {footerLinks.map((col, i) => (
            <div key={i}>
              <h4 className="text-[9px] tracking-[0.35em] text-gold/40 font-inter mb-5">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((link, j) => (
                  <li key={j}>
                    <a
                      href={link.href}
                      className="text-[11px] text-neutral-500 hover:text-gold/70 transition-colors duration-500 font-inter"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="mt-10 sm:mt-16 mb-8 sm:mb-10 h-px bg-gradient-to-r from-transparent via-gold/10 to-transparent" />

        {/* Bottom section — Badges + Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8">
          {/* Awwwards badges */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 sm:gap-6">
            {/* SOTD Badge */}
            <div className="flex items-center gap-2 border border-neutral-800 rounded-sm px-3 py-1.5">
              <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="9" stroke="#C9A84C" strokeWidth="0.5" />
                <text x="10" y="13" textAnchor="middle" fill="#C9A84C" fontSize="7" fontFamily="serif">A</text>
              </svg>
              <div>
                <span className="text-[8px] tracking-[0.15em] text-neutral-500 font-inter block leading-none">
                  AWWWARDS
                </span>
                <span className="text-[7px] tracking-[0.2em] text-gold/50 font-inter block leading-none mt-0.5">
                  SITE OF THE DAY
                </span>
              </div>
            </div>

            {/* Developer Award */}
            <div className="flex items-center gap-2 border border-neutral-800 rounded-sm px-3 py-1.5">
              <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
                <polygon points="10,1 13,7 19,8 14,13 15,19 10,16 5,19 6,13 1,8 7,7" stroke="#C9A84C" strokeWidth="0.5" fill="none" />
              </svg>
              <div>
                <span className="text-[8px] tracking-[0.15em] text-neutral-500 font-inter block leading-none">
                  CSSDA
                </span>
                <span className="text-[7px] tracking-[0.2em] text-gold/50 font-inter block leading-none mt-0.5">
                  BEST UI DESIGN
                </span>
              </div>
            </div>

            {/* FWA */}
            <div className="flex items-center gap-2 border border-neutral-800 rounded-sm px-3 py-1.5">
              <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
                <rect x="2" y="2" width="16" height="16" rx="2" stroke="#C9A84C" strokeWidth="0.5" />
                <text x="10" y="13" textAnchor="middle" fill="#C9A84C" fontSize="6" fontFamily="sans-serif">FWA</text>
              </svg>
              <div>
                <span className="text-[8px] tracking-[0.15em] text-neutral-500 font-inter block leading-none">
                  FWA
                </span>
                <span className="text-[7px] tracking-[0.2em] text-gold/50 font-inter block leading-none mt-0.5">
                  SITE OF THE DAY
                </span>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center md:text-right">
            <p className="text-[10px] text-neutral-600 font-inter tracking-wider">
              © 2026 RUTA SAGRADA. TODOS LOS DERECHOS RESERVADOS.
            </p>
            <p className="text-[9px] text-neutral-700 font-inter tracking-wider mt-1">
              HECHO EN MÉXICO CON OBSIDIANA Y ORO DIGITAL.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
