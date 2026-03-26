import { useEffect, useState } from "react";
import Grainient from "./components/reactbits/Grainient";
import SplashCursor from "./components/reactbits/SplashCursor";
import ScrollVelocity from "./components/reactbits/ScrollVelocity";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Embajadores from "./components/Embajadores";
import Experiencias from "./components/Experiencias";
import Ritual from "./components/Ritual";

function App() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <div className="relative w-full min-h-screen bg-obsidian overflow-x-hidden">
      {/* Cinematic grain background */}
      <Grainient
        color1="#0a0a0a"
        color2="#050505"
        color3="#0d0d08"
        grainAmount={0.04}
      />

      {/* Golden liquid light cursor — desktop only */}
      {!isMobile && (
        <SplashCursor
          color={{ r: 201, g: 168, b: 76 }}
          particleCount={20}
          fadeSpeed={0.012}
          particleSize={3}
          spread={25}
        />
      )}

      {/* Main content layer */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <Experiencias />
        <Embajadores />

        {/* Scroll velocity marquee divider */}
        <div className="w-full py-8 sm:py-12 overflow-hidden border-y border-gold/5">
          <ScrollVelocity
            texts={["RUTA SAGRADA ✦ DONDE NACEN LAS LEYENDAS ✦", "ORO Y TIERRA ✦ FÚTBOL ES ARTE ✦"]}
            velocity={60}
            numCopies={4}
            className="font-cinzel text-2xl sm:text-3xl md:text-5xl tracking-[0.15em] text-gold/[0.07] uppercase"
          />
        </div>

        <Ritual />
      </div>
    </div>
  );
}

export default App;
