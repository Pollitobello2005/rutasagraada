import { motion } from "motion/react";
import BlurText from "./reactbits/BlurText";

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col items-center px-4 sm:px-6 lg:px-10 xl:px-16 2xl:px-20 pt-28 sm:pt-32 md:pt-36 pb-16 sm:pb-20 overflow-hidden"
    >
      {/* Decorative top border pattern */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      {/* Aztec-inspired decorative corner elements */}
      <div className="hidden sm:block absolute top-24 left-4 sm:left-8 md:left-16 opacity-20">
        <svg width="40" height="40" viewBox="0 0 60 60" fill="none" className="sm:w-[60px] sm:h-[60px]">
          <path d="M0 0 L60 0 L60 8 L8 8 L8 60 L0 60 Z" fill="#C9A84C" />
          <path d="M16 16 L40 16 L40 20 L20 20 L20 40 L16 40 Z" fill="#C9A84C" />
        </svg>
      </div>
      <div className="hidden sm:block absolute top-24 right-4 sm:right-8 md:right-16 opacity-20">
        <svg width="40" height="40" viewBox="0 0 60 60" fill="none" className="sm:w-[60px] sm:h-[60px]">
          <path d="M60 0 L0 0 L0 8 L52 8 L52 60 L60 60 Z" fill="#C9A84C" />
          <path d="M44 16 L20 16 L20 20 L40 20 L40 40 L44 40 Z" fill="#C9A84C" />
        </svg>
      </div>

      {/* Logotipo principal — Hero Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mb-6 sm:mb-8 md:mb-12"
      >
        {/* Glow behind logo */}
        <div className="absolute inset-0 blur-3xl bg-gold/5 rounded-full scale-150" />

        {/* Ruta Sagrada seal */}
        <div className="relative w-52 h-52 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
          <svg viewBox="0 0 500 500" className="w-full h-full">
            <defs>
              <radialGradient id="badgeBg" cx="50%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#f5ead3" />
                <stop offset="60%" stopColor="#e9d6b4" />
                <stop offset="100%" stopColor="#d2b178" />
              </radialGradient>

              <linearGradient id="goldRing" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f1d28a" />
                <stop offset="45%" stopColor="#C9A84C" />
                <stop offset="100%" stopColor="#8a5b1f" />
              </linearGradient>

              <radialGradient id="ballGrad" cx="35%" cy="30%" r="65%">
                <stop offset="0%" stopColor="#e9be78" />
                <stop offset="45%" stopColor="#b77433" />
                <stop offset="100%" stopColor="#6f3d17" />
              </radialGradient>

              <linearGradient id="ribbonGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#f7edd8" />
                <stop offset="50%" stopColor="#ede0c4" />
                <stop offset="100%" stopColor="#d8c4a0" />
              </linearGradient>

              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="12" stdDeviation="10" floodColor="#000" floodOpacity="0.45" />
              </filter>

              <path id="logoArc" d="M120 245 A130 130 0 0 1 380 245" />
            </defs>

            {/* Brush-style backing */}
            <path
              d="M84 286 L136 150 L236 104 L365 136 L430 250 L374 372 L244 424 L126 366 Z"
              fill="#5f3718"
              opacity="0.55"
              filter="url(#shadow)"
            />

            {/* Main emblem */}
            <g filter="url(#shadow)">
              <circle cx="250" cy="250" r="176" fill="url(#badgeBg)" />
              <circle cx="250" cy="250" r="176" fill="none" stroke="url(#goldRing)" strokeWidth="16" />
              <circle cx="250" cy="250" r="155" fill="none" stroke="#5a3414" strokeWidth="4" opacity="0.75" />
              <circle cx="250" cy="250" r="138" fill="none" stroke="#b88b3d" strokeWidth="2" opacity="0.7" />
            </g>

            {/* Top arc title */}
            <text
              fill="#6a3f1c"
              fontSize="42"
              fontWeight="700"
              letterSpacing="3"
              style={{ fontFamily: "Cinzel, serif" }}
            >
              <textPath href="#logoArc" startOffset="50%" textAnchor="middle">
                RUTA SAGRADA
              </textPath>
            </text>

            {/* Side dots */}
            <circle cx="132" cy="262" r="6" fill="#6a3f1c" opacity="0.9" />
            <circle cx="368" cy="262" r="6" fill="#6a3f1c" opacity="0.9" />

            {/* Center soccer ball */}
            <g filter="url(#glow)">
              <circle cx="250" cy="248" r="76" fill="url(#ballGrad)" stroke="#6a3f1c" strokeWidth="5" />
              <polygon points="250,207 272,222 264,246 236,246 228,222" fill="none" stroke="#f0d7a4" strokeWidth="2" opacity="0.8" />
              <path d="M228 222 L205 210 M272 222 L295 210 M236 246 L220 269 M264 246 L280 269" stroke="#f0d7a4" strokeWidth="2" opacity="0.65" />
              <path d="M220 269 Q250 283 280 269" fill="none" stroke="#f0d7a4" strokeWidth="2" opacity="0.6" />
            </g>

            {/* Ribbon and motto */}
            <g filter="url(#shadow)">
              <path d="M112 272 L152 240 L158 306 L116 328 Z" fill="#cfba94" opacity="0.9" />
              <path d="M388 272 L348 240 L342 306 L384 328 Z" fill="#cfba94" opacity="0.9" />
              <path d="M116 286 C160 262, 340 262, 384 286 C340 322, 160 322, 116 286 Z" fill="url(#ribbonGrad)" stroke="#8a5b2c" strokeWidth="3" />
              <path d="M120 292 C170 274, 330 274, 380 292" fill="none" stroke="#fff" strokeWidth="2" opacity="0.45" />
            </g>

            <text
              x="250"
              y="301"
              textAnchor="middle"
              fill="#5f3718"
              fontSize="30"
              fontWeight="600"
              style={{ fontFamily: "Cinzel, serif" }}
            >
              Donde Nacen las Leyendas
            </text>

            {/* Specular gold shine */}
            <path
              d="M330 112 C374 146, 390 214, 368 282"
              fill="none"
              stroke="#f6e2b0"
              strokeWidth="10"
              strokeLinecap="round"
              opacity="0.55"
            />
          </svg>
        </div>
      </motion.div>

      {/* Headline */}
      <div className="relative z-10 text-center max-w-4xl px-2">
        <BlurText
          text="SOMOS LA RAÍZ QUE LATE ORO Y TIERRA"
          delay={180}
          animateBy="words"
          direction="top"
          stepDuration={0.6}
          className="font-cinzel text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold tracking-[0.05em] text-white leading-tight justify-center"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 sm:mt-6 md:mt-8 text-neutral-400 text-xs sm:text-sm md:text-base tracking-[0.1em] sm:tracking-[0.15em] font-inter font-light uppercase"
        >
          Curadores del fútbol, como un tesoro de México
        </motion.p>
      </div>

      {/* ─── El Recorrido intro ─── */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.2, duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mt-16 sm:mt-20 md:mt-28 w-full max-w-3xl mx-auto text-center px-4"
      >
        {/* Decorative divider */}
        <div className="flex items-center gap-4 mb-8 sm:mb-10">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/20 to-gold/5" />
          <span className="text-[9px] sm:text-[10px] tracking-[0.5em] text-gold/50 font-inter uppercase">
            El recorrido
          </span>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent via-gold/20 to-gold/5" />
        </div>

        {/* Route title */}
        <h2 className="font-cinzel text-xl sm:text-2xl md:text-4xl tracking-[0.12em] sm:tracking-[0.18em] text-gold mb-2 sm:mb-3">
          RUTA SAGRADA
        </h2>
        <p className="font-cinzel text-[11px] sm:text-xs md:text-sm tracking-[0.2em] text-gold/60 mb-8 sm:mb-10 italic">
          Donde nacen las leyendas
        </p>

        {/* Description */}
        <p className="text-neutral-400 text-xs sm:text-sm md:text-base font-inter font-light leading-relaxed sm:leading-loose tracking-wide max-w-2xl mx-auto mb-6 sm:mb-8">
          Un recorrido inmersivo donde se activa el cuerpo, se honra la historia
          y se proyecta el futuro del fútbol en México.
        </p>

        {/* Quote */}
        <p className="text-[11px] sm:text-xs tracking-[0.15em] text-neutral-500 font-inter font-light italic max-w-lg mx-auto leading-relaxed">
          "Desde la cancha barrial hasta el escenario internacional, cada momento deja huella."
        </p>

        {/* CTA */}
        <div className="mt-10 sm:mt-12">
          <a
            href="#experiencias"
            className="
              inline-block px-6 sm:px-10 py-3 sm:py-4 
              border border-gold/60 text-gold 
              text-[10px] sm:text-[11px] tracking-[0.25em] sm:tracking-[0.35em] font-inter
              transition-all duration-700 ease-out
              hover:bg-gold hover:text-obsidian hover:border-gold
              hover:shadow-[0_0_40px_rgba(201,168,76,0.15)]
              active:scale-95
            "
          >
            EXPLORAR LA RUTA
          </a>
        </div>

        {/* Decorative bottom dots */}
        <div className="mt-8 sm:mt-10 flex justify-center gap-2">
          <div className="w-1 h-1 rounded-full bg-gold/30" />
          <div className="w-1.5 h-1.5 rounded-full bg-gold/20" />
          <div className="w-1 h-1 rounded-full bg-gold/10" />
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.5, duration: 1 }}
        className="absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2 hidden sm:block"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-[9px] tracking-[0.4em] text-neutral-600 font-inter">SCROLL</span>
          <svg width="12" height="20" viewBox="0 0 12 20" fill="none">
            <rect x="0.5" y="0.5" width="11" height="19" rx="5.5" stroke="#C9A84C" strokeWidth="0.5" opacity="0.3" />
            <motion.circle
              animate={{ cy: [6, 14, 6] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
              cx="6" r="2" fill="#C9A84C" opacity="0.5"
            />
          </svg>
        </motion.div>
      </motion.div>

      {/* Bottom border */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/10 to-transparent" />
    </section>
  );
};

export default Hero;
