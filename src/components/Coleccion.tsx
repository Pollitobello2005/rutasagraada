import { motion } from "motion/react";
import DecryptedText from "./reactbits/DecryptedText";
import SpotlightCard from "./reactbits/SpotlightCard";

const products = [
  {
    title: "EL BALÓN SAGRADO:",
    subtitle: "ARTESANÍA Y PASIÓN",
    price: "$4,500 MXN",
    tag: "EDICIÓN LIMITADA",
    image: "balon",
  },
  {
    title: "EL JERSEY DE LEYENDA:",
    subtitle: "UNIFORME DE CULTO",
    price: "$3,200 MXN",
    tag: "PRE-ORDEN",
    image: "jersey",
  },
  {
    title: "MEZCAL RITUAL CON BOTÁNICA REGIO 80 Y COPALÉ",
    subtitle: "",
    price: "$6,800 MXN",
    tag: "COLECCIÓN SAGRADA",
    image: "mezcal",
  },
];

const ProductImage = ({ type }: { type: string }) => {
  if (type === "balon") {
    return (
      <svg viewBox="0 0 300 400" className="w-full h-full">
        <rect width="300" height="400" fill="#0a0908" />
        <defs>
          <radialGradient id="pBallGrad" cx="45%" cy="40%">
            <stop offset="0%" stopColor="#1a1610" />
            <stop offset="100%" stopColor="#0a0908" />
          </radialGradient>
        </defs>
        <circle cx="150" cy="190" r="110" fill="url(#pBallGrad)" />
        <g stroke="#C9A84C" strokeWidth="0.8" fill="none" opacity="0.45">
          <polygon points="150,110 180,135 170,170 130,170 120,135" />
          <polygon points="150,75 185,100 180,135 120,135 115,100" />
          <polygon points="185,100 220,120 210,160 180,135 150,110" />
          <polygon points="210,160 220,200 195,230 170,170 180,135" />
          <polygon points="130,170 170,170 195,230 150,260 105,230" />
          <polygon points="120,135 130,170 105,230 80,200 90,160" />
          <polygon points="115,100 120,135 90,160 80,120 100,95" />
        </g>
        <circle cx="150" cy="145" r="12" fill="none" stroke="#3AAFA9" strokeWidth="1.2" opacity="0.7" />
        <circle cx="150" cy="145" r="5" fill="#3AAFA9" opacity="0.5" />
        <circle cx="150" cy="145" r="2.5" fill="#C9A84C" opacity="0.8" />
        {/* Decorative dots */}
        <g fill="#C9A84C" opacity="0.3">
          <circle cx="150" cy="85" r="2" />
          <circle cx="200" cy="130" r="2" />
          <circle cx="100" cy="130" r="2" />
          <circle cx="205" cy="210" r="2" />
          <circle cx="95" cy="210" r="2" />
        </g>
      </svg>
    );
  }

  if (type === "jersey") {
    return (
      <svg viewBox="0 0 300 400" className="w-full h-full">
        <rect width="300" height="400" fill="#0a0908" />
        <g fill="none" stroke="#3AAFA9" strokeWidth="1" opacity="0.6">
          <path d="M110,100 L95,125 L70,118 L55,160 L90,172 L90,300 L210,300 L210,172 L245,160 L230,118 L205,125 L190,100 Z" />
          <path d="M120,100 Q150,118 180,100" />
        </g>
        <path d="M110,100 L95,125 L70,118 L55,160 L90,172 L90,300 L210,300 L210,172 L245,160 L230,118 L205,125 L190,100 Z"
          fill="#3AAFA9" opacity="0.08" />
        <g stroke="#C9A84C" strokeWidth="0.5" opacity="0.35">
          <path d="M110,150 L150,138 L190,150" />
          <path d="M115,175 L150,163 L185,175" />
          <circle cx="150" cy="220" r="20" fill="none" />
        </g>
        <text x="150" y="230" textAnchor="middle" fill="#C9A84C" opacity="0.45" fontSize="28" fontFamily="serif">10</text>
      </svg>
    );
  }

  // Mezcal
  return (
    <svg viewBox="0 0 300 400" className="w-full h-full">
      <rect width="300" height="400" fill="#0a0908" />
      {/* Bottle shape */}
      <g fill="none" stroke="#C9A84C" strokeWidth="0.8" opacity="0.5">
        {/* Main bottle */}
        <path d="M135,100 L135,80 L140,60 L160,60 L165,80 L165,100 L175,130 L175,310 Q175,330 150,330 Q125,330 125,310 L125,130 Z" />
        {/* Label area */}
        <rect x="130" y="180" width="40" height="60" rx="3" />
      </g>
      <path d="M135,100 L135,80 L140,60 L160,60 L165,80 L165,100 L175,130 L175,310 Q175,330 150,330 Q125,330 125,310 L125,130 Z"
        fill="#1a1508" opacity="0.5" />
      {/* Label detail */}
      <g fill="#C9A84C" opacity="0.4">
        <text x="150" y="205" textAnchor="middle" fontSize="8" fontFamily="serif" letterSpacing="2">MEZCAL</text>
        <text x="150" y="220" textAnchor="middle" fontSize="6" fontFamily="serif" letterSpacing="1">RITUAL</text>
        <line x1="135" y1="225" x2="165" y2="225" stroke="#C9A84C" strokeWidth="0.3" />
      </g>
      {/* Second bottle hint */}
      <g opacity="0.3" transform="translate(35, 15)">
        <path d="M135,100 L135,80 L140,60 L160,60 L165,80 L165,100 L175,130 L175,310 Q175,330 150,330 Q125,330 125,310 L125,130 Z"
          fill="none" stroke="#C9A84C" strokeWidth="0.5" />
      </g>
      {/* Skull decoration */}
      <g transform="translate(85, 280)" opacity="0.25">
        <circle cx="15" cy="10" r="12" fill="none" stroke="#C9A84C" strokeWidth="0.8" />
        <circle cx="10" cy="8" r="3" fill="#C9A84C" opacity="0.5" />
        <circle cx="20" cy="8" r="3" fill="#C9A84C" opacity="0.5" />
        <path d="M12,16 L18,16" stroke="#C9A84C" strokeWidth="0.5" />
      </g>
    </svg>
  );
};

