import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { View, Text, TextInput, ImageBackground, TouchableOpacity, Alert, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../styles/registerStyles';

export default function RegisterScreen({ navigation }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [output, setOutput] = useState('');
    const [outputColor, setOutputColor] = useState('');

    const [toastVisible, setToastVisible] = useState(false);
    const [toastMessage, setToastMessage] = useState('');
    const [toastType, setToastType] = useState('success');
    const [slideAnim] = useState(new Animated.Value(-100))

    const showToast = (message, type = 'success') => {
        setToastMessage(message);
        setToastType(type);
        setToastVisible(true);
        // Animazione di entrata
        Animated.timing(slideAnim, {
            toValue: 50,
            duration: 300,
            useNativeDriver: true
        }).start();

        // Auto-hide dopo 3 secondi
        setTimeout(() => {
            Animated.timing(slideAnim, {
                toValue: -100,
                duration: 300,
                useNativeDriver: true
            }).start(() => setToastVisible(false));
        }, 3000);
    };


    const salvaUtente = async () => {
        try {
            if (!username.trim() || !password.trim()) {
                Alert.alert('⚠️ Devi inserire le credenziali')
                return;
            }

            const utenteString = await AsyncStorage.getItem('utenti');
            let utenti = utenteString ? JSON.parse(utenteString) : [];

            const esiste = utenti.find(u => u.username.trim().toLowerCase() === username.trim().toLowerCase());

            if (esiste) {
                showToast('Utente già registrato!')
                return;
            }

            const nuovoUtente = {
                username: username.trim(),
                password: password.trim()
            };

            utenti.push(nuovoUtente);
            // Sovrascrive completamente il valore associato alla chiave 'utenti' con una nuova stringa
            await AsyncStorage.setItem('utenti', JSON.stringify(utenti));

            showToast('Registrazione avvenuta con successo!', 'success');

            setUsername('');
            setPassword('');

            setTimeout(() => {
                navigation.navigate('Login');
            }, 3000);
        } catch (e) {
            console.error('Errore durante la registrazione:', e);
        }
    };

    // Funzione drastica per la pulizia e la cancellazione di tutti i dati dell'app (DA USARE SOLO IN CASI DI NECESSITà)
    // const pulisci = async () => {
    //     try {
    //         await AsyncStorage.clear();
    //         setOutput('🗑️ Tutti i dati sono stati cancellati!');
    //         setUsername('');
    //         setPassword('');
    //     } catch (e) {
    //         console.error(e);
    //         setOutput('❌ Errore nella cancellazione');
    //     }
    // };

    return (
        <ImageBackground
            source={require('../assets/new-york2.jpg')}
            style={styles.background}
            resizeMode='cover'
        >
            <View style={styles.container}>
                <TouchableOpacity style={styles.backButton} onPress={() => setTimeout(() => { navigation.goBack() }, 200)}>
                    <Text style={styles.backButtonText}>← Login</Text>
                </TouchableOpacity>

                <Ionicons name="compass" size={28} color="#5e5656ff" />
                <Text style={styles.logoText}>OverLand</Text>
                <Text style={styles.subtitle}>Registrati per iniziare!</Text>

                <TextInput
                    placeholder='Username'
                    value={username}
                    onChangeText={setUsername}
                    style={styles.input}
                />

                <TextInput
                    placeholder='Password'
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    style={styles.input}
                />
                {password.length > 0 && (
                    <View style={styles.conditionPassword}>
                        <Text style={{ color: password.length >= 8 ? 'green' : 'red', fontWeight: '700' }}>• Min. 8 caratteri</Text>
                        <Text style={{ color: /[A-Z]/.test(password) ? 'green' : 'red', fontWeight: '700' }}>• Min. 1 Maiuscola</Text>
                        <Text style={{ color: /[a-z]/.test(password) ? 'green' : 'red', fontWeight: '700' }}>• Min. 1 Minuscola</Text>
                        <Text style={{ color: /\d/.test(password) ? 'green' : 'red', fontWeight: '700' }}>• Min. 1 Numero</Text>
                        <Text style={{ color: /[\W_]/.test(password) ? 'green' : 'red', fontWeight: '700' }}>• Min. 1 Simbolo</Text>
                    </View>
                )}

                <TouchableOpacity style={styles.button} onPress={salvaUtente}>
                    <Text style={styles.buttonText}>Registrati</Text>
                </TouchableOpacity>

                {toastVisible && (
                    <Animated.View style={[
                        styles.toast,
                        styles[`toast${toastType.charAt(0).toUpperCase() + toastType.slice(1)}`],
                        { transform: [{ translateY: slideAnim }] }
                    ]}>
                        <Text style={styles.toastIcon}>
                            {toastType === 'success' ? '🎉' : toastType === 'error' ? '❌' : '⚠️'}
                        </Text>
                        <Text style={styles.toastText}>{toastMessage}</Text>
                    </Animated.View>
                )}

                {output !== '' && (
                    <View style={styles.outputBox}>
                        <Text style={[styles.outputText, { color: outputColor }]}>{output}</Text>
                    </View>
                )}
            </View>
        </ImageBackground>
    )
}