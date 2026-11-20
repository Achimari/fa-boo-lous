import { expect, test } from "vitest";
import { acceptsWord, checkConversation, youtubeId } from "./practice";

test("gap answers accept case, outer whitespace and explicit British variants only", () => {
  expect(acceptsWord("  MEMORISE ", ["memorize", "memorise"])).toBe(true);
  expect(acceptsWord("hypnotised", ["hypnotized", "hypnotised"])).toBe(true);
  expect(acceptsWord("uniforms", ["uniform"])).toBe(false);
  expect(acceptsWord("", ["wrote"])).toBe(false);
});

test("conversation checks observable requirements without grading opinions", () => {
  const phrases = ["I have an idea.", "Let’s try both.", "Are you kidding?"];
  expect(checkConversation("A: I have an idea!\nB: Are you kidding?\nA: Let's try both.\nB: Okay.", phrases)).toMatchObject({ lines: 4, used: phrases, ok: true });
  expect(checkConversation("I have an idea. Let's try both. Are you kidding?", phrases).ok).toBe(false);
  expect(checkConversation("A: Hello.\nB: Hi.\nA: Okay.\nB: Bye.", phrases).ok).toBe(false);
});

test("video configuration accepts YouTube links or IDs, rejects unrelated hosts and scripts", () => {
  expect(youtubeId("https://www.youtube.com/watch?v=EBKT8MegMus&t=12")).toBe("EBKT8MegMus");
  expect(youtubeId("https://youtu.be/EBKT8MegMus")).toBe("EBKT8MegMus");
  expect(youtubeId("EBKT8MegMus")).toBe("EBKT8MegMus");
  for (const bad of ["javascript:alert(1)", "https://youtube.com.evil.test/watch?v=EBKT8MegMus", "not a link", "https://example.com/EBKT8MegMus"]) expect(youtubeId(bad)).toBeNull();
});
