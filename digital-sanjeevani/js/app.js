// ===== DIGITAL SANJEEVANI — MAIN APP LOGIC =====

// ---- Navigation ----
function showSection(id) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  const sec = document.getElementById(id);
  if (sec) { sec.classList.add('active'); sec.classList.remove('hidden'); }
  const link = document.querySelector(`.nav-link[href="#${id}"]`);
  if (link) link.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ---- Low Bandwidth Mode ----
let lowBwActive = false;
function toggleLowBandwidth() {
  lowBwActive = !lowBwActive;
  document.body.classList.toggle('low-bw', lowBwActive);
  document.getElementById('lowBwBanner').classList.toggle('hidden', !lowBwActive);
  document.getElementById('bwBtn').textContent = lowBwActive ? '🌐 Normal Mode' : '🌐 Low-BW Mode';
}

// ---- Symptom Tag Toggle ----
function toggleTag(el) {
  el.classList.toggle('selected');
}

function getSelectedSymptoms() {
  return Array.from(document.querySelectorAll('.tag.selected')).map(t => t.textContent.trim());
}

// ---- Voice Input ----
let recognition = null;
let isListening = false;

function startVoiceInput() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    document.getElementById('voiceStatus').textContent = '⚠️ Voice input not supported in this browser. Try Chrome.';
    return;
  }

  if (isListening) {
    recognition.stop();
    return;
  }

  recognition = new SpeechRecognition();
  recognition.lang = document.getElementById('langSelect').value === 'hi' ? 'hi-IN' :
                     document.getElementById('langSelect').value === 'ta' ? 'ta-IN' :
                     document.getElementById('langSelect').value === 'te' ? 'te-IN' :
                     document.getElementById('langSelect').value === 'bn' ? 'bn-IN' :
                     document.getElementById('langSelect').value === 'mr' ? 'mr-IN' : 'en-IN';
  recognition.continuous = false;
  recognition.interimResults = true;

  const btn = document.getElementById('voiceBtn');
  const status = document.getElementById('voiceStatus');
  const transcript = document.getElementById('voiceTranscript');

  recognition.onstart = () => {
    isListening = true;
    btn.textContent = '⏹️ Stop Listening';
    btn.classList.add('listening');
    status.textContent = '🎙️ Listening... Speak your symptoms now.';
  };

  recognition.onresult = (e) => {
    let text = '';
    for (let i = e.resultIndex; i < e.results.length; i++) {
      text += e.results[i][0].transcript;
    }
    transcript.textContent = `"${text}"`;
    // Auto-match spoken words to symptom tags
    autoMatchSymptoms(text.toLowerCase());
  };

  recognition.onerror = (e) => {
    status.textContent = `⚠️ Error: ${e.error}. Please try again.`;
    resetVoiceBtn();
  };

  recognition.onend = () => {
    status.textContent = '✅ Voice input captured. Review selected symptoms below.';
    resetVoiceBtn();
  };

  recognition.start();
}

function resetVoiceBtn() {
  isListening = false;
  const btn = document.getElementById('voiceBtn');
  btn.textContent = '🎙️ Speak Symptoms';
  btn.classList.remove('listening');
}

function autoMatchSymptoms(text) {
  const keywords = {
    'fever': 'Fever', 'bukhar': 'Fever', 'temperature': 'Fever',
    'headache': 'Headache', 'sir dard': 'Headache', 'sir': 'Headache',
    'cough': 'Cough', 'khansi': 'Cough',
    'cold': 'Cold', 'nazla': 'Cold', 'runny': 'Cold',
    'body pain': 'Body Pain', 'badan dard': 'Body Pain',
    'vomit': 'Vomiting', 'ulti': 'Vomiting',
    'diarrhea': 'Diarrhea', 'loose motion': 'Diarrhea', 'dast': 'Diarrhea',
    'chest pain': 'Chest Pain', 'seene mein dard': 'Chest Pain',
    'breath': 'Breathlessness', 'saans': 'Breathlessness',
    'rash': 'Skin Rash', 'khujli': 'Skin Rash',
    'tired': 'Fatigue', 'thakan': 'Fatigue', 'weakness': 'Fatigue',
    'throat': 'Sore Throat', 'gala': 'Sore Throat',
    'joint': 'Joint Pain', 'jodo mein dard': 'Joint Pain',
    'stomach': 'Abdominal Pain', 'pet dard': 'Abdominal Pain',
    'dizzy': 'Dizziness', 'chakkar': 'Dizziness',
    'nausea': 'Nausea', 'ji machlana': 'Nausea',
  };

  document.querySelectorAll('.tag').forEach(tag => {
    const tagText = tag.textContent.trim();
    for (const [kw, match] of Object.entries(keywords)) {
      if (text.includes(kw) && match === tagText) {
        tag.classList.add('selected');
      }
    }
  });
}

