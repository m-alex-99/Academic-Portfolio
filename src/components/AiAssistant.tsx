import { useEffect, useMemo, useRef, useState } from 'react';
import { downloadGeneratedCv } from '../cv/downloadCv';
import { useContent } from '../data/store';
import { useAdmin } from '../admin';
import { useLang } from '../i18n';
import type { Localized } from '../i18n';
import type { Profile, SkillGroup, SoftSkill } from '../data/profile';

const STORAGE_KEY = import.meta.env.VITE_DATASET === 'sample' ? 'portfolio.sample.ai.v1' : 'portfolio.ai.v1';
const AI_TOGGLE_EVENT = 'portfolio:toggle-ai';

export function AiToggle() {
  const { isAdmin } = useAdmin();
  if (!isAdmin) return null;
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(AI_TOGGLE_EVENT))}
      title="Asistente de IA para personalizar el CV"
      className="mr-2 rounded border border-ink-700 px-2.5 py-1 font-mono text-sm text-slate-400 transition hover:border-signal hover:text-signal"
    >
      ✦
    </button>
  );
}

interface AiSettings {
  endpoint: string;
  model: string;
  apiKey: string;
}

const DEFAULTS: AiSettings = {
  endpoint: 'https://api.openai.com/v1/chat/completions',
  model: 'gpt-4o-mini',
  apiKey: '',
};

interface Proposal {
  technical: { group: Localized; items: string[] }[];
  soft: SoftSkill[];
}

interface Msg {
  role: 'user' | 'assistant';
  text: string;
  proposal?: Proposal;
  /** Skills the assistant found in the offer but that the profile does not support. */
  unsupported?: string[];
  /** Keys of proposed skills the user unchecked. */
  off?: string[];
  applied?: boolean;
}

/** Proposal minus the skills the user unchecked. */
function selectedProposal(m: Msg): Proposal | undefined {
  if (!m.proposal) return undefined;
  const off = new Set(m.off ?? []);
  return {
    technical: m.proposal.technical.map((t, k) => ({
      ...t,
      items: (t.items ?? []).filter((_, j) => !off.has(`t${k}:${j}`)),
    })),
    soft: m.proposal.soft.filter((_, k) => !off.has(`s${k}`)),
  };
}

const loadSettings = (): AiSettings => {
  try {
    return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') };
  } catch {
    return DEFAULTS;
  }
};

const SYSTEM = `Eres un asistente que personaliza el CV de una persona para una oferta de empleo.
Recibirás su perfil en JSON y, en el chat, descripciones de puestos.
Reglas:
- Propón SOLO habilidades técnicas o blandas que estén respaldadas por su formación, experiencia, proyectos o habilidades actuales. No inventes experiencia ni tecnologías que no domine.
- No repitas habilidades que ya existen.
- Primero identifica las habilidades que pide la oferta y clasifícalas: (a) ya las tiene → no las añadas; (b) no las tiene pero hay evidencia clara en su formación, experiencia o proyectos que justifica añadirlas → ponlas en "technical"/"soft"; (c) no están respaldadas por su perfil → NO las añadas y lístalas en "unsupported". Rechaza también cualquier habilidad absurda o ajena al ámbito profesional.
- Si la oferta pide algo que no encaja con su perfil, dilo con honestidad en "reply".
- Mantienes una "oferta" (descripción del puesto) que vas perfeccionando: cada mensaje del usuario puede aportar texto nuevo de la oferta o instrucciones. Devuelve en "offer" la versión mejorada y completa: concisa, estructurada, con responsabilidades y requisitos clave, integrando lo anterior sin perder datos.
- "technical" y "soft" deben ser el conjunto COMPLETO de habilidades a añadir para esta oferta (acumulado), no solo las novedades del último mensaje.
- Responde SIEMPRE con un único objeto JSON, sin texto fuera de él, con este formato:
{"reply":"explicación breve en español","offer":"descripción perfeccionada de la oferta","unsupported":["..."],"technical":[{"group":{"es":"...","en":"..."},"items":["..."]}],"soft":[{"title":{"es":"...","en":"..."},"description":{"es":"...","en":"..."}}]}
- En "technical", usa el nombre de un grupo existente cuando encaje; si no, crea uno nuevo.
- "technical" y "soft" pueden ser listas vacías.`;

const isLoc = (v: unknown): v is Localized =>
  !!v && typeof v === 'object' && typeof (v as Localized).es === 'string' && typeof (v as Localized).en === 'string';

