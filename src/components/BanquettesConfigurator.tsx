import { useEffect, useRef, useState, type FormEvent } from 'react';
import { X, Info, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

type Variant = 'interieur' | 'exterieur';

const TYPES = [
  { k: 'assise', name: 'Assise ou dossier' },
  { k: 'deco', name: 'Coussin décoratif' },
  { k: 'housse', name: 'Housse seulement' },
];

const FORMES = [
  { k: 'carre', name: 'Carré / rectangulaire' },
  { k: 'rond', name: 'Rond' },
  { k: 'specifique', name: 'Spécifique' },
  { k: 'trapeze', name: 'Trapèze' },
];

const SHAPE_ICONS: Record<string, string> = {
  carre: "<svg viewBox=\"0 0 240 200\" width=\"90%\" height=\"90%\" aria-hidden=\"true\"><g stroke=\"#7B514A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><path d=\"M34 112 L60 70 H206 L186 112 Z\" fill=\"#FBF9F5\"></path><path d=\"M34 112 H186 V136 H34 Z\" fill=\"#EDE6DE\"></path><path d=\"M186 112 L206 70 V94 L186 136 Z\" fill=\"#E3D8CC\"></path></g></svg>",
  rond: "<svg viewBox=\"0 0 240 200\" width=\"90%\" height=\"90%\" aria-hidden=\"true\"><g stroke=\"#7B514A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><path d=\"M28 98 V122 A92 30 0 0 0 212 122 V98\" fill=\"#EDE6DE\"></path><ellipse cx=\"120\" cy=\"98\" rx=\"92\" ry=\"30\" fill=\"#FBF9F5\"></ellipse></g></svg>",
  specifique: "<svg viewBox=\"0 0 240 200\" width=\"90%\" height=\"90%\" aria-hidden=\"true\"><g stroke=\"#7B514A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><path d=\"M30 112 L36 92 L120 66 H168 L210 100 L198 112 Z\" fill=\"#FBF9F5\"></path><path d=\"M30 112 H198 V136 H30 Z\" fill=\"#EDE6DE\"></path><path d=\"M198 112 L210 100 V124 L198 136 Z\" fill=\"#E3D8CC\"></path></g></svg>",
  trapeze: "<svg viewBox=\"0 0 240 200\" width=\"90%\" height=\"90%\" aria-hidden=\"true\"><g stroke=\"#7B514A\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><path d=\"M24 112 L76 64 H164 L216 112 Z\" fill=\"#FBF9F5\"></path><path d=\"M24 112 H216 V136 H24 Z\" fill=\"#EDE6DE\"></path></g></svg>",
};

const GARNISSAGES = [
  { k: 'plume', name: 'Plume' },
  { k: 'flocons', name: 'Flocons de mousse' },
];

const PASSEPOILS = [
  { k: 'aucun', name: 'Sans passepoil', img: 'banquette-passepoil-sans.jpg', alt: 'Arête de banquette sans passepoil' },
  { k: 'simple', name: 'Passepoil simple', img: 'banquette-passepoil-simple.jpg', alt: 'Arête de banquette avec passepoil simple' },
  { k: 'double', name: 'Passepoil double', img: 'banquette-passepoil-double.jpg', alt: 'Banquette avec passepoil en haut et en bas' },
];

const TISSUS = [
  { k: 'uni', name: 'Uni' },
  { k: 'fauxuni', name: 'Faux uni' },
  { k: 'motif', name: 'À motif' },
];

const TONES = [
  { id: 'naturel', name: 'Tons naturels', word: 'tons naturels', bg: 'conic-gradient(#FFFFFF 0 33%, #EFE8DA 0 66%, #C6AD8A 0)' },
  { id: 'pastel', name: 'Tons pastels', word: 'tons pastels', bg: 'conic-gradient(#D6B2A7 0 33%, #A9B39B 0 66%, #A7B4BD 0)' },
  { id: 'vif', name: 'Tons vifs', word: 'tons vifs', bg: 'conic-gradient(#B4552F 0 25%, #D19A2A 0 50%, #4F7A52 0 75%, #2F5D8A 0)' },
  { id: 'fonce', name: 'Tons foncés', word: 'tons foncés', bg: 'conic-gradient(#3D2314 0 33%, #2B3442 0 66%, #4A4A48 0)' },
];

const VARIANT_CONFIG: Record<Variant, {
  title: string;
  photo: string;
  photoAlt: string;
  tissuLabel: string;
  messageHeader: string;
  target: string;
}> = {
  interieur: {
    title: 'Votre banquette sur mesure',
    photo: 'naunces-189.jpg',
    photoAlt: 'Banquette sur mesure en tissu chiné, coussins à passepoil et à franges',
    tissuLabel: 'Tissu',
    messageHeader: 'Demande depuis la page Banquettes & coussins',
    target: 'nuances-banquettes-target',
  },
  exterieur: {
    title: 'Votre banquette d’extérieur sur mesure',
    photo: 'config-banquette-exterieur.jpg',
    photoAlt: 'Banquette d’extérieur maçonnée sur une terrasse, assise écrue à passepoil et coussin bleu',
    tissuLabel: 'Tissu d’extérieur',
    messageHeader: 'Demande depuis la page Banquettes d’extérieur',
    target: 'nuances-exterieur-target',
  },
};

const LABEL = "font-['MaisonNeue'] font-bold text-[10px] tracking-[2px] uppercase text-[var(--moka)]";
const BTN_DARK =
  "w-full font-['MaisonNeue'] font-bold text-[12px] tracking-[2.5px] uppercase text-[var(--linen)] bg-[var(--moka)] border-none py-4 px-6 cursor-pointer transition-colors hover:bg-[var(--charcoal)] disabled:opacity-60";
const FIELD =
  "w-full border border-[var(--pale)] bg-white px-4 py-3 font-['MaisonNeue'] font-light text-[14px] text-[var(--charcoal)] focus:outline-none focus:border-[var(--primary)]";
const FIELD_LABEL = "block font-['MaisonNeue'] font-light text-[10px] tracking-[2px] uppercase text-[var(--warm)] mb-2";

type SubmitState = 'idle' | 'loading' | 'success' | 'error';

function AppointmentModal({ summary, variant, onClose }: { summary: string; variant: Variant; onClose: () => void }) {
  const [rdv, setRdv] = useState('');
  const pendingIdRef = useRef<string | null>(null);
  const timeoutRef = useRef<number | null>(null);
  const [state, setState] = useState<SubmitState>('idle');
  const [error, setError] = useState('');
  const config = VARIANT_CONFIG[variant];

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
    config.messageHeader + "\n" +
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
    postForm.target = config.target;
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
  name={config.target}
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
              <p className={`${LABEL} m-0 mb-1.5`}>{config.title}</p>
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

export default function BanquettesConfigurator({ variant }: { variant: Variant }) {
  const [type, setType] = useState('assise');
  const [forme, setForme] = useState('carre');
  const [densite, setDensite] = useState(45);
  const [garnissage, setGarnissage] = useState('plume');
  const [passepoil, setPassepoil] = useState('simple');
  const [tissu, setTissu] = useState('uni');
  const [tone, setTone] = useState('naturel');
  const [open, setOpen] = useState(false);

  const config = VARIANT_CONFIG[variant];

  const typeObj = TYPES.find((t) => t.k === type)!;
  const formeObj = FORMES.find((f) => f.k === forme)!;
  const garnissageObj = GARNISSAGES.find((g) => g.k === garnissage)!;
  const passepoilObj = PASSEPOILS.find((p) => p.k === passepoil)!;
  const tissuObj = TISSUS.find((t) => t.k === tissu)!;
  const toneObj = TONES.find((t) => t.id === tone) ?? TONES[0];

  const isAssise = type === 'assise';
  const isDeco = type === 'deco';
  const isHousse = type === 'housse';

  const rows: Row[] = (() => {
    const r: Row[] = [];
    r.push({ label: 'Type', value: typeObj.name, key: 'type' });
    r.push({ label: 'Forme', value: formeObj.name, key: 'forme' });
    if (isAssise) {
      r.push({ label: 'Densité de la mousse', value: `${densite} kg/m³`, summaryValue: `Densité ${densite} kg/m³`, key: 'densite' });
    }
    if (isDeco) {
      r.push({ label: 'Garnissage', value: garnissageObj.name, key: 'garnissage' });
    }
    r.push({ label: 'Passepoil', value: passepoilObj.name, key: 'passepoil' });
    r.push({ label: config.tissuLabel, value: `${tissuObj.name}, ${toneObj.word}`, key: 'tissu' });
    return r;
  })();

  const summary = rows.map((r) => r.summaryValue ?? r.value).join(' · ');

  const typeRow = (
    <div className="flex flex-wrap gap-2">
      {TYPES.map((t) => {
        const on = type === t.k;
        return (
          <button
            key={t.k}
            type="button"
            aria-pressed={on}
            onClick={() => setType(t.k)}
            className={`min-h-[40px] px-4 font-['MaisonNeue'] font-light text-[13px] cursor-pointer border transition-colors ${on ? 'bg-[#A0716B] border-[#A0716B] text-white' : 'bg-white border-[#D9CFC4] text-[var(--moka)]'}`}
          >
            {t.name}
          </button>
        );
      })}
    </div>
  );

  const formeRow = (
    <div className="flex flex-wrap gap-2">
      {FORMES.map((f) => {
        const on = forme === f.k;
        return (
          <button
            key={f.k}
            type="button"
            aria-pressed={on}
            aria-label={f.name}
            title={f.name}
            onClick={() => setForme(f.k)}
            className="flex flex-col gap-[5px] p-0 bg-transparent border-none cursor-pointer"
          >
            <span className="w-24 h-20 bg-[#EFEAE3] flex items-center justify-center overflow-hidden" dangerouslySetInnerHTML={{ __html: SHAPE_ICONS[f.k] }} />
            <span className={`block h-[2px] ${on ? 'bg-[#A0716B]' : 'bg-transparent'}`} />
          </button>
        );
      })}
    </div>
  );

  const densiteSlider = (
    <div className="min-h-[40px] flex flex-col justify-center gap-1.5 max-w-[360px] w-full">
      <input
        type="range"
        min={35}
        max={60}
        step={5}
        value={densite}
        aria-label="Densité de la mousse en kg/m³"
        onChange={(e) => setDensite(Number(e.target.value))}
        className="w-full cursor-pointer accent-[#A0716B]"
      />
      <div className="flex justify-between font-['MaisonNeue'] font-light text-[11px] text-[var(--warm)]">
        <span>Plus souple</span>
        <span>Plus ferme</span>
      </div>
    </div>
  );

  const garnissageRow = (
    <div className="flex flex-wrap gap-2">
      {GARNISSAGES.map((g) => {
        const on = garnissage === g.k;
        return (
          <button
            key={g.k}
            type="button"
            aria-pressed={on}
            onClick={() => setGarnissage(g.k)}
            className={`min-h-[40px] px-4 font-['MaisonNeue'] font-light text-[13px] cursor-pointer border transition-colors ${on ? 'bg-[#A0716B] border-[#A0716B] text-white' : 'bg-white border-[#D9CFC4] text-[var(--moka)]'}`}
          >
            {g.name}
          </button>
        );
      })}
    </div>
  );

  const passepoilRow = (
    <div className="flex flex-wrap gap-2">
      {PASSEPOILS.map((p) => {
        const on = passepoil === p.k;
        return (
          <button
            key={p.k}
            type="button"
            aria-pressed={on}
            aria-label={p.name}
            title={p.name}
            onClick={() => setPassepoil(p.k)}
            className="flex flex-col gap-[5px] p-0 bg-transparent border-none cursor-pointer"
          >
            <span className="w-24 h-20 bg-[#EFEAE3] flex items-center justify-center overflow-hidden">
              <img src={`${import.meta.env.BASE_URL}${p.img}`} alt={p.alt} className="w-full h-full object-cover" loading="lazy" />
            </span>
            <span className={`block h-[2px] ${on ? 'bg-[#A0716B]' : 'bg-transparent'}`} />
          </button>
        );
      })}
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

  const densitePlaceholder = (
    <div className="invisible" aria-hidden="true">
      <div className="flex flex-col gap-2.5">
        <p className="m-0 font-['MaisonNeue'] font-light text-[13px] text-[var(--moka)]">
          <span className={LABEL}>Densité de la mousse :</span> {densite} kg/m³
        </p>
        <div className="min-h-[40px] flex flex-col justify-center gap-1.5 max-w-[360px] w-full">
          <input type="range" min={35} max={60} step={5} value={densite} disabled tabIndex={-1} aria-hidden="true" className="w-full cursor-pointer accent-[#A0716B]" />
          <div className="flex justify-between font-['MaisonNeue'] font-light text-[11px] text-[var(--warm)]">
            <span>Plus souple</span>
            <span>Plus ferme</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSection = (row: Row) => {
    if (row.key === 'type') return typeRow;
    if (row.key === 'forme') return formeRow;
    if (row.key === 'densite') return densiteSlider;
    if (row.key === 'garnissage') return garnissageRow;
    if (row.key === 'passepoil') return passepoilRow;
    if (row.key === 'tissu') return tissuRow;
    return null;
  };

  const card = (
    <div className="bg-white px-4 pt-6 pb-[22px] md:px-10 md:pt-9 md:pb-[30px] flex flex-col">
      <h2 className="font-['FreeSerif'] font-black text-[26px] md:text-[32px] text-[var(--moka)] leading-[1.15] m-0 mb-[18px]">
        {config.title}
      </h2>

      {rows.map((row) => (
        <div key={row.key} className="py-3.5 md:py-4 border-t border-[#EDE6DE] flex flex-col gap-2.5">
          <p className="m-0 font-['MaisonNeue'] font-light text-[13px] text-[var(--moka)]">
            <span className={LABEL}>{row.label} :</span> {row.value}
          </p>
          {renderSection(row)}
        </div>
      ))}

      {isHousse && (
        <div className="py-3.5 md:py-4 border-t border-[#EDE6DE]">
          {densitePlaceholder}
        </div>
      )}

      <p className="m-0 border-t border-[#EDE6DE] py-3.5 font-['MaisonNeue'] font-light text-[13px] text-[var(--warm)]">
        Toutes nos housses sont déhoussables, et se ferment avec une fermeture zip.
      </p>

      <div className="border-t border-[#EDE6DE] pt-[18px]">
        <div className="bg-[var(--linen)] px-4 py-[18px] md:px-6 md:py-5 mb-[18px]">
          <p className={`${LABEL} m-0 mb-1.5`}>Récapitulatif de votre sélection</p>
          <p className="m-0 min-h-[6.4em] md:min-h-[3.2em] leading-[1.6] font-['MaisonNeue'] font-light text-[14px] text-[var(--moka)]">{summary}</p>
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
          src={`${import.meta.env.BASE_URL}${config.photo}`}
          alt={config.photoAlt}
          className="hidden md:block w-full h-full min-h-[420px] object-cover"
          loading="lazy"
        />
        {card}
      </div>
      {open && <AppointmentModal summary={summary} variant={variant} onClose={() => setOpen(false)} />}
    </section>
  );
}
