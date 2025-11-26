# 🌍 Overland - Travel Explorer App

Un'applicazione mobile React Native per esplorare destinazioni turistiche e punti di interesse in tutto il mondo.

## 📱 Caratteristiche

- **Autenticazione Utente**: Sistema di login e registrazione con persistenza locale
- **Esplorazione Città**: Naviga tra diverse destinazioni turistiche
- **Punti di Interesse**: Visualizza dettagli su attrazioni turistiche, musei, monumenti e luoghi storici
- **Mappe Integrate**: Visualizzazione geografica dei POI tramite React Native Maps
- **Interfaccia Intuitiva**: Design moderno e user-friendly con navigazione fluida
- **Gestione Stato**: Persistenza della sessione utente con AsyncStorage

## 🛠️ Tecnologie Utilizzate

- **React Native** (v0.81.5) - Framework per app mobile cross-platform
- **Expo** (v54.0.25) - Piattaforma per sviluppo rapido
- **React Navigation** (v7.x) - Sistema di navigazione tra schermate
- **React Native Maps** (v1.20.1) - Integrazione mappe
- **AsyncStorage** (v2.2.0) - Storage locale per persistenza dati
- **React Native Picker** (v2.11.1) - Componente selector per città

## 📂 Struttura del Progetto

```
overland/
├── assets/              # Immagini, icone e dataset JSON
│   ├── dataSet.json    # Database dei POI e città
│   └── *.jpg, *.png    # Risorse grafiche
├── components/          # Componenti riutilizzabili
│   └── POICard.js      # Card per punti di interesse
├── navigation/          # Configurazione navigazione
│   └── AuthStack.js    # Stack di autenticazione
├── screens/            # Schermate dell'app
│   ├── LoginScreen.js
│   ├── RegisterScreen.js
│   ├── HomeScreen.js
│   ├── ResultScreen.js
│   ├── MappaScreen.js
│   └── ElencoScreen.js
├── styles/             # Fogli di stile
│   ├── homeStyles.js
│   ├── loginStyles.js
│   ├── registerStyles.js
│   └── resultStyles.js
├── App.js              # Entry point dell'app
└── package.json        # Dipendenze e configurazione
```

## 🚀 Installazione e Avvio

### Prerequisiti

- Node.js (v14 o superiore)
- npm o yarn
- Expo CLI (`npm install -g expo-cli`)
- Per iOS: Xcode e simulatore iOS
- Per Android: Android Studio e emulatore Android

### Installazione Dipendenze

```bash
# Clona il repository
git clone https://github.com/tuousername/overland.git

# Entra nella directory
cd overland

# Installa le dipendenze
npm install
```

### Avvio dell'App

```bash
# Avvia Expo
npm start

# Oppure specificamente per:
npm run android    # Android
npm run ios        # iOS
npm run web        # Web browser
```

## 📖 Come Funziona

1. **Login/Registrazione**: L'utente accede o crea un nuovo account
2. **Home Screen**: Selezione della città da esplorare tramite dropdown
3. **Result Screen**: Visualizzazione dei POI della città selezionata
4. **Dettagli POI**: Card informative con nome, descrizione e immagini
5. **Mappa**: Visualizzazione geografica dei punti di interesse

## 🗺️ Dataset

L'app include un ricco dataset con:
- Città europee e internazionali (Parigi, Roma, New York, Tokyo, ecc.)
- Punti di interesse categorizzati:
  - Monumenti storici
  - Musei
  - Parchi e giardini
  - Luoghi culturali
  - Attrazioni turistiche

Ogni POI contiene:
- Nome
- Descrizione dettagliata
- Coordinate geografiche (lat/lng)
- Immagine rappresentativa

## 🔐 Autenticazione

- Sistema di login con credenziali salvate localmente
- Registrazione nuovi utenti
- Persistenza della sessione con AsyncStorage
- Logout con reset della navigazione

## 🎨 Design

- UI moderna e pulita
- Navigazione intuitiva con stack navigator
- Feedback visivi (stati loading, disabilitati)
- Design responsive per diverse dimensioni schermo
- Icone e emoji per migliorare l'esperienza utente

## 📱 Schermate Principali

### LoginScreen
- Input username e password
- Validazione credenziali
- Link a registrazione

### RegisterScreen
- Creazione nuovo account
- Validazione dati utente
- Salvataggio sicuro

### HomeScreen
- Saluto personalizzato per l'utente
- Picker per selezione città
- Statistiche (numero città e POI disponibili)
- Pulsante logout

### ResultScreen
- Lista POI della città selezionata
- Card dettagliate per ogni attrazione
- Navigazione verso mappa

### MappaScreen
- Visualizzazione geografica POI
- Marker interattivi
- Zoom e navigazione mappa

## 🤝 Contribuire

Le contribuzioni sono benvenute! Per contribuire:

1. Fai fork del progetto
2. Crea un branch per la tua feature (`git checkout -b feature/AmazingFeature`)
3. Committa le modifiche (`git commit -m 'Add some AmazingFeature'`)
4. Push al branch (`git push origin feature/AmazingFeature`)
5. Apri una Pull Request

## 🐛 Troubleshooting

### Problemi comuni:

**Errore durante l'installazione:**
```bash
# Pulisci cache e reinstalla
rm -rf node_modules package-lock.json
npm install
```

**L'app non si avvia:**
```bash
# Resetta cache Expo
expo start -c
```

**Problemi con AsyncStorage:**
- Verifica che il modulo sia installato correttamente
- Su iOS potrebbero essere necessari permessi aggiuntivi


## 👨‍💻 Autore

Sviluppato con ❤️ da Ale

## 🙏 Ringraziamenti

- [Expo](https://expo.dev/) per l'eccellente piattaforma di sviluppo
- [React Navigation](https://reactnavigation.org/) per il sistema di navigazione
- Community React Native per il supporto e le risorse

## 📞 Contatti

Per domande, suggerimenti o segnalazione bug, contattatemi per [e-mail](https://github.com/Alex-06-25-04) su GitHub.

---

**Nota**: Questa è un'applicazione educational/dimostrativa. I dati e le immagini dei POI sono utilizzati a scopo illustrativo.

## 🚧 Roadmap

Funzionalità future pianificate:

- [ ] Integrazione API esterne per dati POI real-time
- [ ] Sistema di recensioni e rating
- [ ] Salvataggio favoriti
- [ ] Condivisione social
- [ ] Modalità offline completa
- [ ] Multi-lingua
- [ ] Filtri avanzati (categoria, distanza, prezzo)
- [ ] Itinerari suggeriti
- [ ] Integrazione meteo
- [ ] Sistema di notifiche

⭐ Se questo progetto ti è stato utile, lascia una stella su GitHub!