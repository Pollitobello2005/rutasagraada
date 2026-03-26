import { motion } from "motion/react";
import DecryptedText from "./reactbits/DecryptedText";
import SpotlightCard from "./reactbits/SpotlightCard";

const embajadoresData = [
  {
    name: "LEYENDA LOCAL",
    role: "Ex-jugador Profesional",
    quote: "\"El barrio me enseñó todo. Regresar a la tierra donde tiré mi primer balón es el mayor honor de mi carrera.\"",
    initial: "L"
  },
  {
    name: "REFERENTE COMUNITARIO",
    role: "Director Técnico Llanero",
    quote: "\"Más que formar futbolistas, formamos personas. La Ruta Sagrada nos da voz ante el mundo entero.\"",
    initial: "R"
  },
  {
    name: "ÍCONO TAPATÍO",
    role: "Aficionada Histórica",
    quote: "\"Nuestros abuelos iniciaron la porra en estos campos. Nosotros continuamos el legado para que nunca muera.\"",
    initial: "I"
  }
];

const Embajadores = () => {
  return (
    <section id="embajadores" className="relative py-16 sm:py-24 md:py-36 px-4 sm:px-6 lg:px-10 xl:px-16 2xl:px-20 bg-black">
      <div className="layout-shell relative z-10">
        
        {/* ENCABEZADO */}
        <div className="text-center mb-8">
          <span className="text-[9px] tracking-[0.5em] text-gold/40 font-inter uppercase">
            — Nuestro Legado —
          </span>
        </div>
        <div className="text-center mb-24">
          <h2 className="mb-6">
            <DecryptedText
              text="EMBAJADORES"
              animateOn="view"
              sequential={true}
              speed={60}
              revealDirection="center"
              className="text-gold font-cinzel text-3xl sm:text-4xl md:text-6xl tracking-[0.15em] sm:tracking-[0.2em]"
              encryptedClassName="text-gold/30 font-cinzel"
              characters="◆◇●○▲△★☆✦✧"
              parentClassName="inline-flex"
            />
          </h2>
          <p className="text-neutral-400 font-light text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Voces auténticas que trascienden la cancha. Nuestros embajadores son portadores del fuego llanero, llevando el mensaje del barrio al mundo entero.
          </p>
        </div>

        {/* GRID DE EMBAJADORES */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-14">
          {embajadoresData.map((embajador, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.15, duration: 0.8, ease: "easeOut" }}
            >
              <SpotlightCard
                spotlightColor="rgba(201, 168, 76, 0.15)"
                className="group h-full p-0 border-white/5 hover:border-gold/30 transition-all duration-700 bg-obsidian-light/20 backdrop-blur-sm"
              >
                {/* Espacio para Foto Real (Placeholder) */}
                <div className="w-full h-48 sm:h-56 bg-gradient-to-b from-white/5 to-transparent relative overflow-hidden flex items-center justify-center border-b border-white/5 group-hover:from-white/10 transition-colors duration-500">
                  <span className="font-cinzel text-6xl text-white/5 group-hover:text-gold/10 group-hover:scale-110 transition-all duration-500">
                    {embajador.initial}
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />
                </div>

                {/* Info Embajador */}
                <div className="p-6 sm:p-8 text-center relative -mt-8">
                  {/* Avatar Circular Simulando Perfil */}
                  <div className="font-cinzel w-16 h-16 mx-auto bg-[#0a0a0a] rounded-full border border-gold/30 mb-4 flex items-center justify-center shadow-[0_0_15px_rgba(201,168,76,0.1)] overflow-hidden text-gold/40 text-xl group-hover:text-gold/80 transition-colors">
                    {embajador.initial}
                  </div>
                  
                  <h3 className="font-cinzel tracking-[0.15em] text-white text-base sm:text-lg mb-1">
                    {embajador.name}
                  </h3>
                  <h4 className="font-inter text-gold/80 text-[10px] sm:text-xs tracking-widest uppercase mb-4">
                    {embajador.role}
                  </h4>
                  
                  <p className="font-inter font-light text-neutral-500 text-[11px] sm:text-xs leading-relaxed italic max-w-xs mx-auto">
                    {embajador.quote}
                  </p>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

      </div>
      
      {/* Línea decorativa */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
    </section>
  );
};

export default Embajadores;
