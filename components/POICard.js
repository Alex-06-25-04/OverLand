import { View, Text, Image, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function POICard({ item, index, preferiti, citta, poiSelected, horizontalList, styles, onTogglePreferito, onSelect }) {
    const chiaveUnica = `${citta}-${index}`;

    return (
        <TouchableOpacity onPress={onSelect} activeOpacity={0.9}>
            <View style={[
                horizontalList ? styles.poiCardHorizontal : styles.poiCard,
                index === poiSelected && styles.poiCardSelected
            ]}>
                <View style={styles.poiHeader}>
                    <Text style={styles.poiNumber}>{index + 1}</Text>
                    <View style={styles.poiTitleContainer}>
                        <Text style={styles.poiTitle}>{item.nome}</Text>
                    </View>
                    <View style={styles.preferitoContainer}>
                        <TouchableOpacity onPress={() => onTogglePreferito(index)}>
                            <Text style={styles.preferito}>{preferiti.includes(chiaveUnica) ? '🌟' : '☆'}</Text>
                        </TouchableOpacity>
                    </View>
                </View>
                {horizontalList ? (
                    <>
                        <View style={styles.imageContainer}>
                            <Image source={{ uri: item.img }} style={styles.cardImg} />
                        </View>
                        <Text style={styles.poiDescriptionHorizontal}>{item.descrizione}</Text>

                    </>
                ) : (
                    <>
                        <Text style={styles.poiDescription}>{item.descrizione}</Text>
                        <View style={styles.poiLocation}>
                            <Text style={styles.locationIcon}>📍</Text>
                            <Text style={styles.locationText}>
                                Lat: {item.lat}, Lng: {item.lng}
                            </Text>
                        </View>
                    </>
                )}
            </View>
        </TouchableOpacity>
    )
}