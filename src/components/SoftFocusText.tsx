import { memo, type CSSProperties, type ReactNode } from 'react';
import TextEngine from 'spring-text-engine';

export type BodyTextTag = 'p' | 'span' | 'div' | 'figcaption' | 'blockquote' | 'li';

interface SoftFocusTextProps {
  tag?: BodyTextTag;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

const SOFT_WORD_OUT = { opacity: 0, filter: 'blur(10px)' };
const SOFT_WORD_IN = { opacity: 1, filter: 'blur(0px)' };
const SOFT_WORD_CONFIG = { tension: 180, friction: 24 };

/**
 * Shared "Soft Focus" spring text component powered exclusively by spring-text-engine.
 * Words drift in from a heavy blur (opacity: 0 -> 1, filter: blur(10px) -> blur(0px))
 * on a per-word spring stagger when entering the viewport once.
 */
export const SoftFocusText = memo(function SoftFocusText({
  tag = 'p',
  children,
  className,
  style,
}: SoftFocusTextProps) {
  return (
    <TextEngine
      tag={tag}
      mode="once"
      wordOut={SOFT_WORD_OUT}
      wordIn={SOFT_WORD_IN}
      wordConfig={SOFT_WORD_CONFIG}
      wordStagger={60}
      className={className}
      style={style}
    >
      {children}
    </TextEngine>
  );
});
