export const acceptsWord = (value: string, answers: string[]) => answers.some((a) => a.toLowerCase() === value.trim().toLowerCase());

const phraseText = (s: string) => s.toLowerCase().replace(/[’']/g, "'").replace(/[.!?,]/g, "").replace(/\s+/g, " ").trim();
export function checkConversation(text: string, phrases: string[]) {
  const lines = text.split("\n").filter((line) => line.trim()).length;
  const normalized = phraseText(text);
  const used = phrases.filter((phrase) => normalized.includes(phraseText(phrase)));
  return { lines, used, ok: lines >= 4 && lines <= 6 && used.length >= 3 };
}

/** Store only a YouTube ID, never arbitrary iframe markup or URLs. */
export function youtubeId(input: string): string | null {
  const raw = input.trim();
  if (/^[\w-]{11}$/.test(raw)) return raw;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:") return null;
    const host = url.hostname;
    const id = host === "youtu.be" ? url.pathname.slice(1) :
      ["youtube.com", "www.youtube.com", "m.youtube.com", "www.youtube-nocookie.com"].includes(host) ?
        url.pathname === "/watch" ? url.searchParams.get("v") : /^\/(embed|shorts)\//.test(url.pathname) ? url.pathname.split("/")[2] : null : null;
    return id && /^[\w-]{11}$/.test(id) ? id : null;
  } catch { return null; }
}