// ---- Symptom Checker Logic ----
const diseaseMap = [
  {
    name: 'Common Cold / Flu',
    symptoms: ['Fever', 'Cough', 'Cold', 'Sore Throat', 'Fatigue', 'Headache'],
    match: 3,
    advice: 'Rest, stay hydrated, and take paracetamol for fever. Consult a doctor if symptoms persist beyond 5 days.',
    doctor: 'General Physician',
    severity: 'mild',
  },
  {
    name: 'Typhoid',
    symptoms: ['Fever', 'Headache', 'Abdominal Pain', 'Loss of Appetite', 'Fatigue', 'Nausea'],
    match: 3,
    advice: 'Seek medical attention immediately. Typhoid requires antibiotic treatment. Avoid street food and drink boiled water.',
    doctor: 'General Physician / Infectious Disease Specialist',
    severity: 'moderate',
  },
  {
    name: 'Malaria',
    symptoms: ['Fever', 'Headache', 'Body Pain', 'Vomiting', 'Fatigue', 'Dizziness'],
    match: 3,
    advice: 'Visit the nearest government health center for a rapid malaria test. Do not delay treatment.',
    doctor: 'General Physician',
    severity: 'moderate',
  },
  {
    name: 'Dengue',
    symptoms: ['Fever', 'Headache', 'Body Pain', 'Skin Rash', 'Nausea', 'Eye Redness', 'Fatigue'],
    match: 3,
    advice: 'Get a platelet count test immediately. Stay hydrated. Avoid aspirin. Consult a doctor urgently.',
    doctor: 'General Physician / Hematologist',
    severity: 'high',
  },
  {
    name: 'Gastroenteritis',
    symptoms: ['Vomiting', 'Diarrhea', 'Abdominal Pain', 'Nausea', 'Fever', 'Fatigue'],
    match: 3,
    advice: 'Drink ORS (Oral Rehydration Solution). Avoid solid food for a few hours. Consult a doctor if vomiting is severe.',
    doctor: 'General Physician / Gastroenterologist',
    severity: 'mild',
  },
  {
    name: 'Cardiac Concern',
    symptoms: ['Chest Pain', 'Breathlessness', 'Dizziness', 'Fatigue', 'Nausea'],
    match: 2,
    advice: '⚠️ URGENT: Chest pain with breathlessness may indicate a cardiac event. Call 108 immediately.',
    doctor: 'Cardiologist — EMERGENCY',
    severity: 'critical',
  },
  {
    name: 'Respiratory Infection',
    symptoms: ['Cough', 'Breathlessness', 'Fever', 'Sore Throat', 'Fatigue'],
    match: 3,
    advice: 'Could be bronchitis or pneumonia. Consult a doctor for chest X-ray if breathlessness is present.',
    doctor: 'Pulmonologist / General Physician',
    severity: 'moderate',
  },
  {
    name: 'Skin Allergy / Dermatitis',
    symptoms: ['Skin Rash', 'Eye Redness', 'Nausea'],
    match: 2,
    advice: 'Avoid the suspected allergen. Apply calamine lotion for rash. Consult a dermatologist.',
    doctor: 'Dermatologist',
    severity: 'mild',
  },
];

