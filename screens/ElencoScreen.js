import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function Elenco({ navigation }) {

    const goBack = () => {
        navigation.navigate('Home');
    }

    const vaiAllaMappa = () => {
        navigation.navigate('Mappa');
    };

    return (
        <View style={styles.background}>
            <View style={styles.container}>
                <Text style={styles.title}>
                    Benvenuto nell'elenco!
                </Text>

                <TouchableOpacity style={styles.buttonMappa} onPress={vaiAllaMappa}>
                    <Text style={styles.buttonText}>Mappa</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.button} onPress={goBack}>
                    <Text style={styles.buttonText}>Torna alla Home</Text>
                </TouchableOpacity>

            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    background: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#91a5b9ff',
    },
    container: {
        width: '85%',
        padding: 25,
        backgroundColor: 'rgba(255, 255, 255, 0.85)',
        borderRadius: 20,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 8,
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        marginBottom: 40,
        color: '#063ac9ff',
        textAlign: 'center',
    },
    buttonMappa: {
        backgroundColor: 'orange',
        paddingVertical: 14,
        paddingHorizontal: 45,
        borderRadius: 15,
        marginBottom: 15,
        width: '100%',
        alignItems: 'center',
    },
    button: {
        backgroundColor: '#0cbc18ff',
        paddingVertical: 14,
        paddingHorizontal: 45,
        borderRadius: 15,
        marginBottom: 15,
        width: '100%',
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});