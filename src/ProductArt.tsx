import type { ReactNode } from "react";
import type { ProductId } from "./shop";

/** Flat illustrations drawn for the Supermarket Challenge. Each shows what ONE price buys. */
const T = (x: number, y: number, s: number, text: string, fill = "#fff") => (
  <text x={x} y={y} fontSize={s} fontWeight={800} fill={fill} textAnchor="middle" fontFamily="inherit">{text}</text>
);
const ART: Record<ProductId, ReactNode> = {
  bread: <>
    <path d="M14 72c0-26 20-42 46-42s46 16 46 42v20a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8z" fill="#c9822f" />
    <path d="M22 68c0-20 17-31 38-31s38 11 38 31" fill="#e6a85a" />
    <path d="M40 44l9 13M58 40l9 13M76 44l9 13" stroke="#a9611f" strokeWidth={5} strokeLinecap="round" />
  </>,
  milk: <>
    <path d="M36 34l9-18h30l9 18z" fill="#d7e3f4" />
    <rect x={52} y={10} width={16} height={8} rx={2} fill="#b8c8de" />
    <rect x={36} y={34} width={48} height={74} rx={3} fill="#fff" stroke="#c4d2e6" strokeWidth={2} />
    <rect x={36} y={56} width={48} height={24} fill="#2f6fd6" />
    {T(60, 73, 13, "MILK")}{T(60, 100, 12, "1 L", "#2f6fd6")}
  </>,
  apple: <>
    <path d="M60 40c-8-7-34-8-38 17-4 24 13 48 28 48 4 0 7-2 10-2s6 2 10 2c15 0 32-24 28-48-4-25-30-24-38-17z" fill="#dd3b33" />
    <path d="M60 41c0-9 3-17 9-23" stroke="#6b3e1f" strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d="M67 30c6-10 19-11 23-6-4 9-15 11-23 6z" fill="#3f9c48" />
    <ellipse cx={42} cy={60} rx={6} ry={11} fill="#fff" opacity={0.3} />
  </>,
  banana: <>
    <path d="M24 34c2 38 30 62 70 56 8-1 12-7 9-11-30 7-56-12-64-46-2-7-15-8-15 1z" fill="#f4c430" />
    <path d="M33 42c7 28 29 44 60 42" stroke="#d29c12" strokeWidth={3} fill="none" />
    <path d="M21 31l7-7 9 6-5 7z" fill="#6b4a1f" />
  </>,
  eggs: <>
    {[30, 60, 90].map((x) => <ellipse key={x} cx={x} cy={52} rx={12} ry={15} fill="#f3e3c8" stroke="#dcc6a0" />)}
    {[30, 60, 90].map((x) => <ellipse key={x} cx={x} cy={64} rx={13} ry={16} fill="#fbf1de" stroke="#dcc6a0" />)}
    <path d="M10 66h100l-8 34H18z" fill="#b9a07b" />
    <path d="M10 66h100" stroke="#9c845f" strokeWidth={4} />
    {T(60, 92, 13, "6 EGGS")}
  </>,
  cheese: <>
    <path d="M12 68 84 34l26 16-72 34z" fill="#ffd95a" />
    <path d="M12 68l26 16v20L12 88z" fill="#f2b632" />
    <path d="M38 84l72-34v20L38 104z" fill="#e8a51c" />
    <ellipse cx={60} cy={84} rx={5} ry={4} fill="#c98a12" /><ellipse cx={86} cy={70} rx={4} ry={3} fill="#c98a12" />
    <ellipse cx={58} cy={58} rx={6} ry={3} fill="#f2b632" /><ellipse cx={80} cy={48} rx={4} ry={2} fill="#f2b632" />
    <path d="M30 64l60-28" stroke="#d6453d" strokeWidth={8} opacity={0.85} />
  </>,
  cereal: <>
    <rect x={84} y={18} width={12} height={90} fill="#d9661c" />
    <rect x={28} y={12} width={58} height={96} rx={3} fill="#ff8a3d" />
    {T(57, 32, 12, "CEREAL")}
    <path d="M36 66h42a21 16 0 0 1-42 0z" fill="#fff" />
    {[42, 50, 58, 66, 73, 47, 62].map((x, i) => <circle key={i} cx={x} cy={i > 4 ? 56 : 62} r={4.5} fill="#f6c45d" />)}
  </>,
  juice: <>
    <path d="M36 34l9-18h30l9 18z" fill="#ffe0b8" />
    <rect x={52} y={10} width={16} height={8} rx={2} fill="#f2c48a" />
    <rect x={36} y={34} width={48} height={74} rx={3} fill="#ff9b2f" />
    <circle cx={60} cy={62} r={13} fill="#ffcf4a" /><path d="M60 49c4-7 11-7 14-4-4 6-10 7-14 4z" fill="#3f9c48" />
    {T(60, 92, 12, "JUICE")}{T(60, 104, 9, "1 L")}
  </>,
  potatoes: <>
    <path d="M30 32h60l10 68a6 6 0 0 1-6 6H26a6 6 0 0 1-6-6z" fill="#efe1c3" stroke="#d6c29b" strokeWidth={2} />
    {[[42, 58], [64, 54], [50, 78], [74, 76], [38, 94], [62, 96], [84, 92]].map(([x, y]) => <ellipse key={`${x}${y}`} cx={x} cy={y} rx={11} ry={8} fill="#b8844a" />)}
    <rect x={40} y={22} width={40} height={12} rx={3} fill="#9c7a3f" />
    <rect x={70} y={62} width={34} height={20} rx={4} fill="#fff" stroke="#9c7a3f" />
    {T(87, 77, 12, "1 kg", "#6b4a1f")}
  </>,
  pasta: <>
    <path d="M32 12h56l4 96H28z" fill="#2f6fd6" />
    {T(60, 32, 12, "PASTA")}
    <rect x={38} y={42} width={44} height={50} rx={6} fill="#fff6dc" />
    {[[48, 54], [66, 52], [56, 68], [74, 70], [46, 80], [64, 84]].map(([x, y]) => <rect key={`${x}${y}`} x={x - 7} y={y - 3.5} width={14} height={7} rx={2} fill="#efbf5a" transform={`rotate(-30 ${x} ${y})`} />)}
  </>,
  chocolate: <g transform="rotate(-12 60 60)">
    <rect x={14} y={34} width={92} height={52} rx={4} fill="#6b3a24" />
    {[30, 46].map((x) => <path key={x} d={`M${x} 34v52`} stroke="#4f2a19" strokeWidth={2} />)}
    <path d="M14 60h46" stroke="#4f2a19" strokeWidth={2} />
    <rect x={58} y={30} width={50} height={60} rx={4} fill="#7b4bd1" />
    {T(83, 65, 12, "CHOC")}
  </g>,
  water: <>
    <rect x={50} y={8} width={20} height={11} rx={2} fill="#2f6fd6" />
    <path d="M48 19h24v8c10 6 14 14 14 24v50a6 6 0 0 1-6 6H40a6 6 0 0 1-6-6V51c0-10 4-18 14-24z" fill="#d6ecfc" stroke="#8cc2ee" strokeWidth={2} />
    <rect x={34} y={58} width={52} height={24} fill="#2a8ae0" />
    {T(60, 75, 12, "WATER")}{T(60, 98, 11, "1 L", "#2a8ae0")}
  </>,
};
export default function ProductArt({ id, className }: { id: ProductId; className?: string }) {
  return <svg className={className} viewBox="0 0 120 120" aria-hidden="true" focusable="false">{ART[id]}</svg>;
}