function checkSymptoms() {
  const selected = getSelectedSymptoms();
  const transcript = document.getElementById('voiceTranscript').textContent;
  const resultDiv = document.getElementById('symptomResult');

  if (selected.length === 0 && transcript.length < 5) {
    showResult(resultDiv, 'warning', '⚠️ Please select at least one symptom or use voice input.');
    return;
  }

  let bestMatch = null;
  let bestScore = 0;

  for (const disease of diseaseMap) {
    const score = disease.symptoms.filter(s => selected.includes(s)).length;
    if (score >= disease.match && score > bestScore) {
      bestScore = score;
      bestMatch = disease;
    }
  }

  const name = document.getElementById('patientName').value || 'Patient';
  const age = document.getElementById('patientAge').value;
  const gender = document.getElementById('patientGender').value;

  if (bestMatch) {
    const severityColor = { mild: 'green', moderate: 'orange', high: 'red', critical: 'red' };
    const color = severityColor[bestMatch.severity] || 'green';
    const html = `
      <h3>📋 Preliminary Guidance for ${name}${age ? `, Age ${age}` : ''}${gender ? ` (${gender})` : ''}</h3>
      <p><strong>Possible Condition:</strong> <span style="color:var(--${color === 'green' ? 'green' : color === 'orange' ? 'orange' : 'red'})">${bestMatch.name}</span></p>
      <p style="margin-top:10px"><strong>Advice:</strong> ${bestMatch.advice}</p>
      <p style="margin-top:10px"><strong>Recommended Doctor:</strong> ${bestMatch.doctor}</p>
      <p style="margin-top:10px;font-size:0.82rem;color:var(--text-light)">
        ⚠️ This is a preliminary guide only — not a medical diagnosis. Please consult a qualified doctor.
      </p>
      <button class="btn-primary" style="margin-top:14px" onclick="showSection('queue')">📋 Book Hospital Token</button>
    `;
    resultDiv.className = `result-card ${bestMatch.severity === 'critical' ? 'danger' : bestMatch.severity === 'high' ? 'warning' : ''}`;
    resultDiv.innerHTML = html;
    resultDiv.classList.remove('hidden');
  } else {
    showResult(resultDiv, '', `
      <h3>📋 Guidance for ${name}</h3>
      <p>Based on your symptoms, no specific condition was strongly matched.</p>
      <p style="margin-top:10px">Please consult a <strong>General Physician</strong> for a proper evaluation.</p>
      <button class="btn-primary" style="margin-top:14px" onclick="showSection('queue')">📋 Book Hospital Token</button>
    `);
  }

  resultDiv.scrollIntoView({ behavior: 'smooth' });
}

// ---- Disease Scanner ----
function previewImage(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = document.getElementById('previewImg');
    img.src = e.target.result;
    img.classList.remove('hidden');
    document.getElementById('uploadArea').style.display = 'none';
  };
  reader.readAsDataURL(file);
}

const scanConditions = [
  { name: 'Heat Rash (Prickly Heat)', doctor: 'General Physician', tip: 'Stay cool, wear loose cotton clothes, apply calamine lotion.' },
  { name: 'Fungal Skin Infection', doctor: 'Dermatologist', tip: 'Keep the area dry. Antifungal cream may help. Consult a doctor.' },
  { name: 'Eczema (Atopic Dermatitis)', doctor: 'Dermatologist', tip: 'Avoid irritants. Use moisturizer. Consult a dermatologist for treatment.' },
  { name: 'Psoriasis', doctor: 'Dermatologist', tip: 'Consult a dermatologist. Avoid stress and skin trauma.' },
  { name: 'Chickenpox (Varicella)', doctor: 'General Physician', tip: 'Isolate the patient. Consult a doctor immediately. Avoid scratching.' },
  { name: 'Ringworm (Tinea)', doctor: 'Dermatologist', tip: 'Apply antifungal cream. Keep area clean and dry.' },
  { name: 'Sunburn', doctor: 'General Physician', tip: 'Apply aloe vera gel. Stay hydrated. Avoid sun exposure.' },
  { name: 'Contact Dermatitis', doctor: 'Dermatologist', tip: 'Identify and avoid the allergen. Apply hydrocortisone cream.' },
];

function runScanner() {
  const img = document.getElementById('previewImg');
  const resultDiv = document.getElementById('scanResult');

  if (img.classList.contains('hidden')) {
    showResult(resultDiv, 'warning', '⚠️ Please upload or capture an image first.');
    return;
  }

  // Show scanning animation
  resultDiv.className = 'result-card';
  resultDiv.innerHTML = `
    <div class="scan-animation">
      <p>🔬 Scanning image...</p>
      <div class="scan-bar"></div>
      <p style="font-size:0.85rem;color:var(--text-light)">Analyzing visual patterns...</p>
    </div>
  `;
  resultDiv.classList.remove('hidden');

  // Simulate scan result after delay
  setTimeout(() => {
    const condition = scanConditions[Math.floor(Math.random() * scanConditions.length)];
    resultDiv.innerHTML = `
      <h3>🔬 Scan Result</h3>
      <p><strong>Scanning...</strong> Possible Match: <span style="color:var(--green-dark);font-weight:700">${condition.name}</span></p>
      <p style="margin-top:10px"><strong>Recommended:</strong> Consult ${condition.doctor}</p>
      <p style="margin-top:8px;font-size:0.88rem">${condition.tip}</p>
      <p style="margin-top:12px;font-size:0.78rem;color:var(--text-light)">
        ⚠️ This is a prototype visual aid for educational purposes only. Accuracy is not guaranteed. Always consult a qualified dermatologist or doctor.
      </p>
      <button class="btn-primary" style="margin-top:14px" onclick="showSection('queue')">📋 Book Hospital Token</button>
    `;
  }, 2500);
}

