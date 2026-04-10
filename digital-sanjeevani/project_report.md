# Digital Sanjeevani
## A Rural-First Healthcare Web Application for India

---

## Project Title

**Digital Sanjeevani — Bridging the Rural Healthcare Gap Through Technology**

---

## Abstract

Digital Sanjeevani is a Progressive Web Application (PWA) designed to make quality healthcare accessible to rural and semi-urban communities across India. The app addresses the critical gap between remote villages and modern medical services by offering voice-based symptom logging, multilingual support, intelligent symptom checking, real-time hospital queue management, an ASHA worker dashboard, and a one-tap emergency SOS system. Built with a low-bandwidth-first approach, the application works smoothly even on 2G/3G networks and can function offline using service worker caching. Digital Sanjeevani is not a replacement for professional medical care — it is a smart bridge that connects patients to the right resources faster, especially in emergencies.

---

## Introduction

India has over 600,000 villages, and nearly 65% of its population lives in rural areas. Despite significant progress in healthcare infrastructure, millions of people in remote regions still lack access to timely medical guidance, emergency services, and hospital facilities. Language barriers, low digital literacy, poor internet connectivity, and lack of awareness further widen this gap.

Digital Sanjeevani (meaning "Digital Life-Giver") is inspired by the mythological herb that could revive life. The project aims to digitally revive the healthcare experience for rural India by putting a smart, simple, and accessible health assistant in every person's pocket — through their smartphone.

The application is designed as a student prototype to demonstrate how technology can solve real-world social problems in healthcare, and is suitable for college presentations, hackathons, model fests, and final year projects.

---

## Problem Statement

Despite government initiatives like Ayushman Bharat and the National Health Mission, rural India continues to face:

- **Lack of awareness** about symptoms, diseases, and when to seek medical help.
- **Language barriers** — most health apps are English-only, excluding non-English speakers.
- **Poor internet connectivity** — 3G/4G is unreliable in many villages.
- **Long hospital queues** — patients travel hours only to wait for hours more.
- **Delayed emergency response** — no structured system to dispatch ambulances from accident spots.
- **Overburdened ASHA workers** — community health workers lack digital tools to manage patients.
- **Blood shortage awareness** — blood banks are not alerted in real time during emergencies.

These problems collectively result in preventable deaths, delayed treatment, and poor health outcomes for millions of Indians.

---

## Main Motive

The main motive of Digital Sanjeevani is to:

> **"Make healthcare accessible, affordable, and timely for every Indian — regardless of language, location, or internet speed."**

The app focuses on empowering three key groups:
1. **Rural patients** — who need simple, voice-friendly, multilingual health guidance.
2. **ASHA workers** — who need digital tools to register and manage patients efficiently.
3. **Emergency responders** — who need faster, location-aware dispatch systems.

---

## Objectives

1. Provide a low-bandwidth, mobile-first healthcare web application accessible on basic smartphones.
2. Enable voice-based symptom input in multiple Indian languages.
3. Offer an intelligent symptom checker that maps symptoms to possible conditions and recommends appropriate doctors.
4. Build a real-time hospital queue management system to reduce waiting time and physical crowding.
5. Create an ASHA worker dashboard for community-level patient registration and slot booking.
6. Implement a one-tap SOS system for ambulance dispatch, blood bank alerts, and emergency contact notification.
7. Provide a visual disease scanner prototype for preliminary skin condition identification.
8. Ensure the app works offline and can be installed as a PWA on any Android/iOS device.

---

## Proposed Solution

Digital Sanjeevani proposes a unified, smartphone-based web platform with the following approach:

- **Progressive Web App (PWA):** The app installs on any smartphone like a native app, works offline, and loads fast even on slow networks.
- **Low-Bandwidth Mode:** A toggle that disables animations, reduces image loading, and compresses data transfer for 2G/3G users.
- **Multilingual Interface:** Supports English, Hindi, Tamil, Telugu, Bengali, and Marathi — with voice recognition in regional languages.
- **Symptom-to-Disease Mapping:** A rule-based engine maps selected or spoken symptoms to likely conditions and provides actionable guidance.
- **Digital Token System:** Patients book tokens online, reducing physical queues at government hospitals.
- **ASHA Worker Portal:** A dedicated login for community health workers to register patients and book slots on their behalf.
- **GPS-Enabled SOS:** One-tap emergency buttons that share the user's GPS coordinates with ambulance services, blood banks, and emergency contacts.
- **Visual Scanner Prototype:** Simulates an AI-based image scan to demonstrate how future ML models could identify visible conditions.

---

## Key Features / Modules

