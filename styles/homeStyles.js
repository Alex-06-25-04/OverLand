import { StyleSheet } from 'react-native';

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#cbd8e5ff',
        padding: 20
    },
    content: {
        flex: 1,
        backgroundColor: '#ffffff',
        borderRadius: 24,
        padding: 32,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.1,
        shadowRadius: 24,
        elevation: 8,
        marginTop: 20,
    },
    header: {
        alignItems: 'center',
        marginBottom: 40
    },
    title: {
        fontSize: 22,
        color: '#2e579aff',
        fontWeight: '800',
        textAlign: 'center',
        marginBottom: 25,
        marginTop: 10
    },
    subtitle: {
        fontSize: 16,
        color: '#64748b',
        fontWeight: '500',
        textAlign: 'center',
        marginBottom: 25
    },
    selectionSection: {
        marginBottom: 50
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 40
    },
    sectionIcon: {
        fontSize: 20
    },
    sectionTitle: {
        fontSize: 17,
        fontWeight: '700'
    },
    pickerContainer: {
        backgroundColor: '#d8e5ffff',
        borderRadius: 16,
        borderWidth: 1,
        marginBottom: 24
    },
    picker: {
        height: 55,
        color: '#474c54ff'
    },
    primaryButton: {
        backgroundColor: '#2563eb',
        borderRadius: 16,
        paddingVertical: 16,
        alignItems: 'center',
        shadowColor: '#2563eb',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
        marginTop: 15
    },
    primaryButtonDisabled: {
        backgroundColor: '#d1d5db',
        shadowOpacity: 0,
        elevation: 0
    },
    primaryButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600'
    },
    primaryButtonTextDisabled: {
        color: '#9ca3af',
    },
    statsSection: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 34
    },
    statCard: {
        flex: 1,
        backgroundColor: '#f3f4f6',
        padding: 20,
        borderRadius: 16,
        alignItems: 'center',
        marginHorizontal: 8
    },
    statNumber: {
        fontSize: 18,
        fontWeight: '800',
        color: '#2563eb',
        marginBottom: 4
    },
    statLabel: {
        fontSize: 13,
        color: '#6b7280',
        fontWeight: '500',
        textAlign: 'center'
    },
    footer: {
        alignItems: 'center'
    },
    logoutButton: {
        backgroundColor: '#ef4444',
        borderRadius: 16,
        paddingVertical: 14,
        paddingHorizontal: 32,
        shadowColor: '#ef4444',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 3,
    },
    logoutButtonText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600'
    },
    loadingContainer: {
        flex: 1,
        backgroundColor: '#f8fafc',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20
    },
    loadingContent: {
        backgroundColor: '#fff',
        padding: 40,
        borderRadius: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.1,
        shadowRadius: 24,
        elevation: 8
    },
    loadingText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#374151'
    }
});