const Coleccion = () => {
  return (
    <section id="coleccion" className="relative py-16 sm:py-24 md:py-36 px-4 sm:px-6 lg:px-10 xl:px-16 2xl:px-20">
      <div className="layout-shell">
        {/* Section header */}
        <div className="text-center mb-4">
          <span className="text-[10px] tracking-[0.5em] text-gold/40 font-inter uppercase">
            — Adquiere —
          </span>
        </div>
        <h2 className="text-center mb-12 sm:mb-20 md:mb-28">
          <DecryptedText
            text="COLECCIÓN"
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

        {/* Product grid — last item centers when orphaned at 2-col */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 grid-center-orphan">
          {products.map((product, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                delay: i * 0.15,
                duration: 0.9,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <SpotlightCard
                spotlightColor="rgba(201, 168, 76, 0.12)"
                className="group h-full p-0 border-gold/10 hover:border-gold/25 transition-colors duration-700"
              >
                {/* Image */}
                <div className="overflow-hidden aspect-[3/4]">
                  <div className="w-full h-full transition-transform duration-700 group-hover:scale-105">
                    <ProductImage type={product.image} />
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 sm:p-6 md:p-8">
                  {/* Tag */}
                  <span className="text-[9px] tracking-[0.3em] text-gold/50 font-inter">
                    {product.tag}
                  </span>

                  <h3 className="font-cinzel text-xs sm:text-sm tracking-[0.1em] sm:tracking-[0.12em] text-white mt-2 sm:mt-3 leading-relaxed">
                    {product.title}
                  </h3>
                  {product.subtitle && (
                    <h4 className="font-cinzel text-sm tracking-[0.12em] text-gold/70 mt-1">
                      {product.subtitle}
                    </h4>
                  )}

                  <div className="flex items-center justify-between mt-4 sm:mt-6">
                    <span className="text-white font-cinzel text-base sm:text-lg tracking-wider">
                      {product.price}
                    </span>
                    <a
                      href="#"
                      className="
                        text-[10px] tracking-[0.25em] text-gold/70 font-inter
                        border-b border-gold/20 pb-0.5
                        hover:text-gold hover:border-gold/50
                        transition-all duration-500
                        py-1 -my-1
                      "
                    >
                      COMPRAR →
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Coleccion;
