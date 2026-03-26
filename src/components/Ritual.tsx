import { motion } from "motion/react";

const Ritual = () => {
  return (
    <section className="relative py-16 sm:py-24 md:py-36 px-4 sm:px-6 lg:px-10 xl:px-16 2xl:px-20 overflow-hidden">
      {/* Top border */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent" />

      <div className="layout-shell text-center relative">
        {/* Sacred symbols background */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.04]">
          <svg viewBox="0 0 600 400" className="w-full h-full">
            {/* Cross */}
            <line x1="300" y1="50" x2="300" y2="350" stroke="#C9A84C" strokeWidth="1" />
            <line x1="150" y1="200" x2="450" y2="200" stroke="#C9A84C" strokeWidth="1" />
            {/* Diagonal cross */}
            <line x1="180" y1="80" x2="420" y2="320" stroke="#C9A84C" strokeWidth="0.5" />
            <line x1="420" y1="80" x2="180" y2="320" stroke="#C9A84C" strokeWidth="0.5" />
            {/* Circle */}
            <circle cx="300" cy="200" r="100" fill="none" stroke="#C9A84C" strokeWidth="0.5" />
            {/* Diamond */}
            <polygon points="300,80 420,200 300,320 180,200" fill="none" stroke="#C9A84C" strokeWidth="0.5" />
            {/* Arrows */}
            <path d="M300,50 L310,70 L290,70 Z" fill="#C9A84C" />
            <path d="M300,350 L310,330 L290,330 Z" fill="#C9A84C" />
            <path d="M150,200 L170,190 L170,210 Z" fill="#C9A84C" />
            <path d="M450,200 L430,190 L430,210 Z" fill="#C9A84C" />
            {/* Stars */}
            <g fill="#C9A84C" opacity="0.5">
              <circle cx="200" cy="120" r="2" />
              <circle cx="400" cy="120" r="2" />
              <circle cx="200" cy="280" r="2" />
              <circle cx="400" cy="280" r="2" />
              <circle cx="300" cy="200" r="3" />
            </g>
          </svg>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10"
        >
          <h2 className="font-cinzel text-2xl sm:text-3xl md:text-5xl lg:text-7xl tracking-[0.1em] sm:tracking-[0.15em] text-white leading-tight">
            EL JUEGO ES
            <br />
            <span className="text-gold">NUESTRO RITO.</span>
          </h2>
        </motion.div>

        {/* Decorative diamond below */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-8 sm:mt-12 flex justify-center"
        >
          <svg width="30" height="30" viewBox="0 0 30 30">
            <polygon points="15,0 30,15 15,30 0,15" fill="#C9A84C" opacity="0.6" />
            <polygon points="15,5 25,15 15,25 5,15" fill="#C9A84C" opacity="0.3" />
          </svg>
        </motion.div>
      </div>

      {/* Bottom border */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/10 to-transparent" />
    </section>
  );
};

export default Ritual;
