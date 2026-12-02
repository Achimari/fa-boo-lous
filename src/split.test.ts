import { expect, test } from "vitest";
import { embedUrl } from "./SplitScreen";

test("TikTok and YouTube links become muted looping embeds; anything else is refused", () => {
  expect(embedUrl("https://www.tiktok.com/@someone/video/7312345678901234567?lang=en")).toMatch(/^https:\/\/www\.tiktok\.com\/player\/v1\/7312345678901234567\?autoplay=1&loop=1&muted=1/);
  expect(embedUrl("https://youtu.be/dQw4w9WgXcQ")).toMatch(/youtube-nocookie\.com\/embed\/dQw4w9WgXcQ\?autoplay=1&mute=1&loop=1&playlist=dQw4w9WgXcQ/);
  expect(embedUrl("https://vm.tiktok.com/ZMabc123/")).toBeNull();
  expect(embedUrl("http://www.tiktok.com/@x/video/7312345678901234567")).toBeNull();
  expect(embedUrl("javascript:alert(1)")).toBeNull();
});
