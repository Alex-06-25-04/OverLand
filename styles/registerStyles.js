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
    },
    logoText: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#0071eaff'
    },
    subtitle: {
        fontWeight: '900',
        fontSize: 18,
        color: '#5f7797ff',
        marginBottom: 7,
        marginTop: 10
    },
    backButton: {
        alignSelf: 'flex-start',
        backgroundColor: 'rgba(255, 255, 255, 0.79)',
        borderRadius: 12,
        paddingVertical: 5,
        paddingHorizontal: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
        marginBottom: 6
    },
    backButtonText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#374151'
    },
    conditionPassword: {
        marginTop: 12,
        paddingVertical: 12,
        paddingHorizontal: 8,
        width: '100%',
        borderLeftWidth: 3,
        borderLeftColor: '#3b82f6',
        backgroundColor: 'transparent',
    },
    toast: {
        position: 'absolute',
        top: 0,
        left: 20,
        right: 20,
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
        zIndex: 1000,
    },
    toastSuccess: {
        borderLeftWidth: 4,
        borderLeftColor: '#10b981',
        backgroundColor: '#f0fdf4',
    },
    toastError: {
        borderLeftWidth: 4,
        borderLeftColor: '#ef4444',
        backgroundColor: '#fef2f2',
    },
    toastWarning: {
        borderLeftWidth: 4,
        borderLeftColor: '#f59e0b',
        backgroundColor: '#fffbeb',
    },
    toastIcon: {
        fontSize: 20,
        marginRight: 12,
    },
    toastText: {
        flex: 1,
        fontSize: 14,
        fontWeight: '600',
        color: '#374151',
    },
})