// ---- Hospital Queue ----
const hospitalData = {
  Varanasi: ['District Hospital Varanasi', 'BHU Trauma Centre', 'CHC Sewapuri'],
  Lucknow: ['KGMU Lucknow', 'Balrampur Hospital', 'District Hospital Lucknow'],
  Patna: ['PMCH Patna', 'NMCH Patna', 'District Hospital Patna'],
  Jaipur: ['SMS Hospital Jaipur', 'JK Lon Hospital', 'District Hospital Jaipur'],
  Bhopal: ['Hamidia Hospital Bhopal', 'Gandhi Medical College', 'District Hospital Bhopal'],
  Nagpur: ['GMCH Nagpur', 'Mayo Hospital', 'District Hospital Nagpur'],
};

function loadHospitals() {
  const district = document.getElementById('districtSelect').value;
  const hospitalSelect = document.getElementById('hospitalSelect');
  hospitalSelect.innerHTML = '<option value="">Select Hospital</option>';
  if (hospitalData[district]) {
    hospitalData[district].forEach(h => {
      const opt = document.createElement('option');
      opt.value = h; opt.textContent = h;
      hospitalSelect.appendChild(opt);
    });
  }
}

let tokenCounter = 43;
function bookToken() {
  const district = document.getElementById('districtSelect').value;
  const hospital = document.getElementById('hospitalSelect').value;
  const dept = document.getElementById('deptSelect').value;
  const resultDiv = document.getElementById('tokenResult');

  if (!district || !hospital || !dept) {
    showResult(resultDiv, 'warning', '⚠️ Please select District, Hospital, and Department.');
    return;
  }

  tokenCounter++;
  const token = `T-0${tokenCounter}`;
  const waitTime = Math.floor(Math.random() * 30) + 20;
  const date = new Date().toLocaleDateString('en-IN');

  resultDiv.className = 'result-card';
  resultDiv.innerHTML = `
    <h3>✅ Token Booked Successfully!</h3>
    <div style="display:flex;gap:20px;flex-wrap:wrap;margin-top:10px">
      <div><span style="font-size:0.8rem;color:var(--text-light)">TOKEN NUMBER</span><br><span style="font-size:2rem;font-weight:700;color:var(--green)">${token}</span></div>
      <div><span style="font-size:0.8rem;color:var(--text-light)">HOSPITAL</span><br><strong>${hospital}</strong></div>
      <div><span style="font-size:0.8rem;color:var(--text-light)">DEPARTMENT</span><br><strong>${dept}</strong></div>
      <div><span style="font-size:0.8rem;color:var(--text-light)">DATE</span><br><strong>${date}</strong></div>
      <div><span style="font-size:0.8rem;color:var(--text-light)">EST. WAIT</span><br><strong>~${waitTime} min</strong></div>
    </div>
    <p style="margin-top:12px;font-size:0.85rem;color:var(--text-light)">📱 You will receive an SMS alert when your turn is near. Please arrive 10 minutes before your estimated time.</p>
  `;
  resultDiv.classList.remove('hidden');
  resultDiv.scrollIntoView({ behavior: 'smooth' });
}

function refreshQueue() {
  const now = document.getElementById('nowServing');
  const waiting = document.getElementById('waitingCount');
  const current = parseInt(now.textContent.replace('T-0', ''));
  now.textContent = `T-0${current + 1}`;
  const w = parseInt(waiting.textContent);
  waiting.textContent = `${Math.max(0, w - 1)} patients`;
}

// ---- ASHA Dashboard ----
const ashaWorkers = {
  'ASHA-UP-2024-001': { pin: '1234', name: 'Sunita Devi', village: 'Rampur, Varanasi', count: 3 },
  'ASHA-UP-2024-002': { pin: '5678', name: 'Meena Kumari', village: 'Sewapuri, Varanasi', count: 1 },
  'ASHA-MH-2024-001': { pin: '4321', name: 'Rekha Patil', village: 'Wardha, Nagpur', count: 5 },
};

