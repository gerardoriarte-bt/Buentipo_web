'use client';

import { useEffect, useState } from 'react';

type UseBreakpointState = 'loading' | 'loaded';

export const useBreakpoints = (breakPoint: number) => {
  const [showComponent, setShowComponent] = useState(false);
  const [state, setState] = useState<UseBreakpointState>('loading');

  useEffect(() => {
    const handleResize = () => {
      setShowComponent(window.innerWidth >= breakPoint);
      setState('loaded');
    };

    handleResize(); // To set the initial state on page load

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [breakPoint]);

  return { showComponent, state };
};
