import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { View, Text, TextInput, ImageBackground, TouchableOpacity, Alert } from 'react-native';
import styles from '../styles/loginStyles';

export default function LoginScreen({ navigation }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [output, setOutput] = useState('');
    const [outputColor, setOutputColor] = useState('');

    const loginUtente = async () => {
        try {
            // Reset output iniziale per feedback immediato
            setOutput('');

            if (!username.trim() || !password.trim()) {
                Alert.alert('⚠️ Devi inserire le credenziali')
                setOutputColor('yellow');
                return;
            }

            // Leggere dal "disco" (cioè dalla memoria locale del dispositivo) il valore associato alla chiave personalizzata 'utenti'
            const utenteString = await AsyncStorage.getItem('utenti');
            const utenti = utenteString ? JSON.parse(utenteString) : [];

            const trovato = utenti.find(u => u.username.trim().toLowerCase() === username.trim().toLowerCase() && u.password.trim() === password.trim());

            const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

            const navigateAndClear = async () => {
                await delay(600);
                navigation.navigate('Home');
                await delay(800);
                setOutput('');
            };

            if (trovato) {
                setOutput('✅ Login riuscito!');

                await AsyncStorage.setItem('utenteAttivo', JSON.stringify(trovato));
                setOutputColor('green')

                await navigateAndClear();
            } else {
                setOutput('❌ Credenziali non valide!');
                setOutputColor('red');
            }
        } catch (e) {
            console.error('Errore durante il login:', e);
        }
    };

    return (
        <ImageBackground
            source={require('../assets/new-york.jpg')}
            style={styles.background}
            resizeMode='cover'
        >
            <View style={styles.container}>
                <Text style={styles.title}>OverLand</Text>
                <Text style={styles.subtitle}>Accedi al tuo account</Text>

                <TextInput
                    placeholder='Nome'
                    value={username}
                    onChangeText={setUsername}
                    style={styles.input}
                    placeholderTextColor='#aaa'
                />

                <TextInput
                    placeholder='Password'
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    style={styles.input}
                    placeholderTextColor='#aaa'
                />

                <TouchableOpacity style={styles.button} onPress={loginUtente}>
                    <Text style={styles.buttonText}>Accedi</Text>
                </TouchableOpacity>

                <Text style={styles.separator}>oppure</Text>

                <TouchableOpacity style={styles.secondaryButton} onPress={() => setTimeout(() => { navigation.navigate('Register') }, 200)}>
                    <Text style={styles.buttonText}>Registrati</Text>
                </TouchableOpacity>

                {output !== '' && (
                    <View style={styles.outputBox}>
                        <Text style={[styles.outputText, { color: outputColor }]}>{output}</Text>
                    </View>
                )}
            </View>
        </ImageBackground>
    )
}