/** Keeps only well-formed entries from untrusted model output. */
function sanitizeProposal(technical: unknown, soft: unknown): Proposal {
  const tech: Proposal['technical'] = [];
  if (Array.isArray(technical)) {
    for (const t of technical) {
      if (!t || typeof t !== 'object' || !isLoc((t as { group?: unknown }).group)) continue;
      const rawItems = (t as { items?: unknown }).items;
      if (!Array.isArray(rawItems)) continue;
      const items = rawItems.filter((x): x is string => typeof x === 'string' && x.trim() !== '');
      if (items.length) tech.push({ group: (t as { group: Localized }).group, items });
    }
  }
  const softOut: SoftSkill[] = [];
  if (Array.isArray(soft)) {
    for (const s of soft) {
      if (!s || typeof s !== 'object' || !isLoc((s as { title?: unknown }).title)) continue;
      const d = (s as { description?: unknown }).description;
      softOut.push({
        title: (s as { title: Localized }).title,
        description: isLoc(d) ? d : { es: '', en: '' },
      });
    }
  }
  return { technical: tech, soft: softOut };
}

function parseReply(raw: string): { reply: string; offer?: string; proposal?: Proposal; unsupported?: string[] } {
  const start = raw.indexOf('{');
  const end = raw.lastIndexOf('}');
  if (start < 0 || end <= start) return { reply: raw };
  try {
    const data = JSON.parse(raw.slice(start, end + 1));
    const { technical, soft } = sanitizeProposal(data.technical, data.soft);
    const hasAny = technical.length > 0 || soft.length > 0;
    const unsupported = Array.isArray(data.unsupported) ? data.unsupported.map(String) : [];
    return {
      reply: String(data.reply ?? ''),
      offer: typeof data.offer === 'string' && data.offer.trim() ? data.offer : undefined,
      proposal: hasAny ? { technical, soft } : undefined,
      unsupported: unsupported.length ? unsupported : undefined,
    };
  } catch {
    return { reply: raw };
  }
}

const norm = (s: string) => s.trim().toLowerCase();

/** Returns a copy of the profile with the proposed skills added (no duplicates). */
function mergeProposal(profile: Profile, proposal: Proposal): Profile {
  const skills: SkillGroup[] = profile.skills.map((g) => ({ ...g, items: [...g.items] }));
  for (const add of proposal.technical) {
    if (!add?.group || !Array.isArray(add.items)) continue;
    let target = skills.find((g) => norm(g.label.es) === norm(add.group.es ?? ''));
    if (!target) {
      target = { label: { es: add.group.es ?? '', en: add.group.en ?? add.group.es ?? '' }, items: [] };
      skills.push(target);
    }
    const known = new Set(target.items.map(norm));
    for (const it of add.items) {
      if (known.has(norm(it))) continue;
      known.add(norm(it));
      target.items.push(it);
    }
  }
  const softSkills = [...profile.softSkills];
  for (const s of proposal.soft) {
    if (!s?.title || softSkills.some((x) => norm(x.title.es) === norm(s.title.es ?? ''))) continue;
    softSkills.push({
      title: { es: s.title.es ?? '', en: s.title.en ?? s.title.es ?? '' },
      description: { es: s.description?.es ?? '', en: s.description?.en ?? s.description?.es ?? '' },
    });
  }
  return { ...profile, skills, softSkills };
}

export default function AiAssistant() {
  const { isAdmin } = useAdmin();
  return isAdmin ? <AiPanel /> : null;
}

