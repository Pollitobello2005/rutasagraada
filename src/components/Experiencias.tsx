import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";

/* ────────────────────────── DATOS DEL VIAJE (12 PASOS) ────────────────────────── */
const iterinarioOriginal = [
  {
    number: "01",
    title: "Bienvenida",
    location: "Plaza Atemajac",
    image: "/images/1_atemajac.jpg",
    shortDesc: "Entrega de boleto coleccionable y presentación oficial donde todo inicia."
  },
  {
    number: "02",
    title: "Equipos",
    location: "Convivencia",
    image: "/images/7_minerva.jpg",
    shortDesc: "División en vans y elección de capitanes para fortalecer la unión de la jornada."
  },
  {
    number: "03",
    title: "En Ruta",
    location: "Vehículo",
    image: "/images/2_campo.jpg",
    shortDesc: "Historias futboleras y porras épicas rumbo a las entrañas de las canchas llaneras."
  },
  {
    number: "04",
    title: "Campo Imperio",
    location: "La Experiencia",
    image: "/images/2_campo.jpg",
    shortDesc: "Tiros a portería y un profundo homenaje a tus pioneros en la cancha."
  },
  {
    number: "05",
    title: "Barrios Históricos",
    location: "Lomas del Batán",
    image: "/images/5_santatere.jpg",
    shortDesc: "Recorrido narrativo profundo por los auténticos semilleros del fútbol mexicano."
  },
  {
    number: "06",
    title: "Innovación",
    location: "Tequila Labs",
    image: "/images/4_tequila.jpg",
    shortDesc: "Conexión perfecta entre la pasión deportiva y el emprendimiento tapatío."
  },
  {
    number: "07",
    title: "Santa Tere",
    location: "Barrio Tradicional",
    image: "/images/5_santatere.jpg",
    shortDesc: "Caminata cultural descubriendo anécdotas barriales e historias comunitarias."
  },
  {
    number: "08",
    title: "Gastronomía",
    location: "Karnes Garibaldi",
    image: "/images/6_carne.jpg",
    shortDesc: "Convivencia y sabor en el lugar del Récord Guinness para cerrar el medio tiempo."
  },
  {
    number: "09",
    title: "Sedes de Leyenda",
    location: "Jalisco y Akron",
    image: "/images/3_jalisco.jpg",
    shortDesc: "Narración en los altares mundialistas de 1970, 1986 y la magna sede de 2026."
  },
  {
    number: "10",
    title: "El Intercambio",
    location: "Comunidad",
    image: "/images/7_minerva.jpg",
    shortDesc: "Experimenta la icónica tradición mundialista compartiendo una playera con otro aficionado."
  },
  {
    number: "11",
    title: "Memorias",
    location: "Recuerdos",
    image: "/images/9_ceremonia.jpg",
    shortDesc: "Firma de playeras y souvenirs sellando la camaradería construida en la ruta."
  },
  {
    number: "12",
    title: "Ceremonia",
    location: "Plaza Atemajac",
    image: "/images/9_ceremonia.jpg",
    shortDesc: "Regalo de despedida con accesos digitales y un símbolo sorpresa de nuestro legado."
  }
];

/* ────────────────────────── DATOS DE FASES ────────────────────────── */
type PhaseTab = "antes" | "durante" | "despues";

const phasesData = {
  antes: [
    { title: "El Decálogo Digital", icon: "I" },
    { title: "Logística y Recomendaciones", icon: "II" },
    { title: "Horarios Precisos", icon: "III" }
  ],
  durante: [
    { title: "Guías Bilingües", icon: "I" },
    { title: "Activación en Cancha", icon: "II" },
    { title: "Karnes Garibaldi & Labs", icon: "III" }
  ],
  despues: [
    { title: "Souvenirs de Colección", icon: "I" },
    { title: "Archivo Histórico", icon: "II" },
    { title: "Estatus de Embajador", icon: "III" }
  ]
};

