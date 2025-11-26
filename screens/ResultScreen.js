import { View, Text, SafeAreaView, Image, FlatList, TouchableOpacity } from 'react-native';
import dataSet from '../assets/dataSet.json';
import MapView, { Marker, Callout } from 'react-native-maps';
import { useState, useEffect } from 'react';
import styles from '../styles/resultStyles';
import POICard from '../components/POICard';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ResultScreen({ route, navigation }) {
    const { citta } = route.params;

    const [luoghi, setLuoghi] = useState([]);
    const [centroMappa, setCentroMappa] = useState(null);
    const [modalitaMappa, setModalitaMappa] = useState(true);
    const [tipoMappa, setTipoMappa] = useState("standard");
    const [poiSelected, setPoiSelected] = useState(null);

    const [horizontalList, setHorizontalList] = useState(false);
    const [preferiti, setPreferiti] = useState([]);

    // trova l'oggetto città corrispondente
    const selezionata = dataSet.find(item => item.citta === citta);

    const caricaPreferiti = async () => {
        try {
            const preferitiSalvati = await AsyncStorage.getItem('preferiti');

            if (preferitiSalvati !== null) setPreferiti(JSON.parse(preferitiSalvati));

        } catch (e) {
            console.error('Errore nel caricare i preferiti:', e);
        }
    };

    const togglePreferito = async (index) => {
        const chiaveUnica = `${citta}-${index}`;

        const nuoviPreferiti = preferiti.includes(chiaveUnica)
            ? preferiti.filter(i => i !== chiaveUnica)
            : [...preferiti, chiaveUnica];

        setPreferiti(nuoviPreferiti);

        try {
            await AsyncStorage.setItem('preferiti', JSON.stringify(nuoviPreferiti));

        } catch (e) {
            console.error('Errore nel caricare i preferiti:', e);
        }
    };

    useEffect(() => {
        if (selezionata) {
            setLuoghi(selezionata.POI);
            setCentroMappa({
                latitude: selezionata.POI[0].lat,
                longitude: selezionata.POI[0].lng,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01
            });
        }

        caricaPreferiti();
    }, [citta]);

    const evidenziaPoi = (i) => {
        setPoiSelected(i)
        console.log(i)
        setTimeout(() => { setModalitaMappa(true); }, 300);

    }

    // gestiamo il caso in cui non trovi l'oggetto corrispondente alla città selezionata
    if (!selezionata) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.content}>
                    <View style={styles.header}>
                        <TouchableOpacity style={styles.backButtonResult} onPress={() => navigation.goBack()}>
                            <Text style={styles.backButtonText}>← Indietro</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.errorContainer}>
                        <Text style={styles.errorIcon}>❌</Text>
                        <Text style={styles.errorTitle}>Nessun dato trovato!</Text>
                        <Text style={styles.errorSubtitle}>Non sono state trovate informazioni per questa città!</Text>
                    </View>
                </View>
            </SafeAreaView>
        );
    }

    const renderPOI = ({ item, index }) => (
        <POICard
            item={item}
            index={index}
            poiSelected={poiSelected}
            horizontalList={horizontalList}
            preferiti={preferiti}
            citta={citta}
            onTogglePreferito={togglePreferito}
            onSelect={() => evidenziaPoi(index)}
            styles={styles} />
    );

    return (
        <SafeAreaView style={styles.container}>

            <View style={styles.content}>

                <View style={styles.header}>
                    <TouchableOpacity style={styles.backButtonResult} onPress={() => navigation.goBack()}>
                        <Text style={styles.backButtonText}>← Indietro</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.citySection}>
                    <Text style={styles.cityLabel}>Punti di interesse per</Text>
                    <Text style={styles.cityName}>
                        {selezionata.citta}, {selezionata.paese}
                    </Text>

                    <View style={styles.statsBar}>
                        <View style={styles.statItem}>
                            <Text style={styles.statNumber}>{selezionata.POI.length}</Text>
                            <Text style={styles.statLabel}>Luoghi</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statItem}>
                            <Text style={styles.statNumber}>
                                {preferiti.filter(p => p.startsWith(`${citta}-`)).length} 🌟
                            </Text>
                            <Text style={styles.statLabel}>Preferiti</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.listSection}>
                    <Text style={styles.listTitle}>🗺️ Esplora questi luoghi</Text>

                    <View style={styles.toggleContainer}>
                        <TouchableOpacity
                            style={[
                                styles.switchButton,
                                !modalitaMappa && styles.switchButtonActive
                            ]}
                            onPress={() => setModalitaMappa(false)}
                        >
                            <Text style={[
                                styles.switchText,
                                !modalitaMappa && styles.switchTextActive
                            ]}>
                                📋 Lista
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[
                                styles.switchButton,
                                modalitaMappa && styles.switchButtonActive
                            ]}
                            onPress={() => setModalitaMappa(true)}
                        >
                            <Text style={[
                                styles.switchText,
                                modalitaMappa && styles.switchTextActive
                            ]}>
                                🗺️ Mappa
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {!modalitaMappa && !horizontalList && (
                        <TouchableOpacity
                            style={[
                                styles.buttonSwitch,
                                { alignSelf: 'flex-start' }
                            ]}
                            onPress={(() => setHorizontalList(!horizontalList))}
                        >

                            <Image style={styles.iconMenu} source={{ uri: 'https://img.icons8.com/ios-filled/100/image.png' }}
                                resizeMode="contain" />
                        </TouchableOpacity>
                    )}

                    {horizontalList && !modalitaMappa && (
                        <TouchableOpacity
                            style={[
                                styles.buttonSwitch,
                                { alignSelf: 'flex-start' }
                            ]}
                            onPress={(() => setHorizontalList(!horizontalList))}
                        >

                            <Image style={styles.iconMenu} source={{ uri: 'https://img.icons8.com/ios-filled/100/000000/menu--v1.png' }}
                                resizeMode="contain" />
                        </TouchableOpacity>
                    )}

                    {modalitaMappa && (
                        <TouchableOpacity
                            style={styles.mapTypeButton}
                            onPress={() => setTipoMappa(tipoMappa === 'standard' ? 'satellite' : 'standard')}
                        >
                            <Text style={styles.mapTypeText}>
                                🌗 {tipoMappa === 'standard' ? 'Satellite' : 'Standard'}
                            </Text>
                        </TouchableOpacity>
                    )}

                    {modalitaMappa && centroMappa && (
                        <MapView style={styles.mappa} initialRegion={centroMappa} mapType={tipoMappa}>
                            {luoghi.map((p, i) => (
                                <Marker
                                    key={i}
                                    coordinate={{ latitude: p.lat, longitude: p.lng }}
                                    pinColor={poiSelected === i ? 'yellow' : 'red'}
                                    onPress={() => evidenziaPoi(i)}
                                >
                                    <Callout tooltip onPress={() => evidenziaPoi(i)}>
                                        <TouchableOpacity style={{ padding: 5 }}>
                                            <Text style={{ fontWeight: 'bold' }}>{p.nome}</Text>
                                            <Text>{p.descrizione}</Text>
                                        </TouchableOpacity>
                                    </Callout>
                                </Marker>
                            ))}
                        </MapView>
                    )}

                    {!modalitaMappa && (
                        <FlatList
                            horizontal={horizontalList}
                            style={styles.poiList}
                            data={luoghi}
                            keyExtractor={(_, index) => index.toString()}
                            renderItem={renderPOI}
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={[styles.listContent, { paddingRight: horizontalList ? 20 : 0 }]}
                        />
                    )}
                </View>
            </View>
        </SafeAreaView>
    );
}