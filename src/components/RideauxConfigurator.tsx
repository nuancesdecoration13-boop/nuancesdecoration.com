import { useEffect, useRef, useState, type FormEvent } from 'react';
import { X, Info, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

type SupportId = 'rail' | 'tringle';

const SUPPORTS: { k: SupportId; name: string }[] = [
  { k: 'rail', name: 'Rail' },
  { k: 'tringle', name: 'Tringle' },
];

const SUPPORT_COLORS: Record<SupportId, { id: string; name: string; hex: string }[]> = {
  rail: [
    { id: 'blanc', name: 'Blanc', hex: '#F4F2EE' },
    { id: 'gris', name: 'Gris', hex: '#A3A4A6' },
    { id: 'noir', name: 'Noir', hex: '#1D1D1B' },
    { id: 'taupe', name: 'Taupe', hex: '#81796B' },
    { id: 'antique', name: 'Antique', hex: '#544B41' },
  ],
  tringle: [
    { id: 'noir', name: 'Noir', hex: '#1D1D1B' },
    { id: 'blanc', name: 'Blanc', hex: '#F4F2EE' },
    { id: 'laiton', name: 'Laiton', hex: '#B89A5A' },
    { id: 'nickel', name: 'Nickel satiné', hex: '#B9B7B1' },
    { id: 'bronze', name: 'Bronze', hex: '#6E5440' },
  ],
};

const TETES: { k: string; name: string; supports: SupportId[] }[] = [
  { k: 'wave', name: 'Wave', supports: ['rail'] },
  { k: 'oeillets', name: 'Œillets', supports: ['tringle'] },
  { k: 'passants', name: 'Passants', supports: ['tringle'] },
  { k: 'pattes', name: 'Pattes', supports: ['tringle'] },
  { k: 'coulisse', name: 'Coulisse', supports: ['tringle'] },
  { k: 'plices', name: 'Pinces', supports: ['tringle'] },
  { k: 'flamands', name: 'Plis flamands', supports: ['rail', 'tringle'] },
  { k: 'fronceur', name: 'Galon fronceur', supports: ['rail', 'tringle'] },
];

const TISSUS: { k: string; name: string }[] = [
  { k: 'tamisant', name: 'Tamisant' },
  { k: 'obscurcissant', name: 'Obscurcissant' },
  { k: 'occultant', name: 'Occultant' },
  { k: 'thermique', name: 'Thermique' },
];

const TONES = [
  { id: 'naturel', name: 'Tons naturels', word: 'tons naturels', bg: 'conic-gradient(#FFFFFF 0 33%, #EFE8DA 0 66%, #C6AD8A 0)' },
  { id: 'pastel', name: 'Tons pastels', word: 'tons pastels', bg: 'conic-gradient(#D6B2A7 0 33%, #A9B39B 0 66%, #A7B4BD 0)' },
  { id: 'vif', name: 'Tons vifs', word: 'tons vifs', bg: 'conic-gradient(#B4552F 0 25%, #D19A2A 0 50%, #4F7A52 0 75%, #2F5D8A 0)' },
  { id: 'fonce', name: 'Tons foncés', word: 'tons foncés', bg: 'conic-gradient(#3D2314 0 33%, #2B3442 0 66%, #4A4A48 0)' },
];

const TOMBES: { k: string; name: string }[] = [
  { k: 'suspendu', name: 'Suspendu' },
  { k: 'ras', name: 'À ras' },
  { k: 'casse', name: 'Cassé' },
];

const compatibleTetes = (support: SupportId) => TETES.filter((t) => t.supports.includes(support));

const LABEL = "font-['MaisonNeue'] font-bold text-[10px] tracking-[2px] uppercase text-[var(--moka)]";
const BTN_DARK =
  "w-full font-['MaisonNeue'] font-bold text-[12px] tracking-[2.5px] uppercase text-[var(--linen)] bg-[var(--moka)] border-none py-4 px-6 cursor-pointer transition-colors hover:bg-[var(--charcoal)] disabled:opacity-60";
const FIELD =
  "w-full border border-[var(--pale)] bg-white px-4 py-3 font-['MaisonNeue'] font-light text-[14px] text-[var(--charcoal)] focus:outline-none focus:border-[var(--primary)]";
const FIELD_LABEL = "block font-['MaisonNeue'] font-light text-[10px] tracking-[2px] uppercase text-[var(--warm)] mb-2";

type SubmitState = 'idle' | 'loading' | 'success' | 'error';

function AppointmentModal({ summary, onClose }: { summary: string; onClose: () => void }) {
  const [rdv, setRdv] = useState('');
  const pendingIdRef = useRef<string | null>(null);
  const timeoutRef = useRef<number | null>(null);
  const [state, setState] = useState<SubmitState>('idle');
  const [error, setError] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);


useEffect(() => {
  const handleMessage = (event: MessageEvent) => {
    const origineValide =
      event.origin === "https://script.google.com" ||
      /^https:\/\/([a-z0-9-]+\.)*googleusercontent\.com$/i.test(
        event.origin
      );

    if (!origineValide) return;

    const data = event.data;

    if (
      data?.type !== "nuances-contact-result" ||
      !pendingIdRef.current ||
      data.requestId !== pendingIdRef.current
    ) {
      return;
    }

    pendingIdRef.current = null;

    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    if (data.success === true) {
      setState("success");
    } else {
      setState("error");
      setError(
        "L'envoi a échoué. Veuillez réessayer."
      );
    }
  };

  window.addEventListener("message", handleMessage);

  return () => {
    window.removeEventListener("message", handleMessage);

    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
  };
}, []);



const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  if (pendingIdRef.current) return;

  if (!rdv) {
    setState("error");
    setError(
      "Choisissez un type de rendez-vous : au showroom ou à domicile."
    );
    return;
  }

  setState("loading");
  setError("");

  const formData = new FormData(e.currentTarget);

  const details = String(formData.get("message") || "").trim();

  const message =
    "Demande depuis la page Rideaux\n" +
    "Sélection : " + summary + "\n\n" +
    (details || "Pas de précision ajoutée.");

  formData.set(
    "appointment_type",
    rdv === "domicile" ? "À domicile" : "Au showroom"
  );

  formData.set("message", message);

  const requestId = crypto.randomUUID();
  formData.set("request_id", requestId);
  pendingIdRef.current = requestId;

  try {
    const postForm = document.createElement("form");

    postForm.method = "POST";
    postForm.action =
    "https://script.google.com/macros/s/AKfycbw201Tew-7x9Dz7aJuwfISTcPxhc3lGhm71VovfTwjfWavYOilyiTw-xPMk7H-kwzmJ/exec";
    postForm.target = "nuances-rideaux-target";
    postForm.style.display = "none";

    formData.forEach((value, key) => {
      if (typeof value !== "string") return;

      const input = document.createElement("input");
      input.type = "hidden";
      input.name = key;
      input.value = value;

      postForm.appendChild(input);
    });

    document.body.appendChild(postForm);

    try {
      postForm.submit();
    } finally {
      postForm.remove();
    }

    timeoutRef.current = window.setTimeout(() => {
      if (pendingIdRef.current !== requestId) return;

      pendingIdRef.current = null;
      setState("error");
      setError(
        "Confirmation indisponible. Vérifiez votre boîte Gmail " +
        "avant de réessayer pour éviter un doublon."
      );
    }, 30000);

  } catch {
    pendingIdRef.current = null;
    setState("error");
    setError(
      "Impossible de lancer l'envoi. Veuillez réessayer."
    );
  }
};


  return (
    <div className="fixed inset-0 z-[200] bg-black/45 flex items-start justify-center p-3 md:p-10 overflow-y-auto" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="rdv-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[560px] bg-white px-5 pt-8 pb-6 md:px-11 md:pt-11 md:pb-9"
      >

<button type="button" aria-label="Fermer" onClick={onClose} className="absolute top-2 right-2 w-11 h-11 flex items-center justify-center bg-transparent border-none cursor-pointer text-[var(--moka)]">
  <X size={18} />
</button>

<iframe
  name="nuances-rideaux-target"
  title="Confirmation de l'envoi"
  className="hidden"
  aria-hidden="true"
  tabIndex={-1}
/>

{state === 'success' ? (

          <div className="flex flex-col items-center text-center gap-3.5 pt-6 pb-2">
            <CheckCircle2 size={40} strokeWidth={1.4} className="text-[var(--primary)]" />
            <h2 className="font-['FreeSerif'] font-black text-[28px] text-[var(--moka)] leading-[1.15] m-0">Demande envoyée</h2>
            <p className="font-['MaisonNeue'] font-light text-[13px] text-[var(--warm)] leading-[1.7] max-w-[380px] m-0">
              Merci. Nous avons bien reçu votre demande et votre sélection, nous vous recontactons pour fixer le rendez-vous.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-2 font-['MaisonNeue'] font-bold text-[10px] tracking-[2.5px] uppercase text-[var(--moka)] bg-transparent border border-[var(--moka)] py-3.5 px-7 cursor-pointer transition-colors hover:bg-[var(--moka)] hover:text-[var(--linen)]"
            >
              Fermer
            </button>
          </div>
        ) : (
          <>
            <h2 id="rdv-title" className="font-['FreeSerif'] font-black text-[26px] md:text-[30px] text-[var(--moka)] leading-[1.15] m-0">
              Prendre rendez-vous
            </h2>
            <p className="font-['MaisonNeue'] font-light text-[13px] text-[var(--warm)] leading-[1.7] mt-2 mb-5">
              Laissez-nous vos coordonnées, nous vous rappelons pour fixer le rendez-vous.
            </p>
            <div className="bg-[var(--linen)] px-5 py-4 mb-6">
              <p className={`${LABEL} m-0 mb-1.5`}>Votre rideau sur mesure</p>
              <p className="font-['MaisonNeue'] font-light text-[14px] text-[var(--moka)] m-0">{summary}</p>

            </div>

            {state === 'error' && (
              <div className="flex gap-3 bg-red-50 border border-red-200 px-4 py-3 mb-5">
                <AlertCircle size={18} className="text-red-600 flex-shrink-0 mt-[2px]" />
                <p className="font-['MaisonNeue'] font-light text-[13px] text-red-800 leading-[1.6] m-0">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-[18px]">

            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute left-[-10000px]"
            />

              <div>
                <label htmlFor="rdv-name" className={FIELD_LABEL}>Nom complet</label>
                <input id="rdv-name" type="text" name="name" required placeholder="Jean Dupont" disabled={state === 'loading'} className={FIELD} />
              </div>
              <div>
                <label htmlFor="rdv-email" className={FIELD_LABEL}>Email</label>
                <input id="rdv-email" type="email" name="email" required placeholder="jean.dupont@email.com" disabled={state === 'loading'} className={FIELD} />
              </div>
              <div>
                <label htmlFor="rdv-phone" className={FIELD_LABEL}>Téléphone</label>
                <input id="rdv-phone" type="tel" name="phone" required placeholder="06 12 34 56 78" disabled={state === 'loading'} className={FIELD} />
              </div>
              <div>
                <span className={FIELD_LABEL}>Type de rendez-vous</span>
                <div role="group" aria-label="Type de rendez-vous" className="grid grid-cols-2 gap-2">
                  {[['showroom', 'Au showroom'], ['domicile', 'À domicile']].map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={rdv === id}
                      onClick={() => setRdv(id)}
                      className={`min-h-[44px] font-['MaisonNeue'] font-light text-[13px] cursor-pointer border transition-colors ${
                        rdv === id ? 'bg-[#A0716B] border-[#A0716B] text-white' : 'bg-white border-[var(--pale)] text-[var(--moka)]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                {rdv === 'domicile' && (
                  <div className="mt-3 flex gap-3 bg-[var(--grege-p)] border border-[var(--pale)] px-4 py-3">
                    <Info size={16} className="text-[var(--primary)] flex-shrink-0 mt-[2px]" />
                    <p className="font-['MaisonNeue'] font-light text-[13px] text-[var(--warm)] leading-[1.7] m-0">
                      Le déplacement à domicile est un service payant. Des frais de déplacement vous seront communiqués lors de la confirmation de votre rendez-vous.
                    </p>
                  </div>
                )}
              </div>
              <div>
                <label htmlFor="rdv-message" className={FIELD_LABEL}>Précisions (facultatif)</label>
                <textarea
                  id="rdv-message"
                  name="message"
                  rows={3}
                  placeholder="Nombre de fenêtres, dimensions approximatives, délai souhaité…"
                  disabled={state === 'loading'}
                  className={`${FIELD} resize-y`}
                />
              </div>
              <button type="submit" disabled={state === 'loading'} className={`${BTN_DARK} flex items-center justify-center gap-2`}>
                {state === 'loading' ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Envoi en cours...
                  </>
                ) : (
                  'Envoyer ma demande'
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

type Row = { label: string; value: string; key: string; summaryValue?: string };

export default function RideauxConfigurator() {
  const [support, setSupport] = useState<SupportId>('rail');
  const [color, setColor] = useState('noir');
  const [tete, setTete] = useState('wave');
  const [tissu, setTissu] = useState('tamisant');
  const [tone, setTone] = useState('naturel');
  const [tombe, setTombe] = useState('ras');
  const [open, setOpen] = useState(false);

  const supportObj = SUPPORTS.find((s) => s.k === support) ?? SUPPORTS[0];
  const supportColors = SUPPORT_COLORS[support];
  const colorObj = supportColors.find((c) => c.id === color) ?? supportColors[0];
  const toneObj = TONES.find((t) => t.id === tone) ?? TONES[0];
  const teteObj = TETES.find((t) => t.k === tete) ?? compatibleTetes(support)[0];

  const changeSupport = (next: SupportId) => {
    if (next === support) return;
    setSupport(next);
    const nextColors = SUPPORT_COLORS[next];
    setColor(nextColors.some((c) => c.id === color) ? color : nextColors[0].id);
    const nextCompatible = compatibleTetes(next);
    if (!nextCompatible.some((t) => t.k === tete)) {
      setTete(nextCompatible[0].k);
    }
  };

  const rows: Row[] = [
    { label: 'Tringlerie', value: `${supportObj.name} ${colorObj.name.toLowerCase()}`, key: 'support' },
    { label: 'Tête de rideau', value: teteObj.name, key: 'tete' },
    { label: 'Tissu', value: `${TISSUS.find((t) => t.k === tissu)!.name}, ${toneObj.word}`, key: 'tissu' },
    { label: 'Tombé au sol', value: TOMBES.find((t) => t.k === tombe)!.name, key: 'tombe' },
  ];

  const summary = rows.map((r) => r.summaryValue ?? r.value).join(' · ');

  const supportRow = (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-2.5">
      <div className="flex flex-wrap gap-2">
        {SUPPORTS.map((s) => {
          const on = support === s.k;
          return (
            <button
              key={s.k}
              type="button"
              aria-pressed={on}
              onClick={() => changeSupport(s.k)}
              className={`min-h-[40px] px-4 font-['MaisonNeue'] font-light text-[13px] cursor-pointer border transition-colors ${on ? 'bg-[#A0716B] border-[#A0716B] text-white' : 'bg-white border-[#D9CFC4] text-[var(--moka)]'}`}
            >
              {s.name}
            </button>
          );
        })}
      </div>
      <span aria-hidden="true" className="w-px h-7 bg-[#D9CFC4] mx-1.5" />
      <div role="group" aria-label="Coloris du support" className="flex items-center gap-0.5">
        {supportColors.map((c) => {
          const on = c.id === colorObj.id;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={on}
              aria-label={`Coloris ${c.name}`}
              title={c.name}
              onClick={() => setColor(c.id)}
              className="w-8 h-8 p-[3px] bg-transparent rounded-full cursor-pointer"
              style={{ border: `1.5px solid ${on ? '#A0716B' : 'transparent'}` }}
            >
              <span className="block w-full h-full rounded-full border border-[#D9CFC4]" style={{ background: c.hex }} />
            </button>
          );
        })}
      </div>
    </div>
  );

  const teteOptions = [
    ...compatibleTetes(support),
    ...TETES.filter((t) => !t.supports.includes(support)),
  ];

  const teteRow = (
    <div className="relative inline-flex">
      <select
        aria-label="Tête de rideau"
        value={teteObj.k}
        onChange={(e) => setTete(e.target.value)}
        className="appearance-none min-h-[40px] min-w-[200px] pl-4 pr-10 font-['MaisonNeue'] font-light text-[13px] text-[var(--moka)] bg-white border border-[#D9CFC4] rounded-none cursor-pointer"
      >
        {teteOptions.map((t) => {
          const compatible = t.supports.includes(support);
          const supportName = SUPPORTS.find((s) => s.k === t.supports[0])!.name.toLowerCase();
          return (
            <option key={t.k} value={t.k} disabled={!compatible}>
              {compatible ? t.name : `${t.name} · sur ${supportName} uniquement`}
            </option>
          );
        })}
      </select>
      <svg viewBox="0 0 12 8" width="12" height="8" aria-hidden="true" className="absolute right-[15px] top-1/2 -mt-1 pointer-events-none">
        <path d="M1 1.5 L6 6.5 L11 1.5" fill="none" stroke="#3D2314" strokeWidth="1.4" />
      </svg>
    </div>
  );

  const tissuRow = (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-2.5">
      <div className="relative inline-flex">
        <select
          aria-label="Type de tissu"
          value={tissu}
          onChange={(e) => setTissu(e.target.value)}
          className="appearance-none min-h-[40px] min-w-[170px] pl-4 pr-10 font-['MaisonNeue'] font-light text-[13px] text-[var(--moka)] bg-white border border-[#D9CFC4] rounded-none cursor-pointer"
        >
          {TISSUS.map((t) => (
            <option key={t.k} value={t.k}>{t.name}</option>
          ))}
        </select>
        <svg viewBox="0 0 12 8" width="12" height="8" aria-hidden="true" className="absolute right-[15px] top-1/2 -mt-1 pointer-events-none">
          <path d="M1 1.5 L6 6.5 L11 1.5" fill="none" stroke="#3D2314" strokeWidth="1.4" />
        </svg>
      </div>
      <span aria-hidden="true" className="w-px h-10 bg-[#D9CFC4] mx-1.5" />
      <div role="group" aria-label="Couleur du tissu" className="flex flex-col gap-0.5">
        <span aria-live="polite" className="font-['MaisonNeue'] font-light text-[12px] leading-[1.2] text-[#7B514A] pl-1">{toneObj.name}</span>
        <div className="flex items-center gap-0.5">
          {TONES.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={t.id === tone}
              aria-label={t.name}
              title={t.name}
              onClick={() => setTone(t.id)}
              className="w-[34px] h-[34px] p-[3px] bg-transparent rounded-full cursor-pointer"
              style={{ border: `1.5px solid ${t.id === tone ? '#A0716B' : 'transparent'}` }}
            >
              <span className="block w-full h-full rounded-full border border-[#D9CFC4]" style={{ background: t.bg }} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const tombeRow = (
    <div className="flex flex-wrap gap-2">
      {TOMBES.map((t) => {
        const on = tombe === t.k;
        return (
          <button
            key={t.k}
            type="button"
            aria-pressed={on}
            onClick={() => setTombe(t.k)}
            className={`min-h-[40px] px-4 font-['MaisonNeue'] font-light text-[13px] cursor-pointer border transition-colors ${on ? 'bg-[#A0716B] border-[#A0716B] text-white' : 'bg-white border-[#D9CFC4] text-[var(--moka)]'}`}
          >
            {t.name}
          </button>
        );
      })}
    </div>
  );

  const renderSection = (row: Row) => {
    if (row.key === 'support') return supportRow;
    if (row.key === 'tete') return teteRow;
    if (row.key === 'tissu') return tissuRow;
    if (row.key === 'tombe') return tombeRow;
    return null;
  };

  const card = (
    <div className="bg-white px-4 pt-6 pb-[22px] md:px-10 md:pt-9 md:pb-[30px] flex flex-col">
      <h2 className="font-['FreeSerif'] font-black text-[26px] md:text-[32px] text-[var(--moka)] leading-[1.15] m-0 mb-[18px]">
        Votre rideau sur mesure
      </h2>

      {rows.map((row) => (
        <div key={row.key} className="py-3.5 md:py-4 border-t border-[#EDE6DE] flex flex-col gap-2.5">
          <p className="m-0 font-['MaisonNeue'] font-light text-[13px] text-[var(--moka)]">
            <span className={LABEL}>{row.label} :</span> {row.value}
          </p>
          {renderSection(row)}
        </div>
      ))}

      <div className="border-t border-[#EDE6DE] pt-[18px]">
        <div className="bg-[var(--linen)] px-4 py-[18px] md:px-6 md:py-5 mb-[18px]">
          <p className={`${LABEL} m-0 mb-1.5`}>Récapitulatif de votre sélection</p>
          <p className="m-0 font-['MaisonNeue'] font-light text-[14px] text-[var(--moka)]">{summary}</p>
        </div>
        <button type="button" aria-haspopup="dialog" onClick={() => setOpen(true)} className={BTN_DARK}>
          Prendre rendez-vous
        </button>
        <div className="hidden md:grid grid-cols-3 mt-4 text-center font-['MaisonNeue'] font-light text-[11px] md:text-[13px] leading-[1.4] text-[var(--moka)]">
          <span className="px-1.5 py-0.5">Conseils à domicile</span>
          <span className="px-1.5 py-0.5 border-x border-[#D9CFC4]">Prise de mesures</span>
          <span className="px-1.5 py-0.5">Confection et pose</span>
        </div>
      </div>
    </div>
  );

  return (
    <section className="bg-white md:bg-[var(--linen)] px-0 pt-2 pb-0 md:px-12 md:pt-14 md:pb-16">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 items-stretch">
        <img
          src={`${import.meta.env.BASE_URL}pose-installation.jpg`}
          alt="Pose d’un rideau en lin sur mesure dans une cuisine ouverte sur le jardin"
          className="hidden md:block w-full h-full min-h-[420px] object-cover"
          loading="lazy"
        />
        {card}
      </div>
      {open && <AppointmentModal summary={summary} onClose={() => setOpen(false)} />}
    </section>
  );
}
