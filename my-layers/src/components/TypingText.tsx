import { useEffect, useRef, useState } from "react";

interface TypingTextProps {
  text: string;
  speed?: number;
  start?: boolean;
  onDone?: () => void;
  className?: string;
}

export const TypingText = ({
  text,
  speed = 50,
  start = true,
  onDone,
  className = "",
}: TypingTextProps) => {
  const [displayedText, setDisplayedText] = useState("");
  const indexRef = useRef(0);
  const animationRef = useRef<number>();

  useEffect(() => {
    if (!start) return;

    const type = (timestamp: number) => {
      if (indexRef.current < text.length) {
        setDisplayedText(text.slice(0, indexRef.current + 1));
        indexRef.current++;
        setTimeout(() => {
          animationRef.current = requestAnimationFrame(type);
        }, speed);
      } else {
        onDone?.();
      }
    };

    animationRef.current = requestAnimationFrame(type);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [text, speed, start, onDone]);

  return (
    <span className={className}>
      {displayedText}
      <span className="typing-caret">|</span>
    </span>
  );
};
