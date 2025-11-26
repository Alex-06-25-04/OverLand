import { StyleSheet } from 'react-native';

export default StyleSheet.create({
    background: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    container: {
        width: '85%',
        padding: 25,
        backgroundColor: 'rgba(255, 255, 255, 0.7)',
        borderRadius: 20,
        alignItems: 'center'
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        marginBottom: 30,
        color: '#063ac9ff'
    },
    subtitle: {
        fontWeight: '900',
        fontSize: 18,
        color: '#557cb2ff',
        marginBottom: 7
    },
    input: {
        width: '100%',
        padding: 15,
        marginVertical: 10,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 15,
        backgroundColor: '#fff',
        fontSize: 16,
        elevation: 2
    },
    button: {
        backgroundColor: '#1e3a8a',
        paddingVertical: 12,
        paddingHorizontal: 40,
        borderRadius: 15,
        marginTop: 10
    },
    secondaryButton: {
        backgroundColor: '#f97316',
        paddingVertical: 12,
        paddingHorizontal: 40,
        borderRadius: 15,
        marginTop: 10,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold'
    },
    separator: {
        marginTop: 15,
        fontWeight: '600',
        fontSize: 15,
        color: '#444'
    },
    outputBox: {
        marginTop: 20,
        padding: 15,
        borderRadius: 12,
        backgroundColor: '#e5e7eb',
        width: '100%',
        alignItems: 'center'
    },
    outputText: {
        fontSize: 16,
        fontWeight: '600',
        textAlign: 'center'
    }
})