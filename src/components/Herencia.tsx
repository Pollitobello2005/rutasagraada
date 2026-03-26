import { motion } from "motion/react";
import DecryptedText from "./reactbits/DecryptedText";
import SpotlightCard from "./reactbits/SpotlightCard";

const herenciaItems = [
  {
    title: "EL BALÓN SAGRADO:",
    subtitle: "ARTESANÍA Y PASIÓN",
    description:
      "Cada esfera es un lienzo de tradición ancestral. Elaborado con las técnicas milenarias del arte Wixárika, cada detalle representa la conexión entre el juego y lo divino.",
    image: "balon",
  },
  {
    title: "EL JERSEY DE LEYENDA:",
    subtitle: "UN UNIFORME DE CULTO",
    description:
      "Más que una prenda, un manifiesto. Tejido con fibras que cuentan historias de guerreros y campos sagrados. Una pieza de colección que trasciende el tiempo.",
    image: "jersey",
  },
  {
    title: "EL ESTADIO MÁGICO:",
    subtitle: "UN TEMPLO DEL JUEGO",
    description:
      "Donde el rugido de la afición se convierte en oración. Un recinto que honra la arquitectura prehispánica y la pasión mexicana por el fútbol.",
    image: "estadio",
  },
];

// Inline SVG placeholders for the three herencia items
const HerenciaImage = ({ type }: { type: string }) => {
  if (type === "balon") {
    return (
      <svg viewBox="0 0 300 300" className="w-full h-full">
        <defs>
          <radialGradient id="hBallGrad" cx="40%" cy="35%">
            <stop offset="0%" stopColor="#1a1610" />
            <stop offset="100%" stopColor="#0a0908" />
          </radialGradient>
        </defs>
        <rect width="300" height="300" fill="#0a0a0a" />
        <circle cx="150" cy="150" r="100" fill="url(#hBallGrad)" />
        <g stroke="#C9A84C" strokeWidth="0.8" fill="none" opacity="0.5">
          <polygon points="150,80 175,100 168,130 132,130 125,100" />
          <polygon points="150,50 180,70 175,100 125,100 120,70" />
          <polygon points="180,70 210,85 200,120 175,100 150,80" />
          <polygon points="200,120 210,155 190,180 168,130 175,100" />
          <polygon points="132,130 168,130 190,180 150,200 110,180" />
          <polygon points="125,100 132,130 110,180 90,155 100,120" />
        </g>
        <circle cx="150" cy="110" r="10" fill="none" stroke="#3AAFA9" strokeWidth="1" opacity="0.7" />
        <circle cx="150" cy="110" r="4" fill="#3AAFA9" opacity="0.5" />
        <circle cx="150" cy="110" r="2" fill="#C9A84C" opacity="0.8" />
      </svg>
    );
  }

  if (type === "jersey") {
    return (
      <svg viewBox="0 0 300 300" className="w-full h-full">
        <rect width="300" height="300" fill="#0a0a0a" />
        {/* Jersey shape */}
        <g fill="none" stroke="#3AAFA9" strokeWidth="1" opacity="0.7">
          <path d="M110,80 L100,100 L80,95 L70,130 L100,140 L100,220 L200,220 L200,140 L230,130 L220,95 L200,100 L190,80 Z" />
          {/* Collar */}
          <path d="M120,80 Q150,95 180,80" />
        </g>
        {/* Fill */}
        <path d="M110,80 L100,100 L80,95 L70,130 L100,140 L100,220 L200,220 L200,140 L230,130 L220,95 L200,100 L190,80 Z"
          fill="#3AAFA9" opacity="0.15" />
        {/* Pattern details */}
        <g stroke="#C9A84C" strokeWidth="0.5" opacity="0.4">
          <path d="M120,120 L150,110 L180,120" />
          <path d="M125,140 L150,130 L175,140" />
          <path d="M130,160 L150,150 L170,160" />
          <circle cx="150" cy="170" r="15" fill="none" />
        </g>
        {/* Number */}
        <text x="150" y="195" textAnchor="middle" fill="#C9A84C" opacity="0.5" fontSize="30" fontFamily="serif">10</text>
      </svg>
    );
  }

  // Estadio
  return (
    <svg viewBox="0 0 300 300" className="w-full h-full">
      <rect width="300" height="300" fill="#0a0a0a" />
      {/* Stadium oval */}
      <ellipse cx="150" cy="160" rx="120" ry="60" fill="none" stroke="#C9A84C" strokeWidth="0.8" opacity="0.4" />
      <ellipse cx="150" cy="140" rx="120" ry="60" fill="none" stroke="#C9A84C" strokeWidth="0.5" opacity="0.25" />
      {/* Field */}
      <ellipse cx="150" cy="165" rx="90" ry="40" fill="#0d1a0d" opacity="0.5" />
      <ellipse cx="150" cy="165" rx="90" ry="40" fill="none" stroke="#2a5a2a" strokeWidth="0.5" opacity="0.3" />
      {/* Center circle */}
      <circle cx="150" cy="165" r="15" fill="none" stroke="#ffffff" strokeWidth="0.3" opacity="0.2" />
      <line x1="60" y1="165" x2="240" y2="165" stroke="#ffffff" strokeWidth="0.3" opacity="0.15" />
      {/* Lights */}
      <g fill="#C9A84C" opacity="0.6">
        <circle cx="60" cy="100" r="3" />
        <circle cx="240" cy="100" r="3" />
        <circle cx="50" cy="105" r="2" />
        <circle cx="250" cy="105" r="2" />
      </g>
      {/* Light beams */}
      <g stroke="#C9A84C" strokeWidth="0.3" opacity="0.1">
        <line x1="60" y1="100" x2="150" y2="165" />
        <line x1="240" y1="100" x2="150" y2="165" />
      </g>
    </svg>
  );
};