/* ────────────────────── Main Component ────────────────────── */
const Experiencias = () => {
  const [activeTab, setActiveTab] = useState<PhaseTab>("durante");
  const [hoveredStation, setHoveredStation] = useState(0);

  return (
    <section id="experiencias" className="relative py-20 md:py-32 bg-black overflow-hidden font-inter border-t border-gold/10">
      
      {/* Fondo Abstracto Glassmorphism */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#C9A84C] opacity-[0.03] blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#3AAFA9] opacity-[0.03] blur-[150px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto layout-shell relative z-10 px-4 sm:px-8">
        
        {/* ENCABEZADO PREMIUM CONCEPTUAL MINIMALISTA */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-20 sm:mb-32"
        >
          <span className="text-[9px] sm:text-[10px] tracking-[0.5em] text-gold/60 font-medium uppercase block mb-6">
            Ruta Sagrada
          </span>
          <h2 className="font-cinzel text-4xl sm:text-6xl lg:text-7xl tracking-[0.05em] text-white leading-tight mx-auto max-w-4xl">
            Donde nacen <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C9A84C] via-[#E4CD7A] to-[#A8893D] italic pr-2">
              las leyendas.
            </span>
          </h2>
          <p className="mt-8 text-neutral-500 font-light text-xs sm:text-sm max-w-xl mx-auto tracking-widest uppercase">
            8 horas de inmersión en la cultura del fútbol de barrio.
          </p>
        </motion.div>

        {/* ──────────────── FASES DE LA EXPERIENCIA (TABS MINIMALISTAS) ──────────────── */}
        <div className="mb-24 sm:mb-40">
          <div className="flex justify-center gap-4 sm:gap-12 mb-16">
            {(["antes", "durante", "despues"] as PhaseTab[]).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative font-cinzel text-xs sm:text-sm tracking-[0.2em] uppercase transition-all duration-500 pb-2
                  ${activeTab === tab 
                    ? "text-gold border-b border-gold" 
                    : "text-neutral-600 hover:text-white border-b border-transparent"}
                `}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="min-h-[350px] sm:min-h-[150px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, scale: 0.98, y: 5 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -5 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12"
              >
                {phasesData[activeTab].map((item, idx) => (
                  <div key={idx} className="group cursor-default border-t border-white/5 pt-6 hover:border-gold/30 transition-colors duration-500">
                    <div className="font-cinzel text-sm mb-4 text-gold/30">{item.icon}.</div>
                    <h4 className="font-cinzel text-white text-base sm:text-lg tracking-wide group-hover:text-gold transition-colors">{item.title}</h4>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* ──────────────── 12 ESTACIONES (LISTA INTERACTIVA HOVER) ──────────────── */}
      <div className="relative w-full min-h-[700px] border-y border-white/5 py-16 sm:py-24 bg-black flex items-center">
        {/* Imagen de Fondo Dinámica */}
        <AnimatePresence mode="wait">
          <motion.img 
            key={hoveredStation}
            src={iterinarioOriginal[hoveredStation].image}
            alt="Fondo interactivo"
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.45, scale: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          />
        </AnimatePresence>
        
        {/* Gradientes para fundir con el fondo negro general y permitir ver la foto a la derecha */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/60 to-transparent/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-90" />

        {/* Tarjeta Descriptiva "Glassmorphism" Sobre la Imagen (Visible en Tablet/Desktop) */}
        <div className="absolute top-1/2 right-4 sm:right-10 lg:right-20 xl:right-32 -translate-y-1/2 w-64 md:w-80 lg:w-96 hidden md:block z-20 pointer-events-none">
          <AnimatePresence mode="wait">
             <motion.div
                key={hoveredStation}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
             >
                <div className="bg-black/30 backdrop-blur-md border border-white/10 p-6 rounded-2xl shadow-2xl">
                   <p className="font-cinzel text-gold/80 mb-3 tracking-[0.15em] text-xs uppercase">
                     {iterinarioOriginal[hoveredStation].location}
                   </p>
                   <p className="text-white/90 font-inter font-light leading-relaxed text-sm">
                      {iterinarioOriginal[hoveredStation].shortDesc}
                   </p>
                </div>
             </motion.div>
          </AnimatePresence>
        </div>

        <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-8">
          <div className="mb-12">
            <h3 className="font-cinzel text-xl sm:text-2xl text-gold/50 tracking-[0.2em] mb-2">ITINERARIO</h3>
            <p className="text-white/40 font-inter text-xs tracking-widest uppercase">45 km a través del honor.</p>
          </div>

          <div className="flex flex-col gap-0 w-full md:w-2/3 lg:w-3/4">
            {iterinarioOriginal.map((point, idx) => (
              <div 
                key={idx}
                onMouseEnter={() => setHoveredStation(idx)}
                className={`group flex items-center gap-6 cursor-pointer transition-all duration-500 py-4 sm:py-5 border-b 
                  ${hoveredStation === idx ? 'border-gold/40' : 'border-white/5 hover:border-white/20'}`}
              >
                <span className={`font-cinzel text-sm sm:text-xl transition-colors duration-500 w-8 sm:w-16 ${hoveredStation === idx ? 'text-gold' : 'text-white/20'}`}>
                  {point.number}
                </span>
                
                <h3 className={`font-cinzel text-xl sm:text-3xl md:text-5xl tracking-wide transition-all duration-700 w-full 
                  ${hoveredStation === idx ? 'text-white translate-x-2 sm:translate-x-6' : 'text-white/40'}`}>
                  {point.title}
                </h3>
                
                {/* Location revela sólo en hover */}
                <AnimatePresence>
                  {hoveredStation === idx && (
                    <motion.span 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      className="hidden md:inline-flex ml-auto text-[9px] tracking-[0.2em] font-inter uppercase text-gold/80 border border-gold/20 px-4 py-1.5 rounded-full backdrop-blur-sm whitespace-nowrap"
                    >
                      {point.location}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ──────────────── BENTO GRID (RESUMIDO) ──────────────── */}
      <div className="max-w-7xl mx-auto layout-shell relative z-10 px-4 sm:px-8 mt-24">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 mb-20"
        >
          {/* Tarjeta 1 */}
          <div className="group p-8 md:p-14 rounded-[2rem] bg-gradient-to-br from-[#0a0a0a] to-black border border-white/5 flex flex-col justify-end min-h-[300px] overflow-hidden hover:border-gold/20 transition-all duration-700">
             <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity duration-700">
               <span className="text-8xl font-cinzel text-gold">2026</span>
             </div>
             <h3 className="font-cinzel text-2xl sm:text-3xl text-white mb-2 tracking-widest relative z-10">Conexión Global</h3>
             <p className="text-neutral-500 text-xs sm:text-sm font-light tracking-wide uppercase relative z-10">La antesala cultural al Mundial.</p>
          </div>

          {/* Tarjeta 2 */}
          <div className="p-8 md:p-14 rounded-[2rem] bg-gradient-to-b from-gold/5 to-transparent border border-gold/10 flex flex-col justify-center min-h-[300px]">
            <h3 className="font-cinzel text-2xl sm:text-3xl text-gold mb-2 tracking-widest">Impacto Social</h3>
            <p className="text-neutral-500 text-xs sm:text-sm font-light tracking-wide uppercase">Patrocinio directo a canchas comunitarias.</p>
          </div>
        </motion.div>
      </div>

    </section>
  );
};

export default Experiencias;
