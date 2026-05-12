import React, { createContext, useContext, useState } from "react";

// Creates a navigation context
export const NavigationContext = createContext<{
  currentScreen: string;
  navigate: (screen: string) => void;
}>({
  currentScreen: "Login",
  navigate: () => {},
});

type Props = {
  children: React.ReactNode;
};

// Navigation context provider
export const NavigationProvider = ({ children }: Props) => {
  const [currentScreen, setCurrentScreen] = useState("Login");

  const navigate = (screen: string) => {
    setCurrentScreen(screen);
  };

  return (
    <NavigationContext.Provider value={{ currentScreen, navigate }}>
      {children}
    </NavigationContext.Provider>
  );
};

// Custom hook to use the navigation context
export const useNavigation = () => {
  return useContext(NavigationContext);
};