function AiPanel() {
  const { content, setMany } = useContent();
  const { lang } = useLang();
  const [offer, setOffer] = useState('');
  const [generating, setGenerating] = useState(false);
  const [open, setOpen] = useState(false);
  const [showCfg, setShowCfg] = useState(false);
  const [cfg, setCfg] = useState<AiSettings>(loadSettings);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const inFlight = useRef(false);

  useEffect(() => {
    const toggle = () => setOpen((o) => !o);
    window.addEventListener(AI_TOGGLE_EVENT, toggle);
    return () => window.removeEventListener(AI_TOGGLE_EVENT, toggle);
  }, []);

  const context = useMemo(
    () =>
      JSON.stringify({
        headline: content.profile.headline,
        summary: content.profile.summary,
        skills: content.profile.skills,
        softSkills: content.profile.softSkills,
        experience: content.profile.experience,
        education: content.profile.education,
        training: content.profile.training,
        projects: content.projects.map((p) => ({ title: p.title, tech: p.tech })),
      }),
    [content],
  );

  const saveCfg = (next: AiSettings) => {
    setCfg(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const send = async () => {
    const text = input.trim();
    if (!text || busy || inFlight.current) return;
    if (!cfg.apiKey) {
      setShowCfg(true);
      setError('Configura primero tu API key.');
      return;
    }
    inFlight.current = true;
    const history: Msg[] = [...msgs, { role: 'user', text }];
    setMsgs(history);
    setInput('');
    setBusy(true);
    setError('');
    const signal = AbortSignal.timeout(60_000);
    try {
      const res = await fetch(cfg.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${cfg.apiKey}` },
        signal,
        body: JSON.stringify({
          model: cfg.model,
          messages: [
            { role: 'system', content: `${SYSTEM}\n\nOferta actual:\n${offer || '(todavía vacía)'}\n\nPerfil actual:\n${context}` },
            ...history.map((m) => ({ role: m.role, content: m.text })),
          ],
        }),
      });
      if (!res.ok) throw new Error(`${res.status} ${(await res.text()).slice(0, 200)}`);
      const json: unknown = await res.json();
      if (!json || typeof json !== 'object' || !('choices' in json) || !Array.isArray(json.choices)) {
        throw new Error('La IA devolvió una respuesta no válida.');
      }
      const choice: unknown = json.choices[0];
      const message: unknown = choice && typeof choice === 'object' && 'message' in choice ? choice.message : null;
      const raw: unknown = message && typeof message === 'object' && 'content' in message ? message.content : null;
      if (typeof raw !== 'string' || !raw.trim()) throw new Error('La IA no devolvió contenido de respuesta.');
      const { reply, offer: newOffer, proposal, unsupported } = parseReply(raw);
      if (newOffer) setOffer(newOffer);
      setMsgs([...history, { role: 'assistant', text: reply || '(sin respuesta)', proposal, unsupported }]);
    } catch (e) {
      setError(signal.aborted
        ? 'La IA no respondió en 60 segundos. Vuelve a intentarlo.'
        : e instanceof Error ? e.message : 'Error al llamar a la IA');
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  };

  const apply = (index: number) => {
    const proposal = selectedProposal(msgs[index]);
    if (!proposal) return;
    const merged = mergeProposal(content.profile, proposal);
    setMany([
      ['profile.skills', merged.skills],
      ['profile.softSkills', merged.softSkills],
    ]);
    setMsgs(msgs.map((m, i) => (i === index ? { ...m, applied: true } : m)));
  };

  const toggleSkill = (index: number, key: string) =>
    setMsgs(
      msgs.map((m, i) => {
        if (i !== index) return m;
        const off = new Set(m.off ?? []);
        if (!off.delete(key)) off.add(key);
        return { ...m, off: [...off], applied: false };
      }),
    );

  const latestProposal = (() => {
    const last = [...msgs].reverse().find((m) => m.role === 'assistant');
    return last ? selectedProposal(last) : undefined;
  })();

  const generate = async () => {
    setGenerating(true);
    setError('');
    try {
      const profile = latestProposal ? mergeProposal(content.profile, latestProposal) : content.profile;
      await downloadGeneratedCv({ ...content, profile }, lang, '-personalizado');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'No se pudo generar el CV');
    } finally {
      setGenerating(false);
    }
  };

  const field =
    'w-full rounded border border-ink-700 bg-ink-950 px-2 py-1 font-mono text-xs text-slate-200 focus:border-signal';

  return (
    <>
      {open ? (
        <div className="fixed bottom-16 right-4 z-30 flex h-[28rem] max-h-[70vh] w-[22rem] max-w-[calc(100vw-2rem)] flex-col rounded-lg border border-signal/40 bg-ink-900 shadow-2xl">
          <div className="flex items-center justify-between border-b border-ink-700 px-3 py-2">
            <span className="font-mono text-xs text-signal">✦ Asistente de CV</span>
            <div className="flex gap-2">
              <button type="button" aria-label="Ajustes del asistente" title="Ajustes" className="font-mono text-xs text-slate-400 hover:text-signal" onClick={() => setShowCfg((s) => !s)}>
                ⚙
              </button>
              <button type="button" aria-label="Cerrar asistente" title="Cerrar" className="font-mono text-xs text-slate-400 hover:text-signal" onClick={() => setOpen(false)}>
                ✕
              </button>
            </div>
          </div>

          {showCfg ? (
            <div className="space-y-2 border-b border-ink-700 p-3">
              <input className={field} placeholder="Endpoint (compatible OpenAI)" value={cfg.endpoint} onChange={(e) => saveCfg({ ...cfg, endpoint: e.target.value })} />
              <input className={field} placeholder="Modelo" value={cfg.model} onChange={(e) => saveCfg({ ...cfg, model: e.target.value })} />
              <input className={field} type="password" placeholder="API key" value={cfg.apiKey} onChange={(e) => saveCfg({ ...cfg, apiKey: e.target.value })} />
              <p className="font-mono text-[10px] leading-snug text-slate-400">
                La clave se guarda solo en este navegador (localStorage) y nunca se publica ni se exporta.
              </p>
            </div>
          ) : null}

          <div className="flex-1 space-y-3 overflow-y-auto p-3 text-sm">
            {offer ? (
              <div>
                <p className="mb-1 font-mono text-[10px] uppercase text-slate-400">Oferta (perfeccionada)</p>
                <textarea
                  className={`${field} h-28 resize-y`}
                  value={offer}
                  onChange={(e) => setOffer(e.target.value)}
                />
              </div>
            ) : null}
            {msgs.length === 0 ? (
              <p className="text-slate-400">Pega la descripción de un puesto. Cada envío la perfecciona y propone habilidades técnicas o blandas coherentes con tu perfil.</p>
            ) : null}
            {msgs.map((m, i) => (
              <div key={i} className={m.role === 'user' ? 'text-right' : ''}>
                <div className={`inline-block max-w-full whitespace-pre-wrap rounded px-2 py-1 text-left ${m.role === 'user' ? 'bg-signal/15 text-slate-200' : 'bg-ink-800 text-slate-300'}`}>
                  {m.text.length > 600 && m.role === 'user' ? `${m.text.slice(0, 600)}…` : m.text}
                </div>
                {m.unsupported ? (
                  <p className="mt-2 text-left text-xs text-amber-400">
                    No respaldado por tu perfil (no se añade): {m.unsupported.join(', ')}
                  </p>
                ) : null}
                {m.proposal ? (
                  <div className="mt-2 rounded border border-ink-700 p-2 text-left text-xs text-slate-400">
                    <p className="mb-1 font-mono text-[10px] uppercase text-slate-400">Recomendado añadir</p>
                    {m.proposal.technical.map((t, k) => (
                      <div key={`t${k}`} className="mb-1">
                        <b className="text-slate-300">{t.group?.es}</b>
                        {(t.items ?? []).map((it, j) => (
                          <label key={j} className="flex cursor-pointer items-center gap-2">
                            <input type="checkbox" checked={!m.off?.includes(`t${k}:${j}`)} onChange={() => toggleSkill(i, `t${k}:${j}`)} />
                            {it}
                          </label>
                        ))}
                      </div>
                    ))}
                    {m.proposal.soft.map((s, k) => (
                      <label key={`s${k}`} className="mb-1 flex cursor-pointer items-start gap-2">
                        <input type="checkbox" className="mt-0.5" checked={!m.off?.includes(`s${k}`)} onChange={() => toggleSkill(i, `s${k}`)} />
                        <span>
                          <b className="text-slate-300">{s.title?.es}:</b> {s.description?.es}
                        </span>
                      </label>
                    ))}
                    <button
                      type="button"
                      disabled={m.applied}
                      onClick={() => apply(i)}
                      className="mt-2 rounded border border-signal px-2 py-1 font-mono text-signal disabled:opacity-50"
                    >
                      {m.applied ? '✓ Aplicado' : 'Aplicar al CV'}
                    </button>
                  </div>
                ) : null}
              </div>
            ))}
            {busy ? <p className="font-mono text-xs text-slate-400">Pensando…</p> : null}
            {error ? <p className="break-words font-mono text-xs text-red-400">{error}</p> : null}
          </div>

          <div className="border-t border-ink-700 p-2">
            <textarea
              className={`${field} h-20 resize-none`}
              placeholder="Pega aquí la oferta o escribe…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) send();
              }}
            />
            <div className="mt-1 flex items-center justify-between">
              <span className="font-mono text-[10px] text-slate-400">Ctrl+Enter para enviar</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={generating}
                  onClick={generate}
                  title="Descarga un CV con las habilidades adaptadas a la oferta, sin modificar la web"
                  className="rounded border border-ink-700 px-3 py-1 font-mono text-xs text-slate-300 hover:border-signal hover:text-signal disabled:opacity-50"
                >
                  {generating ? '…' : '↓ Generar CV'}
                </button>
                <button type="button" disabled={busy} onClick={send} className="rounded border border-signal px-3 py-1 font-mono text-xs text-signal disabled:opacity-50">
                  Enviar
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
