import { useEffect, useRef, useState } from "react";
import { Mic, MicOff, X } from "lucide-react";
import { parseRoute } from "./lesson";
import { focusToolsTrigger, setTools, useTools } from "./TeachingTools";
import { voiceGifs } from "./voice-gifs";
import { heardWords, voiceMemes, type VoiceMeme } from "./voice-words";
import "./voice-memes.css";

/* Minimal typing for the browser speech API (Chrome/Edge/Safari; not Firefox). */
type Recognition = { lang: string; continuous: boolean; interimResults: boolean; start(): void; stop(): void; onresult: ((e: { resultIndex: number; results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null; onend: (() => void) | null; onerror: ((e: { error: string }) => void) | null };
const SpeechAPI = (window as unknown as { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition }).SpeechRecognition
  ?? (window as unknown as { webkitSpeechRecognition?: new () => Recognition }).webkitSpeechRecognition;
/** Same word: 10 s apart. Any meme: a quiet gap after each one, so a speaker is not interrupted again and again. */
const COOLDOWN = 10_000, SHOW_FOR = 4_500, GAP = 6_000;

type Gif = (typeof voiceGifs)[string][number];
/** A downloaded GIPHY GIF for this word (rotates through the saved ones); null shows the emoji card. */
const gifFor = (meme: VoiceMeme): Gif | null => { const list = meme.gif ? voiceGifs[meme.gif] || [] : []; return list.length ? list[Math.floor(Math.random() * list.length)] : null; };

/** True while a YouTube player is on screen: the narrator must not trigger a stream of memes. */
const hasVideo = () => !!document.querySelector('iframe[src*="youtube"]');
function useVideoOnScreen() {
  const [on, setOn] = useState(hasVideo);
  useEffect(() => {
    const mo = new MutationObserver(() => setOn(hasVideo()));
    mo.observe(document.body, { childList: true, subtree: true });
    return () => mo.disconnect();
  }, []);
  return on;
}

function useLessonId() {
  const [hash, setHash] = useState(location.hash);
  useEffect(() => { const f = () => setHash(location.hash); addEventListener("hashchange", f); return () => removeEventListener("hashchange", f); }, []);
  return parseRoute(hash)?.id;
}

export default function VoiceMemes() {
  const id = useLessonId();
  const list = id ? voiceMemes[id] : undefined;
  return list ? <VoicePanel key={id} list={list} /> : null;
}

function VoicePanel({ list }: { list: VoiceMeme[] }) {
  const open = useTools().voice, [listening, setListening] = useState(false);
  const close = () => { setListening(false); setTools({ voice: false }); focusToolsTrigger(); };
  useEffect(() => { document.documentElement.classList.toggle("vm-on", open); return () => document.documentElement.classList.remove("vm-on"); }, [open]);
  const [heard, setHeard] = useState(""), [status, setStatus] = useState("");
  const [shown, setShown] = useState<{ meme: VoiceMeme; gif: Gif | null; n: number } | null>(null);
  const [caught, setCaught] = useState<string[]>([]);
  const video = useVideoOnScreen();
  const queue = useRef<VoiceMeme[]>([]), last = useRef(new Map<string, number>()), busy = useRef(false), n = useRef(0);

  const timer = useRef<number | undefined>(undefined);
  function next() {
    const meme = queue.current.shift();
    if (!meme) { busy.current = false; return; }
    busy.current = true;
    setShown({ meme, gif: gifFor(meme), n: ++n.current });
    setCaught((c) => c.includes(meme.word) ? c : [...c, meme.word]);
    timer.current = window.setTimeout(next, SHOW_FOR + GAP);
  }
  function pop(meme: VoiceMeme, force = false) {
    const now = Date.now();
    if (!force && now - (last.current.get(meme.word) || 0) < COOLDOWN) return;
    last.current.set(meme.word, now);
    if (force) { window.clearTimeout(timer.current); queue.current = [meme]; next(); return; } // a deliberate tap shows now
    queue.current = [meme]; // at most one waiting: the newest word wins, older ones are dropped
    if (!busy.current) next();
  }
  const popRef = useRef(pop); popRef.current = pop;
  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => { if (shown) { const t = setTimeout(() => setShown((s) => s?.n === shown.n ? null : s), SHOW_FOR); return () => clearTimeout(t); } }, [shown]);

  useEffect(() => {
    if (!listening || !SpeechAPI) return;
    if (video) { setStatus("Paused while a video is on screen. Listening resumes on the next slide."); return; }
    const rec = new SpeechAPI();
    let alive = true;
    rec.lang = "en-GB"; rec.continuous = true; rec.interimResults = true;
    rec.onresult = (e) => {
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const text = e.results[i][0].transcript;
        setHeard(text.slice(-80));
        heardWords(text, list).forEach((m) => popRef.current(m));
      }
    };
    rec.onerror = (e) => { if (e.error === "not-allowed" || e.error === "service-not-allowed") { alive = false; setListening(false); setStatus("Microphone blocked. Allow the microphone in the browser’s address bar, then try again."); } };
    // Browsers stop listening after a pause; keep going until the teacher turns it off.
    rec.onend = () => { if (alive) setTimeout(() => { try { if (alive) rec.start(); } catch { /* already started */ } }, 250); };
    try { rec.start(); setStatus("Listening… say a lesson word."); } catch { setStatus("Could not start the microphone."); }
    return () => { alive = false; rec.onend = null; rec.stop(); };
  }, [listening, list, video]);

  return <>
    {shown && <figure className="vm-pop" key={shown.n} onClick={() => setShown(null)} role="status" aria-live="polite">
      {shown.meme.image ? <img src={shown.meme.image.src} alt={shown.meme.image.alt} /> : shown.gif ? <img src={`voice-memes/${shown.gif.id}.webp`} alt={`${shown.gif.title} (meme for “${shown.meme.word}”)`} /> : <span className="vm-emoji" aria-hidden="true">{shown.meme.emoji}</span>}
      {shown.meme.image && <p className="vm-caption">{shown.meme.image.caption}</p>}
      <figcaption><b>{shown.meme.emoji} {shown.meme.word}</b>{shown.meme.image ? <a href={shown.meme.image.source} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>Image credit</a> : shown.gif && <a href={`https://giphy.com/gifs/${shown.gif.id}`} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>via GIPHY{shown.gif.user && ` · @${shown.gif.user}`}</a>}</figcaption>
    </figure>}
    {open && <aside className="vm-panel" aria-labelledby="vm-title" onKeyDown={(e) => { if (e.key === "Escape") { e.stopPropagation(); close(); } }}>
      <div className="vm-head"><h2 id="vm-title"><span aria-hidden="true">🎤</span> Voice memes</h2><button className="vm-icon" onClick={close} aria-label="Close voice memes"><X size={16} aria-hidden="true" /></button></div>
      {SpeechAPI ? <button className={`vm-mic${listening ? " is-on" : ""}`} aria-pressed={listening} onClick={() => { setListening(!listening); setStatus(listening ? "Microphone off." : ""); }}>
        {listening ? <><Mic size={18} aria-hidden="true" /> Listening. Tap to stop</> : <><MicOff size={18} aria-hidden="true" /> Turn the microphone on</>}</button>
        : <p className="vm-note">This browser can’t listen. Use Chrome, Edge or Safari, or tap the words below.</p>}
      <p className="vm-status" role="status">{status}</p>
      {heard && <p className="vm-heard">Heard: “{heard}”</p>}
      <div className="vm-words" aria-label="Lesson words: tap to show the meme">{list.map((m) => <button key={m.word} className={caught.includes(m.word) ? "is-caught" : ""} onClick={() => pop(m, true)}>{m.emoji} {m.word}</button>)}</div>
      <p className="vm-count">{caught.length} / {list.length} words caught</p>
      <p className="vm-note">Speech is turned into text by the browser (Chrome sends audio to Google to do this). Nothing is recorded or saved here. The memes are saved in the app, so no internet is needed for them.</p>
    </aside>}
  </>;
}