### 1. Low-Bandwidth Mode
- Toggle button in the header activates a lightweight version of the app.
- Disables animations, hides heavy images, and reduces CSS transitions.
- Designed for users on 2G/3G networks in rural areas.

### 2. Multilingual Support
- Language selector in the header supports 6 Indian languages.
- UI text dynamically updates using a JavaScript i18n (internationalization) module.
- Voice recognition adapts to the selected language (e.g., Hindi voice input for Hindi mode).

### 3. Voice-Based Symptom Logging
- Uses the Web Speech API (SpeechRecognition) built into modern browsers.
- Users speak their symptoms in their language; the app transcribes and auto-matches to symptom tags.
- Supports keywords in both English and Hindi (e.g., "bukhar" → Fever, "khansi" → Cough).

### 4. Intelligent Symptom Checker
- Rule-based engine with a disease map covering 8+ common conditions.
- Matches selected symptoms against disease profiles with a minimum match threshold.
- Outputs: possible condition name, medical advice, recommended doctor type, and severity level.
- Severity levels: Mild, Moderate, High, Critical — with color-coded alerts.
- Includes a direct link to book a hospital token.

### 5. ASHA Worker Dashboard
- Secure login with ASHA ID and PIN.
- Displays worker name, village, and daily patient count.
- Form to register new patients with name, age, mobile, complaint, and preferred hospital.
- Auto-generates a digital token for each registered patient.
- Live patient table showing consultation status (Consulted / Waiting / Urgent).

### 6. Real-Time Queue Management
- District and hospital selector with pre-loaded government hospital data.
- Department selection (General OPD, Pediatrics, Gynecology, etc.).
- Token booking with estimated wait time and SMS alert simulation.
- Live queue board showing: Now Serving, Next, Waiting Count, Average Wait Time.
- Refresh button to simulate real-time queue updates.

### 7. Smart Accident Spot SOS
- Four emergency action cards: Ambulance, Blood Bank Alert, Emergency Contacts, Accident Spot SOS.
- Each action shares the user's GPS coordinates with the relevant service.
- Simulates dispatch confirmation with estimated arrival time.
- Displays national emergency numbers (108, 102, 100, 1097, 104, 112) as clickable call links.

### 8. Emergency Alerts to Blood Banks and Contacts
- Blood Bank Alert button notifies nearby blood banks within 10km radius (simulated).
- Emergency Contacts button sends SMS alerts to saved contacts (simulated).
- Both actions include GPS location in the alert.

### 9. Visual Disease Scanner Prototype
- Image upload or camera capture interface.
- Simulates an AI scan with a progress animation.
- Outputs: "Scanning... Possible Match: [Condition]. Recommended: Consult [Doctor]."
- Covers 8 common skin/visible conditions including Heat Rash, Fungal Infection, Eczema, Chickenpox, etc.
- Clear disclaimer that this is a prototype and not a medical diagnosis tool.

### 10. Progressive Web App (PWA)
- Web App Manifest with app name, icons, theme color, and shortcuts.
- Service Worker with cache-first strategy for offline support.
- App shortcuts for Emergency SOS and Symptom Checker from the home screen.
- Works on Android and iOS when added to home screen.

---

## System Workflow / Working Process

```
User Opens App (Mobile Browser / PWA)
        |
        ├── Selects Language (Hindi / Tamil / Telugu / Bengali / Marathi / English)
        |
        ├── Toggles Low-Bandwidth Mode (if on slow network)
        |
        ├── HOME PAGE
        |       └── Overview of features → Navigate to any module
        |
        ├── SYMPTOM CHECKER
        |       ├── Enter patient info (name, age, gender)
        |       ├── Select symptoms via tags OR speak via voice input
        |       ├── Click "Analyze Symptoms"
        |       └── View: Possible Condition + Advice + Recommended Doctor
        |               └── Book Hospital Token (links to Queue module)
        |
        ├── DISEASE SCANNER
        |       ├── Upload or capture image
        |       ├── Click "Scan Image"
        |       └── View: Scanning animation → Possible Match → Doctor Recommendation
        |
        ├── HOSPITAL QUEUE
        |       ├── Select District → Hospital → Department
        |       ├── Click "Book Token"
        |       ├── View: Token Number + Estimated Wait Time
        |       └── Live Queue Board (Now Serving / Next / Waiting Count)
        |
        ├── ASHA DASHBOARD
        |       ├── Login with ASHA ID + PIN
        |       ├── View: Worker info + Today's patient count
        |       ├── Register new patient → Auto-generate token
        |       └── View patient table with status badges
        |
        └── SOS / EMERGENCY
                ├── Get GPS Location
                ├── Tap: Ambulance / Blood Bank / Contacts / Accident SOS
                ├── View: Dispatch confirmation + location shared
                └── Quick-dial emergency numbers (108, 112, etc.)
```

