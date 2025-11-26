// importiamo il tipo di navigazione a implemento di schermate, stile app mobile
import { createNativeStackNavigator } from '@react-navigation/native-stack';
// importiamo le altre tre schermate che saranno gestite dallo stack
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import HomeScreen from '../screens/HomeScreen';
import ResultScreen from '../screens/ResultScreen';

// creazione del navigatore
const Stack = createNativeStackNavigator(); // nuova istanza del navigatore che useremo per dichiarare tutti gli screen

// Stack.Screen - Aggiunge una schermata accessibile per nome - un name che sarà la chiave usata con navigate e un component, cioè un React component da mostrare 

// initialRouteName - Indica la schermata iniziale (opzionale) - All'avvio parte da Login
export default function AuthStack() {
    return (
        // Definisce l'intero blocco di schermate
        <Stack.Navigator initialRouteName='Login' screenOptions={{ headerShown: false }}>
            <Stack.Screen name='Login' component={LoginScreen} />
            <Stack.Screen name='Register' component={RegisterScreen} />
            <Stack.Screen name='Home' component={HomeScreen} />
            <Stack.Screen name='Result' component={ResultScreen} />
        </Stack.Navigator>
    )
}