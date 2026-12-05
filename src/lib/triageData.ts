export type Language = "en" | "hi" | "kn";
export type SymptomId = "high_fever" | "breathing_trouble" | "pregnancy_complication" | "severe_diarrhea" | "chest_pain" | "mild_cold";
export type UrgencyLevel = "red" | "yellow" | "green";
export type SyncStatus = "synced" | "pending_sync";
export type Gender = "Male" | "Female" | "Other";

export interface TriageCase {
  id: string;
  patientLabel: string;
  age: number;
  gender: Gender;
  village: string;
  symptoms: SymptomId[];
  urgency: UrgencyLevel;
  syncStatus: SyncStatus;
  riskReason: string;
  phcAction: string;
  timestamp: string;
  attended?: boolean;
}

export const VILLAGES = ["Channapatna", "Magadi", "Kanakapura", "Ramanagara"] as const;

export const SYMPTOMS: { id: SymptomId; labels: Record<Language, string>; redFlag?: boolean }[] = [
  { id: "high_fever", labels: { en: "High Fever (102°F+)", hi: "तेज़ बुखार (102°F+)", kn: "ತೀವ್ರ ಜ್ವರ (102°F+)" } },
  { id: "breathing_trouble", redFlag: true, labels: { en: "Breathing Trouble", hi: "साँस लेने में कठिनाई", kn: "ಉಸಿರಾಟದ ತೊಂದರೆ" } },
  { id: "pregnancy_complication", redFlag: true, labels: { en: "Pregnancy Complication", hi: "गर्भावस्था में जटिलता", kn: "ಗರ್ಭಾವಸ್ಥೆಯ ತೊಡಕು" } },
  { id: "severe_diarrhea", labels: { en: "Severe Diarrhea / Dehydration", hi: "गंभीर दस्त / पानी की कमी", kn: "ತೀವ್ರ ಅತಿಸಾರ / ನಿರ್ಜಲೀಕರಣ" } },
  { id: "chest_pain", redFlag: true, labels: { en: "Chest Pain", hi: "सीने में दर्द", kn: "ಎದೆ ನೋವು" } },
  { id: "mild_cold", labels: { en: "Mild Cold / Fatigue", hi: "हल्का जुकाम / थकान", kn: "ಸೌಮ್ಯ ಶೀತ / ಆಯಾಸ" } },
];

