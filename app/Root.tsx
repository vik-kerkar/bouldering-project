import { useEffect, useState } from "react";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import App from "./App";

SplashScreen.preventAutoHideAsync();

export default function Root() {
  const [queryClient] = useState(() => new QueryClient());
  const [fontsLoaded, error] = useFonts({
    "PramukhRounded-Bold": require("../assets/fonts/PramukhRounded-Bold.otf"),
    "PramukhRounded-SemiBold": require("../assets/fonts/PramukhRounded-Semibold.otf"),
    "Poppins-Light": require("../assets/fonts/Poppins-Light.otf"),
    "Poppins-Regular": require("../assets/fonts/Poppins-Regular.otf"),
    "Poppins-Medium": require("../assets/fonts/Poppins-Medium.otf"),
    "Poppins-SemiBold": require("../assets/fonts/Poppins-SemiBold.otf"),
    "Poppins-Bold": require("../assets/fonts/Poppins-Bold.otf"),
    "Manrope-Regular": require("../assets/fonts/Manrope-Regular.ttf"),
  });

  useEffect(() => {
    if (fontsLoaded || error) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, error]);

  if (!fontsLoaded && !error) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <NavigationContainer>
          <App />
        </NavigationContainer>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
