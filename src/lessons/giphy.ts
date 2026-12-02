import type { Meme } from "../lesson";

/** A G-rated GIPHY meme stored in public/lessons/<dir>/, with a still frame for reduced motion. */
export const giphy = (dir: string, file: string, id: string, user: string, alt: string, caption: string): Meme => ({
  src: `lessons/${dir}/${file}.webp`,
  still: `lessons/${dir}/${file}-still.jpg`,
  alt,
  caption,
  credit: `GIPHY${user ? " · @" + user : ""}`,
  licence: "Shared on GIPHY (G-rated); rights stay with the owner. Classroom use, linked to the original.",
  source: `https://giphy.com/gifs/${id}`,
});