export const INTAKE_TEXT: Record<Language, {
  title: string; subtitle: string; selectSymptoms: string; age: string; gender: string;
  genders: Record<Gender, string>; village: string; submit: string; selectOneWarning: string;
  smsBtn: string; callBtn: string; resetBtn: string; savedLocal: string; syncedPhc: string;
  levels: Record<UrgencyLevel, { badge: string; heading: string; steps: string[] }>;
}> = {
  en: {
    title: "Villager Health Triage", subtitle: "Works offline. Saves directly to device.",
    selectSymptoms: "Select Observed Symptoms", age: "Age (Years)", gender: "Gender",
    genders: { Male: "Male", Female: "Female", Other: "Other" }, village: "Village Name",
    submit: "Check Urgency", selectOneWarning: "Select at least one symptom and enter valid age.",
    smsBtn: "Send Offline SMS to ASHA", callBtn: "Call 108 Ambulance", resetBtn: "New Assessment",
    savedLocal: "Saved locally (Pending Sync)", syncedPhc: "Synced to PHC Ledger",
    levels: {
      red: { badge: "EMERGENCY — RED", heading: "Immediate Hospital Referral Required", steps: ["Keep patient seated or resting calmly; do not give food or liquids if breathless.", "Alert local ASHA worker via offline SMS and call 108 ambulance immediately.", "Prepare mother/patient card and transfer to Ramanagara District PHC."] },
      yellow: { badge: "VISIT PHC — YELLOW", heading: "Same-Day PHC Clinic Evaluation", steps: ["Visit nearest Primary Health Centre today for doctor checkup and blood/hydration test.", "Start ORS sips frequently if diarrhea or high fever is present.", "Monitor temperature every 4 hours; escalate to 108 if breathing worsens."] },
      green: { badge: "HOME CARE — GREEN", heading: "Manage Safely at Home", steps: ["Ensure rest, clean boiled water, and light warm meals.", "Take paracetamol only as advised by ASHA worker for discomfort.", "Return for reassessment if fever rises above 102°F or lasts over 48 hours."] },
    },
  },
  hi: {
    title: "ग्रामीण स्वास्थ्य जांच", subtitle: "ऑफ़लाइन काम करता है। डेटा फ़ोन में सुरक्षित रहता है।",
    selectSymptoms: "लक्षण चुनें", age: "आयु (वर्ष)", gender: "लिंग",
    genders: { Male: "पुरुष", Female: "महिला", Other: "अन्य" }, village: "गाँव का नाम",
    submit: "गंभीरता जांचें", selectOneWarning: "कृपया कम से कम एक लक्षण चुनें और सही आयु दर्ज करें।",
    smsBtn: "आशा को ऑफ़लाइन SMS भेजें", callBtn: "108 एम्बुलेंस को कॉल करें", resetBtn: "नई जांच शुरू करें",
    savedLocal: "फ़ोन में सेव (सिंक बाकी)", syncedPhc: "PHC रिकॉर्ड में सिंक हो गया",
    levels: {
      red: { badge: "आपातकाल — लाल", heading: "तुरंत अस्पताल रेफर करना ज़रूरी है", steps: ["मरीज़ को शांत बैठाएं या लिटाएं; सांस फूलने पर कुछ खाने-पीने को न दें।", "तुरंत आशा कार्यकर्ता को ऑफ़लाइन SMS भेजें और 108 एम्बुलेंस बुलाएं।", "नज़दीकी PHC या जिला अस्पताल ले जाने की तैयारी करें।"] },
      yellow: { badge: "PHC जाएं — पीला", heading: "आज ही प्राथमिक स्वास्थ्य केंद्र जाएं", steps: ["डॉक्टर की जांच और ज़रूरी टेस्ट के लिए आज ही नजदीकी PHC जाएं।", "दस्त या बुखार होने पर थोड़ा-थोड़ा ORS घोल लगातार पिलाएं।", "हर 4 घंटे में बुखार देखें; सांस में तकलीफ हो तो तुरंत 108 पर कॉल करें।"] },
      green: { badge: "घरेलू देखभाल — हरा", heading: "घर पर सुरक्षित देखभाल संभव है", steps: ["पूरा आराम करें और उबला हुआ साफ पानी व हल्का भोजन लें।", "आशा दीदी की सलाह के अनुसार ही बुखार की दवा लें।", "48 घंटे से अधिक बुखार रहने पर दोबारा जांच कराएं।"] },
    },
  },
  kn: {
    title: "ಗ್ರಾಮೀಣ ಆರೋಗ್ಯ ತಪಾಸಣೆ", subtitle: "ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ. ಫೋನ್‌ನಲ್ಲಿ ಉಳಿಯುತ್ತದೆ.",
    selectSymptoms: "ಲಕ್ಷಣಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ", age: "ವಯಸ್ಸು (ವರ್ಷ)", gender: "ಲಿಂಗ",
    genders: { Male: "ಪುರುಷ", Female: "ಮಹಿಳೆ", Other: "ಇತರೆ" }, village: "ಗ್ರಾಮದ ಹೆಸರು",
    submit: "ತುರ್ತು ಸ್ಥಿತಿ ಪರೀಕ್ಷಿಸಿ", selectOneWarning: "ದಯವಿಟ್ಟು ಕನಿಷ್ಠ ಒಂದು ಲಕ್ಷಣ ಮತ್ತು ಸರಿಯಾದ ವಯಸ್ಸನ್ನು ನಮೂದಿಸಿ.",
    smsBtn: "ಆಶಾ ಕಾರ್ಯಕರ್ತೆಗೆ SMS ಕಳುಹಿಸಿ", callBtn: "108 ಆಂಬ್ಯುಲೆನ್ಸ್ ಕರೆ ಮಾಡಿ", resetBtn: "ಹೊಸ ತಪಾಸಣೆ",
    savedLocal: "ಸ್ಥಳೀಯವಾಗಿ ಉಳಿಸಲಾಗಿದೆ (ಸಿಂಕ್ ಬಾಕಿ)", syncedPhc: "PHC ದಾಖಲೆಗೆ ಸಿಂಕ್ ಆಗಿದೆ",
    levels: {
      red: { badge: "ತುರ್ತು ಪರಿಸ್ಥಿತಿ — ಕೆಂಪು", heading: "ತಕ್ಷಣ ಆಸ್ಪತ್ರೆಗೆ ಕರೆದೊಯ್ಯಬೇಕು", steps: ["ರೋಗಿಯನ್ನು ಶಾಂತವಾಗಿ ಕೂರಿಸಿ; ಉಸಿರಾಟದ ತೊಂದರೆಯಿದ್ದರೆ ಆಹಾರ/ನೀರು ನೀಡಬೇಡಿ.", "ತಕ್ಷಣ ಆಶಾ ಕಾರ್ಯಕರ್ತೆಗೆ ಆಫ್‌ಲೈನ್ SMS ಕಳುಹಿಸಿ ಮತ್ತು 108ಕ್ಕೆ ಕರೆ ಮಾಡಿ.", "ಹತ್ತಿರದ PHC ಅಥವಾ ತಾಲ್ಲೂಕು ಆಸ್ಪತ್ರೆಗೆ ಸ್ಥಳಾಂತರಿಸಲು ಸಿದ್ಧರಾಗಿ."] },
      yellow: { badge: "PHC ಭೇಟಿ — ಹಳದಿ", heading: "ಇಂದೇ ಪ್ರಾಥಮಿಕ ಆರೋಗ್ಯ ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ", steps: ["ವೈದ್ಯರ ತಪಾಸಣೆಗಾಗಿ ಇಂದೇ ಹತ್ತಿರದ PHC ಗೆ ಭೇಟಿ ನೀಡಿ.", "ಅತಿಸಾರ ಅಥವಾ ಜ್ವರ ಇದ್ದರೆ ORS ದ್ರಾವಣವನ್ನು ಸ್ವಲ್ಪ ಸ್ವಲ್ಪವಾಗಿ ಕುಡಿಸಿ.", "ಪ್ರತಿ 4 ಗಂಟೆಗೊಮ್ಮೆ ಜ್ವರ ಗಮನಿಸಿ; ಉಸಿರಾಟ ಹೆಚ್ಚಾದರೆ 108ಕ್ಕೆ ಕರೆ ಮಾಡಿ."] },
      green: { badge: "ಮನೆ ಆರೈಕೆ — ಹಸಿರು", heading: "ಮನೆಯಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿ ಆರೈಕೆ ಮಾಡಬಹುದು", steps: ["ಸಂಪೂರ್ಣ ವಿಶ್ರಾಂತಿ, ಕುದಿಸಿ ಆರಿಸಿದ ನೀರು ಮತ್ತು ಹಗುರ ಆಹಾರ ಸೇವಿಸಿ.", "ಆಶಾ ಕಾರ್ಯಕರ್ತೆಯ ಸಲಹೆಯಂತೆ ಮಾತ್ರ ಔಷಧಿ ತೆಗೆದುಕೊಳ್ಳಿ.", "48 ಗಂಟೆಗಳ ನಂತರವೂ ಜ್ವರ ಕಡಿಮೆಯಾಗದಿದ್ದರೆ ಮತ್ತೆ ಪರೀಕ್ಷಿಸಿ."] },
    },
  },
};

