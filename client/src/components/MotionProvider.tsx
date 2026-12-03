'use client';

import { MotionConfig } from 'framer-motion';
import type { ReactNode } from 'react';

/** Applies the user's reduced-motion preference to every Framer animation. */
export default function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </MotionConfig>
  );
}
