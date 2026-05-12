import { config } from "@gluestack-ui/config";
import { GluestackUIProvider } from "@gluestack-ui/themed";
import { NavigationProvider, useNavigation } from "./components/NavigationContext";
import Login from "./components/Login";
import Start from "./components/Start";
import { ThemeProvider } from "./components/ThemeContext";


export default function App() {
  return (
    <ThemeProvider>
      <GluestackUIProvider config={config}>
      <NavigationProvider>
        <Home />
      </NavigationProvider>
    </GluestackUIProvider>
    </ThemeProvider>
    
  );
}

const Home = () => {
  const { currentScreen } = useNavigation();

  //Renders the correct component based on the current screen
  if (currentScreen === "Login") {
    return <Login />;
  } else if (currentScreen === "Start") {
    return <Start />;
  }

  return null; // Handles other cases as needed
};
