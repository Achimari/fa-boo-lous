import { motion } from "framer-motion";
export function Hamish({
  small = false,
  happy = false,
}: {
  small?: boolean;
  happy?: boolean;
}) {
  return (
    <svg
      className={small ? "hamish small" : "hamish"}
      viewBox="0 0 300 310"
      role="img"
      aria-label={
        happy ? "Hamish celebrating" : "Hamish the friendly green monster"
      }
    >
      <defs>
        <linearGradient id="body" x2=".8" y2="1">
          <stop stopColor="#d0ef83" />
          <stop offset="1" stopColor="#83b840" />
        </linearGradient>
        <linearGradient id="belly" x2="0" y2="1">
          <stop stopColor="#d9ed9a" />
          <stop offset="1" stopColor="#a4ca65" />
        </linearGradient>
      </defs>
      <ellipse cx="150" cy="291" rx="88" ry="12" fill="#0c0b18" opacity=".35" />
      <path
        d="M88 62 Q66 32 91 16L113 57M190 57Q216 25 225 38L213 80"
        fill="#e6c4ed"
        stroke="#bca0d5"
        strokeWidth="5"
      />
      <path
        d="M67 153Q24 138 26 171Q29 191 63 186M231 153Q270 102 279 128Q286 148 236 190"
        fill="#94c755"
        stroke="#729c3a"
        strokeWidth="3"
      />
      <path
        d="M96 259L81 285Q102 302 129 285L131 263M175 264L179 286Q209 300 223 283L207 254"
        fill="#92be4f"
      />
      <path
        d="M58 145Q49 57 141 51Q239 40 241 144L235 227Q227 280 153 282Q70 286 60 235Z"
        fill="url(#body)"
        stroke="#a3d064"
        strokeWidth="3"
      />
      <ellipse cx="150" cy="228" rx="58" ry="41" fill="url(#belly)" />
      <ellipse cx="114" cy="124" rx="31" ry="35" fill="#fffbed" />
      <ellipse cx="184" cy="124" rx="31" ry="35" fill="#fffbed" />
      <ellipse cx="122" cy="128" rx="13" ry="18" fill="#30223c" />
      <ellipse cx="176" cy="128" rx="13" ry="18" fill="#30223c" />
      <circle cx="126" cy="121" r="5" fill="white" />
      <circle cx="180" cy="121" r="5" fill="white" />
      <ellipse cx="87" cy="165" rx="17" ry="9" fill="#d8a080" opacity=".65" />
      <ellipse cx="207" cy="165" rx="17" ry="9" fill="#d8a080" opacity=".65" />
      <path
        d={happy ? "M113 171Q151 234 191 169Z" : "M113 174Q150 218 188 174Z"}
        fill="#423047"
      />
      <path
        d="M128 181L137 199L147 181M166 180L175 197L182 177"
        fill="#fff8e8"
      />
      <path d="M134 206Q152 190 173 205" fill="#df85a0" />
      <circle cx="77" cy="212" r="5" fill="#7da847" />
      <circle cx="219" cy="219" r="7" fill="#7da847" />
    </svg>
  );
}
export function PartyScene({
  count = 0,
  hero = false,
}: {
  count?: number;
  hero?: boolean;
}) {
  return (
    <div
      className={"party-scene " + (hero ? "hero-scene" : "")}
      aria-label={`Party scene with ${count} of 8 foods ready`}
    >
      <div className="moon" />
      <div className="scene-stars">
        ✧ <span>✦</span> ✧
      </div>
      <svg className="bunting" viewBox="0 0 600 100" aria-hidden="true">
        <path
          d="M0 3Q300 155 600 0"
          fill="none"
          stroke="#9982be"
          strokeWidth="2"
        />
        {Array.from({ length: 9 }, (_, i) => (
          <path
            key={i}
            d={`M${i * 70} ${15 + Math.sin((i / 8) * Math.PI) * 52}l24 34 19-27Z`}
            fill={i % 2 ? "#a2c969" : "#a37bbe"}
          />
        ))}
      </svg>
      <div className="ghost ghost-one">👻</div>
      <div className="ghost ghost-two">✦</div>
      <motion.div
        className="monster-wrap"
        animate={{ y: [0, -9, 0], rotate: [-2, 1, -2] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <Hamish happy={count === 8} />
      </motion.div>
      <div className="scene-pumpkin">🎃</div>
      <div className="scene-pumpkin second">🎃</div>
      <div className="party-table">
        <div className="table-food">
          {(hero
            ? ["🧁", "🍕", "🍍", "🧀"]
            : ["🧁", "🥐", "🧀", "🍿", "🥪", "🍍", "🥕", "🍕"].slice(0, count)
          ).map((x, i) => (
            <span key={i}>{x}</span>
          ))}
        </div>
        <div className="table-top" />
        <div className="table-cloth" />
        <div className="table-leg left" />
        <div className="table-leg right" />
      </div>
      <div className="scene-floor" />
    </div>
  );
}
