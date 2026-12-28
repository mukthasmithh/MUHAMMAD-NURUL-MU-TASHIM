import { memo, type CSSProperties, type ReactNode } from 'react';
import TextEngine from 'spring-text-engine';

export type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'span';

interface SkewInHeadingProps {
  tag: HeadingTag;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

const SKEW_LETTER_OUT = { opacity: 0, skewX: 16, y: 14 };
const SKEW_LETTER_IN = { opacity: 1, skewX: 0, y: 0 };
const SKEW_LETTER_CONFIG = { tension: 240, friction: 20 };

/**
 * Shared "Skew In" spring heading powered exclusively by spring-text-engine.
 * Letters slant in (skewX: 16 -> 0, y: 14 -> 0, opacity: 0 -> 1) on a per-letter
 * spring stagger when entering the viewport once.
 */
export const SkewInHeading = memo(function SkewInHeading({
  tag,
  children,
  className,
  style,
}: SkewInHeadingProps) {
  return (
    <TextEngine
      tag={tag}
      mode="once"
      letterOut={SKEW_LETTER_OUT}
      letterIn={SKEW_LETTER_IN}
      letterConfig={SKEW_LETTER_CONFIG}
      letterStagger={30}
      className={className}
      style={style}
    >
      {children}
    </TextEngine>
  );
});
