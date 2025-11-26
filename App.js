import { NavigationContainer } from "@react-navigation/native";
import AuthStack from './navigation/AuthStack';
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import ResultScreen from "./screens/ResultScreen";
import LoginScreen from "./screens/LoginScreen";
import RegisterScreen from './screens/RegisterScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [utenteLoggato, setUtenteLoggato] = useState(null);
  const [caricamento, setCaricamento] = useState(true);

  useEffect(() => {
    const controllaLogin = async () => {
      const salvato = await AsyncStorage.getItem('utenteAttivo');

      if (salvato) setUtenteLoggato(JSON.parse(salvato));
      setCaricamento(false);
    };

    controllaLogin();
  }, [])

  if (caricamento) return null; // oppure splash screen

  return (
    // Contenitore globale che tiene traccia di dove ci troviamo, quale schermata è attiva e come passare da una shcermata ad un'altra
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {utenteLoggato ? (
          <>
            <Stack.Screen name='Home' component={HomeScreen} />
            <Stack.Screen name='Result' component={ResultScreen} />
            <Stack.Screen name='Login' component={LoginScreen} />
            <Stack.Screen name='Register' component={RegisterScreen} />
          </>
        ) :
          (
            <Stack.Screen name='Auth' component={AuthStack} />
          )}
      </Stack.Navigator>
    </NavigationContainer>
  )
}