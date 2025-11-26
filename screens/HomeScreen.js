import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { View, Text, TouchableOpacity } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import dataSet from '../assets/dataSet.json';
import styles from '../styles/homeStyles';

export default function Home({ navigation }) {
    const [username, setUsername] = useState('');
    const [loading, setLoading] = useState(true);

    const [cittaSelezionata, setCittaSelezionata] = useState('');

    // Estrai città uniche
    // con lo spread operator ricostruiamo l'array pulito, senza di esso sovrascriveremmo tutto l'oggetto
    // creiamo un nuovo array in cui salviamo le cottà tirarte fuori dal dataSet
    const cittaUniche = [...new Set(dataSet.map(p => p.citta))]; // Set è una classe, che ci permette di passargli un'array, in questo caso dataSet

    const nomeSpeciale = username?.username || ''; // optional chaining (?.) per evitare errori se username è null o undefined

    const vaiAiRisultati = () => {
        if (!cittaSelezionata) return;

        navigation.navigate('Result', { citta: cittaSelezionata, cittaUniche: cittaUniche }); // il Name dello Stack.Screen + la prop città
        //☝🏻 Lo convertiamo in push()
    }

    useEffect(() => {
        const caricaUtente = async () => {
            try {
                const loggato = await AsyncStorage.getItem('utenteAttivo')

                if (loggato) setUsername(JSON.parse(loggato));
            } catch (e) {
                console.error('Errore:', e);
            } finally {
                setLoading(false)
            }
        };
        caricaUtente();
    }, [])

    const logout = async () => {
        await AsyncStorage.removeItem('utenteAttivo');

        navigation.reset({
            index: 0, // È un numero che indica quale schermata è attiva (in primo piano) nella pila, parte da 0 ovvero la prima (Login)

            routes: [{ name: 'Login' }] // È un array di oggetti che rappresentano le schermate da mettere nella pila di navigazione.
            // ogni elemento deve avere almeno la proprietà name (nome della schermata)
        });
    };

    if (loading) return (
        <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>Caricamento...</Text>
        </View>
    )

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                {/* Header Section */}
                <View style={styles.header}>

                    {nomeSpeciale === 'Andrea' ? (<Text style={styles.title}>
                        Benvenuto/a{username ? `, ${username.username}!` : '!'}
                    </Text>) : nomeSpeciale.endsWith('a') ? (<Text style={styles.title}>
                        Benvenuta{username ? `, ${username.username}!` : '!'}
                    </Text>) : (<Text style={styles.title}>
                        Benvenuto{username ? `, ${username.username}!` : '!'}
                    </Text>)}


                    <Text style={styles.subtitle}>Esplora le destinazioni più belle</Text>
                </View>

                {/* Selection Section */}
                <View style={styles.selectionSection}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionIcon}>📍</Text>
                        <Text style={styles.sectionTitle}>Seleziona una città</Text>
                    </View>

                    <View style={styles.pickerContainer}>
                        <Picker
                            style={styles.picker}
                            selectedValue={cittaSelezionata}
                            onValueChange={(val) => setCittaSelezionata(val)}
                            dropdownIconColor="#6b7280"
                        >
                            <Picker.Item label="Scegli destinazione..." value="" />
                            {cittaUniche.map((c, i) => (
                                <Picker.Item label={c} value={c} key={i} />
                            ))}
                        </Picker>
                    </View>

                    <TouchableOpacity
                        style={[
                            styles.primaryButton,
                            !cittaSelezionata && styles.primaryButtonDisabled
                        ]}
                        onPress={vaiAiRisultati}
                        disabled={!cittaSelezionata}
                    >
                        <Text style={[
                            styles.primaryButtonText,
                            !cittaSelezionata && styles.primaryButtonTextDisabled
                        ]}>
                            🗺️ Esplora Destinazione
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* Stats Section */}
                <View style={styles.statsSection}>
                    <View style={styles.statCard}>
                        <Text style={styles.statNumber}>{cittaUniche.length}</Text>
                        <Text style={styles.statLabel}>Città disponibili</Text>
                    </View>
                    <View style={styles.statCard}>
                        <Text style={styles.statNumber}>{dataSet.reduce((acc, city) => acc + city.POI.length, 0)}</Text>
                        <Text style={styles.statLabel}>Punti di interesse</Text>
                    </View>
                </View>

                {/* Logout Section */}
                <View style={styles.footer}>
                    <TouchableOpacity style={styles.logoutButton} onPress={logout}>
                        <Text style={styles.logoutButtonText}>🚪 Esci</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}