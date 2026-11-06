import { useState } from "react";
import { Minus, Plus, ShoppingBasket, Scissors, RotateCcw } from "lucide-react";
import { Difficulty, expected, solutions } from "./game";
export function Stepper({
  label,
  value,
  onChange,
  max = 40,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  max?: number;
}) {
  return (
    <div className="stepper">
      <span>{label}</span>
      <div>
        <button
          aria-label={`Remove ${label}`}
          disabled={value === 0}
          onClick={() => onChange(value - 1)}
        >
          <Minus size={17} />
        </button>
        <output aria-label={label}>{value}</output>
        <button
          aria-label={`Add ${label}`}
          disabled={value >= max}
          onClick={() => onChange(value + 1)}
        >
          <Plus size={17} />
        </button>
      </div>
    </div>
  );
}
export function NumberField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number | string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="number-field">
      {label}
      <input
        type="number"
        min="0"
        step="1"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        inputMode="numeric"
      />
    </label>
  );
}
export default function Activity({
  index,
  n,
  practice,
  difficulty,
  onComplete,
}: {
  index: number;
  n: number;
  practice: boolean;
  difficulty: Difficulty;
  onComplete: (
    a: number,
    h: number,
    steps: string[],
    firstTry: boolean,
  ) => void;
}) {
  const [value, setValue] = useState(0),
    [second, setSecond] = useState(0),
    [extra, setExtra] = useState(""),
    [mass, setMass] = useState(""),
    [enough, setEnough] = useState<boolean | null>(null),
    [stage, setStage] = useState(0),
    [served, setServed] = useState(0),
    [hints, setHints] = useState(0),
    [attempts, setAttempts] = useState(0),
    [failures, setFailures] = useState(0),
    [message, setMessage] = useState(""),
    [checkedStages, setCheckedStages] = useState<string[]>([]),
    [selected, setSelected] = useState<number[]>([]);
  const guests = practice ? n : [5, 8, 13, 21][stage];
  const target =
    practice && index === 7 ? Math.ceil(n / 4) : expected(index, n, stage);
  const steps = solutions(index, n, stage, practice);
  const hardLeft =
    index === 0
      ? Math.ceil(n / 12) * 12 - n
      : index === 3
        ? Math.ceil(n / 8) * 8 - n
        : index === 6
          ? Math.ceil(n / 7) * 7 - n
          : Math.ceil(guests / 4) * 8 - guests * 2;
  function check() {
    const a = attempts + 1;
    setAttempts(a);
    let correct = false;
    if (index === 0 || index === 1 || index === 2 || index === 3)
      correct = value === target;
    if (index === 4)
      correct =
        value === n / 10 && second === 6 && extra !== "" && Number(extra) === 1;
    if (index === 5)
      correct = value === n && mass !== "" && Number(mass) === n * 15;
    if (index === 6)
      correct =
        enough === false &&
        mass !== "" &&
        Number(mass) === 28 &&
        value === target;
    if (index === 7) correct = value === target && served === guests;
    if (difficulty === "hard" && [0, 3, 6, 7].includes(index))
      correct = correct && extra !== "" && Number(extra) === hardLeft;
    if (correct) {
      if (index === 7 && !practice && stage < 3) {
        setCheckedStages([...checkedStages, ...steps]);
        setStage(stage + 1);
        setValue(0);
        setServed(0);
        setSelected([]);
        setExtra("");
        setMessage("Perfect! Your slices are shared. Now help the next group.");
      } else onComplete(a, hints, [...checkedStages, ...steps], failures === 0);
    } else {
      setFailures(failures + 1);
      setMessage(
        "Nearly there! Check your quantities. You can adjust them and try again.",
      );
    }
  }
  const hintText = [
    index === 0
      ? "Each box holds 12 cakes. Everyone needs one."
      : index === 1
        ? "Each cut turns one large roll into 4 small rolls."
        : index === 2
          ? "Each cube uses 15g from your cheese block."
          : index === 3
            ? "Each packet provides 8 servings."
            : index === 4
              ? "A loaf makes 10 sandwiches; a pack has 6 rolls."
              : index === 5
                ? "Match one cheese cube to each pineapple chunk. Each cube weighs 15g."
                : index === 6
                  ? "Four packs serve 4 × 7 guests. Compare that with the guest list."
                  : "Two slices per guest. A whole pizza contains 8 slices.",
    index === 0 || index === 3 || index === 6
      ? "Divide the guests by servings per pack. A part of a pack still means buying a whole pack."
      : index === 5
        ? "Multiply the number of matched pairs by 15g."
        : index === 7
          ? "Multiply guests by 2, divide by 8, then round up. Give each guest two slices."
          : "Use equal groups. Multiply your answer back to check it.",
    steps.join(" "),
  ];
  function hint() {
    if (hints < 3) {
      setHints(hints + 1);
    }
  }
  return (
    <>
      <div className="activity-surface">
        {index === 0 && (
          <>
            <div className="activity-instruction">
              Drag a box into the basket, or tap to add it.
            </div>
            <div className="cake-shop">
              <button
                className="cake-box"
                draggable
                onDragStart={(e) =>
                  e.dataTransfer.setData("text/plain", "cake-pack")
                }
                onClick={() => setValue(Math.min(15, value + 1))}
              >
                <span>🧁 🧁 🧁</span>
                <strong>HAMISH’S BAKERY</strong>
                <span className="pack-label">12 fairy cakes · Add pack +</span>
              </button>
              <div
                className="basket"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  if (e.dataTransfer.getData("text/plain") === "cake-pack")
                    setValue(Math.min(15, value + 1));
                }}
              >
                <ShoppingBasket size={46} />
                <div>
                  {value === 0
                    ? "Your basket is waiting"
                    : Array.from({ length: value }, (_, i) => (
                        <span key={i}>🧁</span>
                      ))}
                </div>
                <b>
                  {value} packs · {value * 12} cakes
                </b>
              </div>
            </div>
            <Stepper
              label="Cake packs"
              value={value}
              onChange={setValue}
              max={15}
            />
          </>
        )}
        {index === 1 && (
          <>
            <div className="activity-instruction">
              Tap the cutting board to cut a large roll into four.
            </div>
            <button
              className="cut-board"
              onClick={() => setValue(Math.min(25, value + 1))}
            >
              <Scissors size={24} />
              <span className="big-food">🥖</span>
              <span>Cut one large roll</span>
            </button>
            <div className="food-grid">
              {Array.from({ length: value }, (_, i) => (
                <div className="roll-group" key={i}>
                  🥐🥐
                  <br />
                  🥐🥐
                </div>
              ))}
            </div>
            <p className="visual-total">
              {value} large rolls → <b>{value * 4} small pieces</b>
            </p>
            <Stepper
              label="Large rolls cut"
              value={value}
              onChange={setValue}
              max={25}
            />
          </>
        )}
        {index === 2 && (
          <>
            <div className="activity-instruction">
              Carve 15g cubes from your {n}g cheese block.
            </div>
            <div
              className="cheese-block"
              style={{ opacity: value >= n / 15 ? 0.35 : 1 }}
            >
              🧀<span>{Math.max(0, n - value * 15)}g remaining</span>
            </div>
            <div className="food-grid">
              {Array.from({ length: value }, (_, i) => (
                <span className="cheese-cube" key={i}>
                  15g
                </span>
              ))}
            </div>
            <div className="center-actions">
              <button
                className="secondary"
                disabled={value >= n / 15}
                onClick={() => setValue(value + 1)}
              >
                <Scissors size={17} /> Carve a cube
              </button>
              <button
                className="icon-button"
                aria-label="Put cheese cubes back"
                onClick={() => setValue(0)}
              >
                <RotateCcw size={18} />
              </button>
            </div>
            <p className="visual-total">
              {value} cubes · {value * 15}g used
            </p>
          </>
        )}
        {index === 3 && (
          <>
            <div className="activity-instruction">
              Choose packets from the monster snack shop. Tap again to return.
            </div>
            <div className="crisp-shelf">
              {Array.from({ length: 8 }, (_, i) => (
                <button
                  key={i}
                  aria-label={`Crisp pack ${i + 1}`}
                  aria-pressed={selected.includes(i)}
                  className={"crisp " + (selected.includes(i) ? "picked" : "")}
                  onClick={() => {
                    const next = selected.includes(i)
                      ? selected.filter((k) => k !== i)
                      : [...selected, i];
                    setSelected(next);
                    setValue(next.length);
                  }}
                >
                  <span>👻</span>
                  <b>
                    BOO
                    <br />
                    BITES
                  </b>
                  <small>8 servings</small>
                  {selected.includes(i) && <em>✓</em>}
                </button>
              ))}
            </div>
            <p className="visual-total">
              {value} packets selected · <b>{value * 8} guests served</b>
            </p>
          </>
        )}
        {index === 4 && (
          <>
            <div className="activity-instruction">
              Stock both shelves, then work out the spare rolls.
            </div>
            <div className="shopping-row">
              <span>🍞</span>
              <div>
                <b>Sandwich bread</b>
                <small>10 sandwiches per loaf</small>
              </div>
            </div>
            <Stepper
              label="Bread loaves"
              value={value}
              onChange={setValue}
              max={12}
            />
            <div className="shopping-row">
              <span>🥯</span>
              <div>
                <b>Party rolls</b>
                <small>6 rolls per pack · 35 rolls needed</small>
              </div>
            </div>
            <Stepper
              label="Roll packs"
              value={second}
              onChange={setSecond}
              max={15}
            />
            <p className="visual-total">
              Your basket: {value * 10} sandwiches and {second * 6} rolls
            </p>
            <NumberField
              label="How many rolls will be left over?"
              value={extra}
              onChange={setExtra}
            />
          </>
        )}
        {index === 5 && (
          <>
            <div className="activity-instruction">
              Build {n} pineapple and cheese skewers. Tap each chunk to pair it.
            </div>
            <div className="skewer-grid">
              {Array.from({ length: n }, (_, i) => (
                <button
                  aria-label={`Pair pineapple chunk ${i + 1}`}
                  aria-pressed={selected.includes(i)}
                  className={selected.includes(i) ? "paired" : ""}
                  key={i}
                  onClick={() => {
                    const next = selected.includes(i)
                      ? selected.filter((k) => k !== i)
                      : [...selected, i];
                    setSelected(next);
                    setValue(next.length);
                  }}
                >
                  {selected.includes(i) ? "🍍🧀" : "🍍"}
                  <small>{selected.includes(i) ? "15g" : "Pair +"}</small>
                </button>
              ))}
            </div>
            <p className="visual-total">
              {value} of {n} chunks paired
            </p>
            <NumberField
              label="Total cheese needed (grams)"
              value={mass}
              onChange={setMass}
            />
          </>
        )}
        {index === 6 && (
          <>
            <div className="activity-instruction">
              Hamish has four packs. Will everyone get carrots?
            </div>
            <div className="carrot-packs">
              {Array.from({ length: 4 }, (_, i) => (
                <div key={i}>
                  🥕<small>7 servings</small>
                </div>
              ))}
            </div>
            <div className="choice-row">
              <button
                className={enough === true ? "selected" : ""}
                onClick={() => setEnough(true)}
              >
                Yes, enough
              </button>
              <button
                className={enough === false ? "selected" : ""}
                onClick={() => setEnough(false)}
              >
                No, a shortage
              </button>
            </div>
            <NumberField
              label="Guests served by the original 4 packs"
              value={mass}
              onChange={setMass}
            />
            <Stepper
              label="Total packs to buy"
              value={value}
              onChange={setValue}
              max={12}
            />
            <p className="visual-total">
              Your plan serves {value * 7} of {n} guests
            </p>
          </>
        )}
        {index === 7 && (
          <>
            <div className="scenario-tabs">
              {(practice ? [n] : [5, 8, 13, 21]).map((g, i) => (
                <span
                  key={i}
                  className={i === stage ? "active" : i < stage ? "done" : ""}
                >
                  {i < stage ? "✓ " : ""}
                  {g} guests
                </span>
              ))}
            </div>
            <div className="activity-instruction">
              Bake whole pizzas, then tap each guest to give them two slices.
            </div>
            <Stepper
              label="Whole pizzas"
              value={value}
              onChange={(v) => {
                setValue(v);
                setServed(0);
                setSelected([]);
              }}
              max={12}
            />
            <div className="pizza-counter">
              {Array.from({ length: value }, (_, i) => (
                <span key={i}>🍕</span>
              ))}
              <b>{value * 8 - served * 2} slices available</b>
            </div>
            <div className="guest-grid">
              {Array.from({ length: guests }, (_, i) => (
                <button
                  aria-label={`Serve guest ${i + 1}`}
                  aria-pressed={selected.includes(i)}
                  disabled={!selected.includes(i) && value * 8 - served * 2 < 2}
                  key={`${stage}-${i}`}
                  className={selected.includes(i) ? "fed" : ""}
                  onClick={() => {
                    const next = selected.includes(i)
                      ? selected.filter((k) => k !== i)
                      : [...selected, i];
                    setSelected(next);
                    setServed(next.length);
                  }}
                >
                  <span>{selected.includes(i) ? "😋" : "👾"}</span>
                  <small>
                    {selected.includes(i) ? "2/8 pizza" : "Serve 2"}
                  </small>
                </button>
              ))}
            </div>
            <p className="visual-total">
              {served} of {guests} guests fed
            </p>
          </>
        )}
        {difficulty === "hard" && [0, 3, 6, 7].includes(index) && (
          <NumberField
            label={`Hard challenge: ${index === 7 ? "slices" : index === 0 ? "cakes" : "servings"} left over?`}
            value={extra}
            onChange={setExtra}
          />
        )}
      </div>
      <div className="feedback" role="status">
        {message}
      </div>
      {(hints > 0 || difficulty === "easy") && (
        <div className="hint-content">
          <b>Hamish’s thinking tip</b>
          <p>{hintText[Math.max(0, hints - 1)]}</p>
        </div>
      )}
      <div className="activity-footer">
        <button className="secondary" disabled={hints >= 3} onClick={hint}>
          💡{" "}
          {hints >= 3
            ? "All hints shown"
            : `Get a hint${hints ? " (" + hints + "/3)" : ""}`}
        </button>
        <button className="primary" onClick={check}>
          Check my plan <span>→</span>
        </button>
      </div>
      <p className="retry-note">
        No timer. No lost progress. Take your time, little legend.
      </p>
    </>
  );
}