function ashaLogin() {
  const id = document.getElementById('ashaId').value.trim();
  const pin = document.getElementById('ashaPin').value.trim();
  const worker = ashaWorkers[id];

  if (worker && worker.pin === pin) {
    document.getElementById('ashaName').textContent = worker.name;
    document.getElementById('ashaVillage').textContent = worker.village;
    document.getElementById('ashaCount').textContent = worker.count;
    document.getElementById('ashaDashboard').classList.remove('hidden');
  } else {
    alert('❌ Invalid ASHA ID or PIN. Try: ASHA-UP-2024-001 / PIN: 1234');
  }
}

function registerPatient() {
  const name = document.getElementById('ap_name').value.trim();
  const age = document.getElementById('ap_age').value;
  const complaint = document.getElementById('ap_complaint').value.trim();

  if (!name || !age || !complaint) {
    alert('⚠️ Please fill in all patient details.');
    return;
  }

  tokenCounter++;
  const token = `T-0${tokenCounter}`;
  const tbody = document.getElementById('patientTableBody');
  const row = document.createElement('tr');
  row.innerHTML = `<td>${name}</td><td>${age}</td><td>${complaint}</td><td>${token}</td><td><span class="badge badge-wait">Waiting</span></td>`;
  tbody.appendChild(row);

  // Update count
  const countEl = document.getElementById('ashaCount');
  countEl.textContent = parseInt(countEl.textContent) + 1;

  // Clear form
  ['ap_name', 'ap_age', 'ap_mobile', 'ap_complaint'].forEach(id => document.getElementById(id).value = '');

  alert(`✅ Patient "${name}" registered successfully!\nToken: ${token}`);
}

// ---- SOS / Emergency ----
let userLocation = null;

function getLocation() {
  const locText = document.getElementById('locationText');
  locText.textContent = '📡 Fetching your location...';

  if (!navigator.geolocation) {
    locText.textContent = '⚠️ Geolocation not supported by your browser.';
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      userLocation = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      locText.textContent = `📍 Location: ${userLocation.lat.toFixed(5)}, ${userLocation.lng.toFixed(5)} (Accuracy: ±${Math.round(pos.coords.accuracy)}m)`;
    },
    (err) => {
      // Simulate location for demo
      userLocation = { lat: 25.3176, lng: 82.9739 };
      locText.textContent = `📍 Demo Location: Varanasi, UP (25.3176°N, 82.9739°E)`;
    },
    { timeout: 8000 }
  );
}

function triggerSOS(type) {
  const resultDiv = document.getElementById('sosResult');
  const loc = userLocation ? `${userLocation.lat.toFixed(4)}, ${userLocation.lng.toFixed(4)}` : 'Location not available';

  const messages = {
    ambulance: {
      title: '🚑 Ambulance Dispatched!',
      body: `Emergency ambulance has been alerted. Your GPS location (${loc}) has been shared with the nearest ambulance service. Estimated arrival: 8–15 minutes. Stay calm and keep the patient still.`,
      action: 'Calling 108...',
      cls: 'danger',
    },
    blood: {
      title: '🩸 Blood Bank Alert Sent!',
      body: `Nearest blood banks within 10km have been notified of your emergency blood requirement. Location shared: ${loc}. Please also call 1097 for immediate assistance.`,
      action: 'Alerting blood banks...',
      cls: 'warning',
    },
    contact: {
      title: '📞 Emergency Contacts Notified!',
      body: `Your saved emergency contacts have been sent an SMS alert with your current location (${loc}). They will be notified to reach you immediately.`,
      action: 'Sending SMS alerts...',
      cls: '',
    },
    accident: {
      title: '⚠️ Accident SOS Activated!',
      body: `Accident spot reported at ${loc}. Nearest police station, ambulance, and highway patrol have been alerted. Please move to a safe location if possible. Help is on the way.`,
      action: 'Alerting emergency services...',
      cls: 'danger',
    },
  };

  const msg = messages[type];
  resultDiv.className = `result-card ${msg.cls}`;
  resultDiv.innerHTML = `
    <h3>${msg.title}</h3>
    <p style="margin-top:8px;font-size:0.85rem;color:var(--text-light)">${msg.action}</p>
    <p style="margin-top:10px">${msg.body}</p>
    <p style="margin-top:12px;font-size:0.82rem;color:var(--text-light)">⚠️ This is a prototype demo. In a real emergency, always call 108 or 112 directly.</p>
  `;
  resultDiv.classList.remove('hidden');
  resultDiv.scrollIntoView({ behavior: 'smooth' });
}

// ---- Utility ----
function showResult(el, type, html) {
  el.className = `result-card ${type}`;
  el.innerHTML = html;
  el.classList.remove('hidden');
}

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
  getLocation();
  // Register service worker for PWA
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
});