const Herencia = () => {
  return (
    <section id="herencia" className="relative py-16 sm:py-24 md:py-36 px-4 sm:px-6 lg:px-10 xl:px-16 2xl:px-20">
      {/* Section title */}
      <div className="layout-shell">
        <div className="text-center mb-4">
          <span className="text-[10px] tracking-[0.5em] text-gold/40 font-inter uppercase">
            — Descubre —
          </span>
        </div>
        <h2 className="text-center mb-12 sm:mb-20 md:mb-28">
          <DecryptedText
            text="HERENCIA"
            animateOn="view"
            sequential={true}
            speed={60}
            revealDirection="center"
            className="text-gold font-cinzel"
            parentClassName="font-cinzel text-3xl sm:text-4xl md:text-6xl tracking-[0.15em] sm:tracking-[0.2em] text-gold inline-block"
            encryptedClassName="text-gold/30 font-cinzel"
            characters="◆◇●○▲△★☆✦✧"
          />
        </h2>

        {/* Three columns — last item centers when orphaned at 2-col */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 grid-center-orphan">
          {herenciaItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                delay: i * 0.2,
                duration: 0.9,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <SpotlightCard
                spotlightColor="rgba(201, 168, 76, 0.12)"
                className="group h-full p-0 border-gold/10 hover:border-gold/25 transition-colors duration-700"
              >
                {/* Image container with zoom */}
                <div className="overflow-hidden aspect-[4/3]">
                  <div className="w-full h-full transition-transform duration-700 group-hover:scale-105">
                    <HerenciaImage type={item.image} />
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 sm:p-6 md:p-8">
                  <h3 className="font-cinzel text-xs sm:text-sm md:text-base tracking-[0.1em] sm:tracking-[0.15em] text-white leading-relaxed">
                    {item.title}
                  </h3>
                  <h4 className="font-cinzel text-xs sm:text-sm md:text-base tracking-[0.1em] sm:tracking-[0.15em] text-gold/80 mt-1">
                    {item.subtitle}
                  </h4>
                  <p className="mt-3 sm:mt-4 text-[12px] sm:text-[13px] leading-relaxed text-neutral-500 font-inter font-light">
                    {item.description}
                  </p>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom decorative line */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
    </section>
  );
};

export default Herencia;
