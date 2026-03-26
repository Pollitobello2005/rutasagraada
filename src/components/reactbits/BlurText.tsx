import { useRef, useCallback, useMemo } from "react";
import { motion, useInView, type Variant } from "motion/react";

interface BlurTextProps {
  text?: string;
  delay?: number;
  className?: string;
  animateBy?: "words" | "letters";
  direction?: "top" | "bottom";
  threshold?: number;
  rootMargin?: string;
  animationFrom?: Record<string, string | number>;
  animationTo?: Record<string, string | number>[];
  easing?: (t: number) => number;
  onAnimationComplete?: () => void;
  stepDuration?: number;
}

const BlurText: React.FC<BlurTextProps> = ({
  text = "",
  delay = 200,
  className = "",
  animateBy = "words",
  direction = "top",
  threshold = 0.1,
  rootMargin = "0px",
  animationFrom,
  animationTo,
  easing = (t: number) => t,
  onAnimationComplete,
  stepDuration = 0.35,
}) => {
  const elements = animateBy === "words" ? text.split(" ") : text.split("");
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, margin: rootMargin as any, amount: threshold });
  const animatedCount = useRef(0);

  const defaultFrom: Record<string, string | number> = useMemo(() => ({
    filter: "blur(10px)",
    opacity: 0,
    y: direction === "top" ? -30 : 30,
  }), [direction]);

  const defaultTo: Record<string, string | number>[] = useMemo(() => [
    {
      filter: "blur(0px)",
      opacity: 1,
      y: 0,
    },
  ], []);

  const from = animationFrom || defaultFrom;
  const to = animationTo || defaultTo;

  const handleComplete = useCallback(() => {
    animatedCount.current += 1;
    if (animatedCount.current === elements.length && onAnimationComplete) {
      onAnimationComplete();
    }
  }, [elements.length, onAnimationComplete]);

  return (
    <p ref={ref} className={`flex flex-wrap ${className}`}>
      {elements.map((el, i) => {
        const fromVariant: Variant = { ...from };
        const toVariant: Variant = {};

        to.forEach((step) => {
          Object.entries(step).forEach(([key, value]) => {
            (toVariant as Record<string, string | number>)[key] = value;
          });
        });

        toVariant.transition = {
          delay: (i * delay) / 1000,
          duration: stepDuration,
          ease: easing,
        };

        return (
          <motion.span
            key={i}
            initial={fromVariant}
            animate={inView ? toVariant : fromVariant}
            onAnimationComplete={handleComplete}
            className="inline-block will-change-[filter,opacity,transform]"
          >
            {el}
            {animateBy === "words" && i < elements.length - 1 ? "\u00A0" : ""}
          </motion.span>
        );
      })}
    </p>
  );
};

export default BlurText;
