import { useState } from "react";
import type { Media } from "./lesson";
import "./picture-game.css";

/** Hidden objects have no image, label or revealing alt text. */
export default function PictureGame({ cards, print }: { cards: { word: string; image: Media }[]; print?: boolean }) {
  const [missing, setMissing] = useState<number | null>(null);
  const [round, setRound] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [labels, setLabels] = useState(false);
  return <div className="pg-game">
    <p className="lx-instruction">Look. Remember. What is missing?</p>
    <div className="pg-grid">
      {cards.map((card, i) => <figure className="pg-card" key={card.word}>
        {missing === i ? <div className="pg-missing" role="img" aria-label="Hidden object">?</div> :
          <img src={card.image.src} alt={card.image.alt} />}
        <figcaption>{missing === i ? "What is missing?" : print || labels ? card.word : `Picture ${i + 1}`}</figcaption>
      </figure>)}
    </div>
    {!print && <>
      <div className="pg-controls">
        <button className="lx-reveal" onClick={() => {
          if (missing !== null) { setMissing(null); setFeedback(""); }
          else { setMissing(round % cards.length); setRound(round + 1); setFeedback(""); }
        }}>{missing === null ? "Hide one picture" : "Show all pictures"}</button>
        <button className="lx-reveal" aria-pressed={labels} onClick={() => setLabels(!labels)}>{labels ? "Hide words" : "Show words"}</button>
      </div>
      {missing !== null && <div className="pg-guesses" aria-label="Which object is missing?">
        {cards.map((card, i) => <button key={card.word} onClick={() => setFeedback(i === missing ? `Yes! The ${card.word} is missing. Say the word!` : "Try again. Look at the pictures that are still here.")}>{card.word}</button>)}
      </div>}
      <p className="pg-feedback" role="status">{feedback}</p>
    </>}
  </div>;
}
