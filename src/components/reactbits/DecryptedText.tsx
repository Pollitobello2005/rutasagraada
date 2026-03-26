import { useEffect, useRef, useState, useCallback, useMemo } from "react";
import { motion, useInView } from "motion/react";

interface DecryptedTextProps {
  text?: string;
  speed?: number;
  maxIterations?: number;
  sequential?: boolean;
  revealDirection?: "start" | "end" | "center";
  useOriginalCharsOnly?: boolean;
  characters?: string;
  className?: string;
  parentClassName?: string;
  encryptedClassName?: string;
  animateOn?: "view" | "hover" | "both";
}

const DecryptedText: React.FC<DecryptedTextProps> = ({
  text = "",
  speed = 50,
  maxIterations = 10,
  sequential = false,
  revealDirection = "start",
  useOriginalCharsOnly = false,
  characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()",
  className = "",
  parentClassName = "",
  encryptedClassName = "",
  animateOn = "hover",
}) => {
  const [displayText, setDisplayText] = useState(text);
  const [isHovering, setIsHovering] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const iterationCount = useRef(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  const availableChars = useMemo(() => {
    if (useOriginalCharsOnly) {
      return Array.from(new Set(text.split(""))).join("");
    }
    return characters;
  }, [text, characters, useOriginalCharsOnly]);

  const getRandomChar = useCallback(() => {
    return availableChars[Math.floor(Math.random() * availableChars.length)];
  }, [availableChars]);

  const shouldAnimate = useMemo(() => {
    if (animateOn === "hover") return isHovering;
    if (animateOn === "view") return inView && !hasAnimated;
    if (animateOn === "both") return isHovering || (inView && !hasAnimated);
    return false;
  }, [animateOn, isHovering, inView, hasAnimated]);

  useEffect(() => {
    if (!shouldAnimate) return;

    iterationCount.current = 0;

    const interval = setInterval(() => {
      iterationCount.current += 1;

      if (sequential) {
        const revealedCount = iterationCount.current;
        const newText = text.split("").map((char, i) => {
          let isRevealed = false;
          if (revealDirection === "start") isRevealed = i < revealedCount;
          else if (revealDirection === "end") isRevealed = i >= text.length - revealedCount;
          else if (revealDirection === "center") {
            const center = Math.floor(text.length / 2);
            isRevealed = Math.abs(i - center) < revealedCount;
          }
          if (char === " ") return " ";
          return isRevealed ? char : getRandomChar();
        }).join("");

        setDisplayText(newText);

        if (revealedCount >= text.length) {
          clearInterval(interval);
          setDisplayText(text);
          setHasAnimated(true);
        }
      } else {
        const newText = text.split("").map((char) => {
          if (char === " ") return " ";
          if (iterationCount.current >= maxIterations) return char;
          return Math.random() < iterationCount.current / maxIterations ? char : getRandomChar();
        }).join("");

        setDisplayText(newText);

        if (iterationCount.current >= maxIterations) {
          clearInterval(interval);
          setDisplayText(text);
          setHasAnimated(true);
        }
      }
    }, speed);

    return () => clearInterval(interval);
  }, [shouldAnimate, text, speed, maxIterations, sequential, revealDirection, getRandomChar]);

  return (
    <motion.span
      ref={ref}
      className={parentClassName}
      onMouseEnter={() => {
        if (animateOn === "hover" || animateOn === "both") {
          setIsHovering(true);
          setHasAnimated(false);
          iterationCount.current = 0;
        }
      }}
      onMouseLeave={() => {
        setIsHovering(false);
      }}
    >
      {displayText.split("").map((char, i) => {
        const isRevealed = char === text[i];
        return (
          <span key={i} className={isRevealed ? className : encryptedClassName}>
            {char}
          </span>
        );
      })}
    </motion.span>
  );
};

export default DecryptedText;
