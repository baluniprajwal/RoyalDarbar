import React from 'react';
import { useScroll } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';

/**
 * Returns the nearest active section index based on ScrollControls offset.
 * Updates state only when the rounded section changes to avoid per-frame DOM writes.
 */
export const useActiveSection = (sections: number) => {
  const scroll = useScroll();
  const [active, setActive] = React.useState(0);
  const last = React.useRef(-1);

  useFrame(() => {
    const next = Math.min(sections - 1, Math.max(0, Math.round(scroll.offset * (sections - 1))));
    if (next !== last.current) {
      last.current = next;
      React.startTransition(() => setActive(next));
    }
  });

  return active;
};