---

## Technology Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend | HTML5, CSS3, JavaScript (Vanilla) | Core UI and logic |
| PWA | Web App Manifest + Service Worker | Offline support, installability |
| Voice Input | Web Speech API (SpeechRecognition) | Voice-based symptom logging |
| Geolocation | Geolocation API | GPS coordinates for SOS |
| Multilingual | Custom JS i18n module | Language switching |
| Caching | Cache Storage API | Offline-first data caching |
| Styling | Custom CSS with CSS Variables | Responsive, theme-able design |
| Icons | Unicode Emoji | Zero-dependency visual icons |
| Hosting | Any static host (GitHub Pages, Netlify, Vercel) | Free deployment |

**No backend, no database, no paid APIs required** — making this 100% free to deploy and run as a student prototype.

---

## Advantages

1. **Zero cost to deploy** — runs entirely on the frontend with no server costs.
2. **Works offline** — PWA service worker caches the app for use without internet.
3. **Low-bandwidth friendly** — special mode for 2G/3G users in rural areas.
4. **Multilingual** — breaks language barriers for non-English speakers.
5. **Voice-enabled** — accessible for users with low literacy or typing difficulty.
6. **No app store required** — installs directly from the browser as a PWA.
7. **Socially impactful** — directly addresses healthcare gaps in rural India.
8. **Scalable design** — can be extended with real APIs, ML models, and backend services.
9. **ASHA worker empowerment** — gives community health workers a digital tool.
10. **Emergency-ready** — one-tap SOS with GPS location sharing.

---

## Limitations

1. **Symptom checker is rule-based** — not an AI/ML model; accuracy is limited.
2. **Disease scanner is a prototype** — uses random simulation, not a real image recognition model.
3. **No real backend** — hospital data, queue updates, and SOS dispatch are simulated.
4. **Voice recognition requires internet** — Web Speech API needs connectivity for processing.
5. **No real SMS/notification system** — emergency alerts are simulated in the prototype.
6. **No user authentication** — patient data is not stored or secured in this version.
7. **Limited disease coverage** — only 8 conditions in the symptom checker; real-world needs hundreds.
8. **GPS accuracy varies** — location accuracy depends on device hardware and network.

---

## Future Scope

1. **AI/ML Symptom Checker** — integrate a trained NLP model for more accurate disease prediction.
2. **Real Image Recognition** — use TensorFlow.js or a cloud Vision API for actual skin condition detection.
3. **Backend Integration** — connect to a Node.js/Django backend with a real database for patient records.
4. **Real-time Queue API** — integrate with hospital management systems for live queue data.
5. **SMS Gateway** — use Twilio or MSG91 for real emergency SMS alerts.
6. **Telemedicine Module** — add video consultation with doctors via WebRTC.
7. **Health Records** — allow patients to store and share their medical history securely.
8. **Wearable Integration** — connect with fitness bands for real-time vitals monitoring.
9. **Government API Integration** — link with Ayushman Bharat, CoWIN, and e-Sanjeevani APIs.
10. **Offline Voice Processing** — use on-device speech recognition for fully offline voice input.
11. **Community Health Analytics** — dashboard for district health officers to track disease trends.
12. **Medication Reminder** — push notification-based medicine reminder system.

---

## Conclusion

Digital Sanjeevani demonstrates how a simple, well-designed web application can address complex social problems in healthcare. By combining voice input, multilingual support, intelligent symptom checking, digital queue management, and emergency SOS into a single PWA, the project creates a practical and impactful tool for rural India.

The prototype proves that technology does not need to be expensive or complex to be meaningful. With zero backend costs, offline capability, and a mobile-first design, Digital Sanjeevani can reach the most underserved communities in India — the 600,000 villages where quality healthcare is still a distant dream.

This project is a starting point. With real APIs, AI models, and government partnerships, Digital Sanjeevani has the potential to become a life-saving platform for millions of Indians.

> *"Technology is most powerful when it serves those who need it most."*

---

## Team & Acknowledgements

- **Project Type:** Student Prototype / Final Year Project / Hackathon Submission
- **Domain:** Healthcare Technology / Social Impact / Rural Development
- **Suitable For:** College Presentations, Hackathons, Model Fests, Final Year Projects, Smart India Hackathon (SIH)

---

*Digital Sanjeevani — Bringing Healthcare to Every Village* 🌿