export function evaluateTriage(symptoms: SymptomId[]): { urgency: UrgencyLevel; riskReason: string; phcAction: string } {
  const hasRed = symptoms.some((s) => s === "breathing_trouble" || s === "chest_pain" || s === "pregnancy_complication");
  if (hasRed) {
    const flags = SYMPTOMS.filter((s) => s.redFlag && symptoms.includes(s.id)).map((s) => s.labels.en).join(", ");
    return { urgency: "red", riskReason: `Red-flag presentation (${flags}) with acute cardiopulmonary or maternal risk.`, phcAction: "Dispatch 108 ambulance immediately; alert PHC Medical Officer for emergency stabilization." };
  }
  if (symptoms.includes("high_fever") || symptoms.includes("severe_diarrhea")) {
    return { urgency: "yellow", riskReason: "Moderate systemic risk: febrile illness or fluid loss requiring clinical assessment.", phcAction: "Schedule same-day PHC OPD review, CBC/malaria RDT, and oral/IV rehydration." };
  }
  return { urgency: "green", riskReason: "Low clinical acuity: mild upper-respiratory or fatigue symptoms without danger signs.", phcAction: "Advise home rest, hydration, and 48-hour ASHA follow-up visit." };
}

export const SAMPLE_CASES: TriageCase[] = [
  { id: "GS-101", patientLabel: "Lakshmamma (26y, F)", age: 26, gender: "Female", village: "Channapatna", symptoms: ["pregnancy_complication", "high_fever"], urgency: "red", syncStatus: "synced", riskReason: "Third-trimester complication paired with 102°F+ fever raises maternal sepsis risk.", phcAction: "Immediate 108 transfer to Ramanagara Maternal Wing; pre-notify OBG officer.", timestamp: "10:15 AM", attended: false },
  { id: "GS-102", patientLabel: "Ramesh Gowda (58y, M)", age: 58, gender: "Male", village: "Magadi", symptoms: ["chest_pain", "breathing_trouble"], urgency: "red", syncStatus: "synced", riskReason: "Acute chest pain with dyspnea indicates possible cardiac or respiratory emergency.", phcAction: "Stabilize airway, administer aspirin if cleared by MO, urgent 108 ECG referral.", timestamp: "11:02 AM", attended: false },
  { id: "GS-103", patientLabel: "Kavitha M. (7y, F)", age: 7, gender: "Female", village: "Kanakapura", symptoms: ["severe_diarrhea", "high_fever"], urgency: "yellow", syncStatus: "pending_sync", riskReason: "Pediatric dehydration risk from acute diarrhea and high fever.", phcAction: "Initiate ORS + zinc protocol; same-day PHC pediatric assessment.", timestamp: "12:20 PM" },
  { id: "GS-104", patientLabel: "Siddappa (44y, M)", age: 44, gender: "Male", village: "Ramanagara", symptoms: ["high_fever"], urgency: "yellow", syncStatus: "synced", riskReason: "Persistent high fever (>102°F) requires dengue/malaria rapid screening.", phcAction: "Conduct RDT at PHC sub-center today; track platelet count if fever persists.", timestamp: "01:05 PM" },
  { id: "GS-105", patientLabel: "Savithri Bai (34y, F)", age: 34, gender: "Female", village: "Channapatna", symptoms: ["severe_diarrhea"], urgency: "yellow", syncStatus: "synced", riskReason: "Acute fluid depletion without red-flag respiratory distress.", phcAction: "Provide 3 ORS packets and evaluate at afternoon PHC clinic.", timestamp: "02:10 PM" },
  { id: "GS-106", patientLabel: "Nagaraju K. (22y, M)", age: 22, gender: "Male", village: "Magadi", symptoms: ["mild_cold"], urgency: "green", syncStatus: "synced", riskReason: "Uncomplicated mild viral fatigue; vital signs stable.", phcAction: "Home rest, warm fluids, and ASHA phone check-in after 48 hours.", timestamp: "03:00 PM" },
];

export const WEEKLY_CASELOAD = [
  { day: "Mon", count: 14 }, { day: "Tue", count: 18 }, { day: "Wed", count: 16 },
  { day: "Thu", count: 22 }, { day: "Fri", count: 19 }, { day: "Sat", count: 24 }, { day: "Sun", count: 15 },
];
