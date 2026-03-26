interface GrainientProps {
  grainAmount?: number;
  color1?: string;
  color2?: string;
  color3?: string;
  className?: string;
}

/**
 * Grainient — Pure CSS cinematic grain overlay.
 * Uses an inline SVG noise filter + CSS radial gradients.
 * Zero JS overhead, GPU-accelerated.
 */
const Grainient: React.FC<GrainientProps> = ({
  grainAmount = 0.06,
  color1 = "#0a0a0a",
  color2 = "#050505",
  color3 = "#0d0d08",
  className = "",
}) => {
  const grainOpacity = Math.min(1, grainAmount * 5);

  return (
    <div
      className={`fixed inset-0 w-full h-full pointer-events-none ${className}`}
      style={{ zIndex: 0 }}
    >
      {/* SVG filter for noise grain — defined once, used by CSS */}
      <svg className="absolute" width="0" height="0" aria-hidden="true">
        <filter id="grainFilter">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.65"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </svg>

      {/* Dark gradient base */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 30% 20%, ${color1} 0%, transparent 60%),
            radial-gradient(ellipse at 70% 80%, ${color3} 0%, transparent 60%),
            ${color2}
          `,
        }}
      />

      {/* Animated noise grain overlay */}
      <div
        className="absolute inset-0"
        style={{
          filter: "url(#grainFilter)",
          opacity: grainOpacity,
          mixBlendMode: "overlay",
        }}
      />

      {/* Subtle vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.5) 100%)",
        }}
      />
    </div>
  );
};

export default Grainient;
