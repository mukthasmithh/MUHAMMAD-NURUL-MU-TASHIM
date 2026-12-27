import type { CSSProperties, ReactNode } from 'react';
import TextEngine from 'spring-text-engine';

export type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'span';

interface SkewInHeadingProps {
  tag: HeadingTag;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

/**
 * Shared "Skew In" spring heading powered exclusively by spring-text-engine.
 * Letters slant in (skewX: 16 -> 0, y: 14 -> 0, opacity: 0 -> 1) on a per-letter
 * spring stagger when entering the viewport once.
 */
export function SkewInHeading({
  tag,
  children,
  className,
  style,
}: SkewInHeadingProps) {
  return (
    <TextEngine
      tag={tag}
      mode="once"
      letterOut={{ opacity: 0, skewX: 16, y: 14 }}
      letterIn={{ opacity: 1, skewX: 0, y: 0 }}
      letterConfig={{ tension: 240, friction: 20 }}
      letterStagger={30}
      className={className}
      style={style}
    >
      {children}
    </TextEngine>
  );
}
