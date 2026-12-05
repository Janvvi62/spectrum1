"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, Clock, MessageSquare, PhoneCall, RotateCcw, Stethoscope } from "lucide-react";
import { evaluateTriage, Gender, INTAKE_TEXT, Language, SYMPTOMS, SymptomId, TriageCase, VILLAGES } from "@/lib/triageData";

interface VillagerIntakeProps {
  isOnline: boolean;
  onSaveCase: (newCase: TriageCase) => void;
}

const URGENCY_STYLES = {
  red: "text-[#B91C1C] bg-[#FEF2F2] border-[#FECACA]",
  yellow: "text-[#B45309] bg-[#FFFBEB] border-[#FDE68A]",
  green: "text-[#15803D] bg-[#F0FDF4] border-[#BBF7D0]",
};
const LANGS: { code: Language; label: string }[] = [
  { code: "en", label: "English" }, { code: "hi", label: "हिन्दी" }, { code: "kn", label: "ಕನ್ನಡ" },
];

export default function VillagerIntake({ isOnline, onSaveCase }: VillagerIntakeProps) {
  const [lang, setLang] = useState<Language>("en");
  const [selected, setSelected] = useState<SymptomId[]>([]);
  const [age, setAge] = useState<string>("32");
  const [gender, setGender] = useState<Gender>("Female");
  const [village, setVillage] = useState<string>(VILLAGES[0]);
  const [error, setError] = useState<string>("");
  const [result, setResult] = useState<TriageCase | null>(null);
  const t = INTAKE_TEXT[lang];

  const toggleSymptom = (id: SymptomId) => {
    setError("");
    setSelected((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numAge = parseInt(age, 10);
    if (selected.length === 0 || Number.isNaN(numAge) || numAge < 0 || numAge > 120) {
      setError(t.selectOneWarning);
      return;
    }
    const evaluation = evaluateTriage(selected);
    const now = new Date();
    const newCase: TriageCase = {
      id: `GS-${String(now.getTime()).slice(-4)}`,
      patientLabel: `Villager (${numAge}y, ${gender[0]})`,
      age: numAge,
      gender,
      village,
      symptoms: selected,
      urgency: evaluation.urgency,
      syncStatus: isOnline ? "synced" : "pending_sync",
      riskReason: evaluation.riskReason,
      phcAction: evaluation.phcAction,
      timestamp: now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      attended: false,
    };
    onSaveCase(newCase);
    setResult(newCase);
    setError("");
  };

  const smsBody = result
    ? encodeURIComponent(`SOS|${result.village}|Age:${result.age}|${result.gender}|Symptoms:${result.symptoms.map((id) => SYMPTOMS.find((s) => s.id === id)?.labels.en || id).join(",")}`)
    : "";

  return (
    <div className="max-w-md mx-auto bg-white border border-[#DFDFD8] rounded-md overflow-hidden">
      <div className="grid grid-cols-3 border-b border-[#DFDFD8] bg-[#F7F6F2]">
        {LANGS.map((item) => (
          <button key={item.code} type="button" onClick={() => setLang(item.code)}
            className={`py-2.5 text-sm font-medium transition-colors border-r last:border-r-0 border-[#DFDFD8] ${lang === item.code ? "bg-[#1B4332] text-white" : "text-[#525852] hover:bg-white hover:text-[#1C1E1C]"}`}>
            {item.label}
          </button>
        ))}
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#DFDFD8]">
          <div>
            <h1 className="text-lg font-semibold text-[#1C1E1C] leading-tight">{t.title}</h1>
            <p className="text-xs text-[#525852] mt-1">{t.subtitle}</p>
          </div>
          <Stethoscope className="w-5 h-5 text-[#1B4332] shrink-0 mt-0.5" strokeWidth={1.75} />
        </div>

        {!result ? (
          <form onSubmit={handleSubmit} className="mt-4 space-y-5">
            <div>
              <p className="text-xs uppercase tracking-wider text-[#525852] font-medium mb-2.5">{t.selectSymptoms}</p>
              <div className="grid grid-cols-2 gap-2.5">
                {SYMPTOMS.map((sym) => {
                  const active = selected.includes(sym.id);
                  return (
                    <button key={sym.id} type="button" onClick={() => toggleSymptom(sym.id)}
                      className={`text-left p-3 rounded-md border transition-colors text-sm font-medium leading-snug ${active ? "border-[#1B4332] border-l-4 border-l-[#1B4332] bg-[#F0FDF4] text-[#1C1E1C]" : "border-[#DFDFD8] bg-white text-[#1C1E1C] hover:border-[#525852]"}`}>
                      {sym.labels[lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#525852] font-medium mb-1.5">{t.age}</label>
                <input type="number" min={0} max={120} value={age} onChange={(e) => setAge(e.target.value)}
                  className="w-full px-3 py-2 border border-[#DFDFD8] rounded-md text-sm tabular-nums bg-white text-[#1C1E1C] focus:outline-none focus:border-[#1B4332]" />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#525852] font-medium mb-1.5">{t.village}</label>
                <select value={village} onChange={(e) => setVillage(e.target.value)}
                  className="w-full px-3 py-2 border border-[#DFDFD8] rounded-md text-sm bg-white text-[#1C1E1C] focus:outline-none focus:border-[#1B4332]">
                  {VILLAGES.map((v) => <option key={v} value={v}>{v}</option>)}
                </select>
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-wider text-[#525852] font-medium mb-1.5">{t.gender}</p>
              <div className="grid grid-cols-3 border border-[#DFDFD8] rounded-md overflow-hidden">
                {(["Male", "Female", "Other"] as Gender[]).map((g) => (
                  <button key={g} type="button" onClick={() => setGender(g)}
                    className={`py-2 text-sm font-medium border-r last:border-r-0 border-[#DFDFD8] ${gender === g ? "bg-[#1C1E1C] text-white" : "bg-white text-[#525852] hover:bg-[#F7F6F2]"}`}>
                    {t.genders[g]}
                  </button>
                ))}
              </div>
            </div>

            {error && <p className="text-xs text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-sm px-3 py-2">{error}</p>}

            <button type="submit" className="w-full py-3 bg-[#1B4332] hover:bg-[#143326] text-white text-sm font-semibold rounded-md transition-colors">
              {t.submit}
            </button>
          </form>
        ) : (
          <div className="mt-4 space-y-4">
            <div className={`p-4 border rounded-md ${URGENCY_STYLES[result.urgency]}`}>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider">{t.levels[result.urgency].badge}</span>
                {result.urgency === "red" ? <AlertTriangle className="w-4 h-4 shrink-0" strokeWidth={2} /> : result.urgency === "yellow" ? <Clock className="w-4 h-4 shrink-0" strokeWidth={2} /> : <CheckCircle2 className="w-4 h-4 shrink-0" strokeWidth={2} />}
              </div>
              <h2 className="text-base font-semibold mb-2.5">{t.levels[result.urgency].heading}</h2>
              <ul className="space-y-1.5 text-sm leading-snug list-disc pl-4">
                {t.levels[result.urgency].steps.map((step, idx) => <li key={idx}>{step}</li>)}
              </ul>
            </div>

            <div className="flex items-center justify-between text-xs text-[#525852] bg-[#F7F6F2] border border-[#DFDFD8] rounded-sm px-3 py-2">
              <span className="tabular-nums">{result.village} · {result.age}y · {t.genders[result.gender]}</span>
              <span className="font-medium text-[#1C1E1C]">{result.syncStatus === "synced" ? t.syncedPhc : t.savedLocal}</span>
            </div>

            {result.urgency === "red" && (
              <div className="space-y-2.5">
                <a href={`sms:+919999999999?body=${smsBody}`} className="flex items-center justify-center gap-2 w-full py-2.5 bg-[#B91C1C] hover:bg-[#991B1B] text-white text-sm font-semibold rounded-md transition-colors">
                  <MessageSquare className="w-4 h-4" strokeWidth={1.75} />{t.smsBtn}
                </a>
                <a href="tel:108" className="flex items-center justify-center gap-2 w-full py-2.5 bg-white border border-[#B91C1C] text-[#B91C1C] hover:bg-[#FEF2F2] text-sm font-semibold rounded-md transition-colors">
                  <PhoneCall className="w-4 h-4" strokeWidth={1.75} />{t.callBtn}
                </a>
              </div>
            )}

            <button type="button" onClick={() => { setSelected([]); setResult(null); setError(""); }}
              className="flex items-center justify-center gap-2 w-full py-2.5 bg-white border border-[#DFDFD8] hover:border-[#525852] text-[#1C1E1C] text-sm font-medium rounded-md transition-colors">
              <RotateCcw className="w-4 h-4" strokeWidth={1.75} />{t.resetBtn}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
