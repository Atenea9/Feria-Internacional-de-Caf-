import React, { createContext, useContext, useState } from 'react';

export type Screen = 'home' | 'pasaporte' | 'vendedor' | 'ranking';

interface NavContextValue {
  screen: Screen;
  navigate: (s: Screen) => void;
}

const NavContext = createContext<NavContextValue>({
  screen: 'home',
  navigate: () => {},
});

export function NavProvider({ children }: { children: React.ReactNode }) {
  const [screen, setScreen] = useState<Screen>('home');
  return (
    <NavContext.Provider value={{ screen, navigate: setScreen }}>
      {children}
    </NavContext.Provider>
  );
}

export const useNav = () => useContext(NavContext);
