import { CardDefinition, DifficultyConfig } from '../types';

export const CARD_BACK_SVG = `
  <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-sm">
    <defs>
      <radialGradient id="cardBackGrad" cx="40%" cy="35%" r="70%">
        <stop offset="0%" stop-color="#a7f3d0"/>
        <stop offset="100%" stop-color="#0f766e"/>
      </radialGradient>
    </defs>
    <circle cx="50" cy="50" r="46" fill="url(#cardBackGrad)" stroke="#115e59" stroke-width="2"/>
    <!-- 葉子與爪印圖案 -->
    <ellipse cx="50" cy="56" rx="13" ry="11" fill="#fef3c7"/>
    <circle cx="34" cy="38" r="6" fill="#fef3c7"/><circle cx="46" cy="30" r="6" fill="#fef3c7"/>
    <circle cx="58" cy="30" r="6" fill="#fef3c7"/><circle cx="68" cy="38" r="6" fill="#fef3c7"/>
    <path d="M22 18 A 42 42 0 0 1 52 8" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" opacity="0.5"/>
  </svg>
`;

export const ANIMAL_CARDS: CardDefinition[] = [
  {
    id: 'fox',
    name: '狐狸小橘',
    movie: '森林',
    color: '#f97316',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><polygon points="22,40 30,12 44,34" fill="#f97316"/><polygon points="78,40 70,12 56,34" fill="#f97316"/>
<polygon points="27,36 31,20 39,33" fill="#fde68a"/><polygon points="73,36 69,20 61,33" fill="#fde68a"/>
<path d="M18 48 Q50 20 82 48 Q80 78 50 88 Q20 78 18 48 Z" fill="#f97316"/>
<path d="M30 62 Q50 92 70 62 Q60 74 50 76 Q40 74 30 62 Z" fill="#fff7ed"/><circle cx="38" cy="54" r="4" fill="#2b2118"/><circle cx="37" cy="52.5" r="1.4" fill="#fff"/><circle cx="62" cy="54" r="4" fill="#2b2118"/><circle cx="61" cy="52.5" r="1.4" fill="#fff"/><ellipse cx="50" cy="72" rx="5" ry="3.5" fill="#2b2118"/></svg>`,
  },
  {
    id: 'owl',
    name: '貓頭鷹咕咕',
    movie: '夜空',
    color: '#8b5cf6',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><path d="M20 30 L32 40 L22 44 Z M80 30 L68 40 L78 44 Z" fill="#6d28d9"/>
<ellipse cx="50" cy="58" rx="32" ry="34" fill="#8b5cf6"/><ellipse cx="50" cy="70" rx="18" ry="18" fill="#ede9fe"/>
<circle cx="37" cy="48" r="11" fill="#fff"/><circle cx="63" cy="48" r="11" fill="#fff"/><circle cx="37" cy="48" r="5" fill="#2b2118"/><circle cx="36" cy="46.5" r="1.8" fill="#fff"/><circle cx="63" cy="48" r="5" fill="#2b2118"/><circle cx="62" cy="46.5" r="1.8" fill="#fff"/><polygon points="45,58 55,58 50,66" fill="#f59e0b"/></svg>`,
  },
  {
    id: 'frog',
    name: '青蛙呱呱',
    movie: '池塘',
    color: '#22c55e',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><circle cx="32" cy="34" r="13" fill="#22c55e"/><circle cx="68" cy="34" r="13" fill="#22c55e"/>
<circle cx="32" cy="33" r="8" fill="#fff"/><circle cx="68" cy="33" r="8" fill="#fff"/><circle cx="32" cy="33" r="4" fill="#2b2118"/><circle cx="31" cy="31.5" r="1.4" fill="#fff"/><circle cx="68" cy="33" r="4" fill="#2b2118"/><circle cx="67" cy="31.5" r="1.4" fill="#fff"/>
<ellipse cx="50" cy="62" rx="38" ry="26" fill="#22c55e"/><path d="M32 66 Q50 80 68 66" stroke="#14532d" stroke-width="3" fill="none" stroke-linecap="round"/>
<circle cx="26" cy="64" r="5" fill="#86efac"/><circle cx="74" cy="64" r="5" fill="#86efac"/></svg>`,
  },
  {
    id: 'bunny',
    name: '兔兔棉花',
    movie: '草原',
    color: '#f9a8d4',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><ellipse cx="38" cy="24" rx="8" ry="20" fill="#fff"/><ellipse cx="62" cy="24" rx="8" ry="20" fill="#fff"/>
<ellipse cx="38" cy="26" rx="4" ry="14" fill="#f9a8d4"/><ellipse cx="62" cy="26" rx="4" ry="14" fill="#f9a8d4"/>
<circle cx="50" cy="60" r="30" fill="#fff" stroke="#fbcfe8" stroke-width="3"/><circle cx="40" cy="56" r="4" fill="#2b2118"/><circle cx="39" cy="54.5" r="1.4" fill="#fff"/><circle cx="60" cy="56" r="4" fill="#2b2118"/><circle cx="59" cy="54.5" r="1.4" fill="#fff"/>
<path d="M46 66 L50 70 L54 66" stroke="#db2777" stroke-width="2.5" fill="none"/><ellipse cx="30" cy="66" rx="5" ry="3" fill="#fbcfe8"/><ellipse cx="70" cy="66" rx="5" ry="3" fill="#fbcfe8"/></svg>`,
  },
  {
    id: 'bear',
    name: '熊熊可可',
    movie: '山林',
    color: '#a16207',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><circle cx="26" cy="32" r="11" fill="#a16207"/><circle cx="74" cy="32" r="11" fill="#a16207"/>
<circle cx="26" cy="32" r="5" fill="#fde68a"/><circle cx="74" cy="32" r="5" fill="#fde68a"/>
<circle cx="50" cy="56" r="32" fill="#a16207"/><ellipse cx="50" cy="68" rx="14" ry="10" fill="#fde68a"/><circle cx="38" cy="52" r="4" fill="#2b2118"/><circle cx="37" cy="50.5" r="1.4" fill="#fff"/><circle cx="62" cy="52" r="4" fill="#2b2118"/><circle cx="61" cy="50.5" r="1.4" fill="#fff"/><ellipse cx="50" cy="64" rx="5" ry="4" fill="#2b2118"/></svg>`,
  },
  {
    id: 'cat',
    name: '花貓斑斑',
    movie: '屋頂',
    color: '#64748b',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><polygon points="22,46 24,14 44,30" fill="#64748b"/><polygon points="78,46 76,14 56,30" fill="#64748b"/>
<circle cx="50" cy="56" r="32" fill="#94a3b8"/><path d="M40 26 L44 40 M50 24 L50 38 M60 26 L56 40" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
<ellipse cx="38" cy="54" rx="5" ry="7" fill="#facc15"/><ellipse cx="62" cy="54" rx="5" ry="7" fill="#facc15"/><rect x="36.5" y="49" width="3" height="10" fill="#1f2937"/><rect x="60.5" y="49" width="3" height="10" fill="#1f2937"/>
<polygon points="46,64 54,64 50,69" fill="#f472b6"/><path d="M20 66 H36 M64 66 H80" stroke="#334155" stroke-width="2"/></svg>`,
  },
  {
    id: 'penguin',
    name: '企鵝搖搖',
    movie: '冰原',
    color: '#0ea5e9',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><ellipse cx="50" cy="56" rx="30" ry="36" fill="#1e293b"/><ellipse cx="50" cy="64" rx="20" ry="26" fill="#f8fafc"/>
<circle cx="40" cy="44" r="4" fill="#2b2118"/><circle cx="39" cy="42.5" r="1.4" fill="#fff"/><circle cx="60" cy="44" r="4" fill="#2b2118"/><circle cx="59" cy="42.5" r="1.4" fill="#fff"/><polygon points="44,52 56,52 50,60" fill="#f59e0b"/><rect x="24" y="30" width="52" height="8" rx="4" fill="#0ea5e9"/><circle cx="50" cy="22" r="6" fill="#0ea5e9"/></svg>`,
  },
  {
    id: 'octopus',
    name: '章魚墨墨',
    movie: '海底',
    color: '#ec4899',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><path d="M20 50 Q20 14 50 14 Q80 14 80 50 Z" fill="#ec4899"/>
<path d="M22 50 q4 22 -6 32 M36 50 q2 24 -4 34 M50 50 q0 26 0 34 M64 50 q-2 24 4 34 M78 50 q-4 22 6 32" stroke="#ec4899" stroke-width="8" fill="none" stroke-linecap="round"/>
<circle cx="40" cy="38" r="4" fill="#2b2118"/><circle cx="39" cy="36.5" r="1.4" fill="#fff"/><circle cx="60" cy="38" r="4" fill="#2b2118"/><circle cx="59" cy="36.5" r="1.4" fill="#fff"/><circle cx="32" cy="26" r="3" fill="#fbcfe8"/><circle cx="68" cy="24" r="4" fill="#fbcfe8"/></svg>`,
  },
  {
    id: 'hedgehog',
    name: '刺蝟栗子',
    movie: '落葉林',
    color: '#92400e',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><path d="M14 66 L18 40 L26 52 L28 28 L38 46 L44 22 L50 44 L58 24 L62 46 L72 30 L72 54 L84 46 L82 70 Z" fill="#92400e"/>
<ellipse cx="54" cy="66" rx="28" ry="20" fill="#fde68a"/><circle cx="56" cy="60" r="4" fill="#2b2118"/><circle cx="55" cy="58.5" r="1.4" fill="#fff"/><circle cx="80" cy="66" r="5" fill="#2b2118"/><ellipse cx="44" cy="72" rx="5" ry="3" fill="#fca5a5"/></svg>`,
  },
  {
    id: 'panda',
    name: '熊貓圓圓',
    movie: '竹林',
    color: '#10b981',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><circle cx="26" cy="30" r="11" fill="#111827"/><circle cx="74" cy="30" r="11" fill="#111827"/>
<circle cx="50" cy="56" r="32" fill="#fff" stroke="#e5e7eb" stroke-width="2"/>
<ellipse cx="37" cy="52" rx="9" ry="11" fill="#111827" transform="rotate(-20 37 52)"/><ellipse cx="63" cy="52" rx="9" ry="11" fill="#111827" transform="rotate(20 63 52)"/>
<circle cx="38" cy="52" r="3.5" fill="#fff"/><circle cx="62" cy="52" r="3.5" fill="#fff"/><ellipse cx="50" cy="66" rx="5" ry="3.5" fill="#111827"/>
<path d="M78 70 L92 46" stroke="#10b981" stroke-width="5" stroke-linecap="round"/><ellipse cx="90" cy="52" rx="6" ry="2.5" fill="#34d399" transform="rotate(-50 90 52)"/></svg>`,
  },
  {
    id: 'whale',
    name: '鯨魚藍藍',
    movie: '大海',
    color: '#3b82f6',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><path d="M12 56 Q14 26 50 28 Q80 30 82 54 L94 42 L92 66 L82 60 Q74 82 44 80 Q12 78 12 56 Z" fill="#3b82f6"/>
<path d="M20 62 Q46 76 76 62 Q70 76 46 76 Q24 74 20 62 Z" fill="#bfdbfe"/><circle cx="34" cy="50" r="4" fill="#2b2118"/><circle cx="33" cy="48.5" r="1.4" fill="#fff"/>
<path d="M44 26 Q42 12 36 8 M44 26 Q46 12 52 8" stroke="#60a5fa" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`,
  },
  {
    id: 'chick',
    name: '小雞啾啾',
    movie: '農場',
    color: '#facc15',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><path d="M44 20 Q50 8 56 20" stroke="#facc15" stroke-width="5" fill="none" stroke-linecap="round"/>
<circle cx="50" cy="56" r="32" fill="#facc15"/><circle cx="40" cy="50" r="4" fill="#2b2118"/><circle cx="39" cy="48.5" r="1.4" fill="#fff"/><circle cx="60" cy="50" r="4" fill="#2b2118"/><circle cx="59" cy="48.5" r="1.4" fill="#fff"/><polygon points="44,58 56,58 50,66" fill="#f97316"/>
<ellipse cx="22" cy="62" rx="8" ry="12" fill="#eab308" transform="rotate(25 22 62)"/><ellipse cx="78" cy="62" rx="8" ry="12" fill="#eab308" transform="rotate(-25 78 62)"/>
<path d="M18 92 Q50 74 82 92" fill="#fde68a"/></svg>`,
  },
  {
    id: 'turtle',
    name: '烏龜慢慢',
    movie: '河岸',
    color: '#16a34a',
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><ellipse cx="50" cy="58" rx="34" ry="24" fill="#16a34a"/><path d="M50 36 L62 48 L56 64 L44 64 L38 48 Z" fill="#4ade80"/>
<path d="M30 48 L38 48 M62 48 L72 50 M44 64 L36 76 M56 64 L64 76" stroke="#4ade80" stroke-width="4"/>
<circle cx="86" cy="56" r="11" fill="#86efac"/><circle cx="90" cy="53" r="2.8" fill="#2b2118"/><circle cx="89" cy="51.5" r="1.0" fill="#fff"/><ellipse cx="26" cy="80" rx="7" ry="5" fill="#86efac"/><ellipse cx="72" cy="80" rx="7" ry="5" fill="#86efac"/></svg>`,
  },
];

export const DIFFICULTY_PRESETS: Record<DifficultyConfig['id'], DifficultyConfig> = {
  easy: {
    id: 'easy',
    name: '輕鬆 (6 對)',
    pairs: 6,
    gridCols: 'grid-cols-3 sm:grid-cols-4',
    gridClass: 'grid-cols-3 sm:grid-cols-4 max-w-[380px]',
    description: '12 張卡牌，適合熱身或小朋友遊玩'
  },
  classic: {
    id: 'classic',
    name: '經典 (8 對)',
    pairs: 8,
    gridCols: 'grid-cols-4',
    gridClass: 'grid-cols-4 max-w-[460px]',
    description: '16 張卡牌 4x4 經典配置，考驗記憶力'
  },
  expert: {
    id: 'expert',
    name: '挑戰 (10 對)',
    pairs: 10,
    gridCols: 'grid-cols-4 sm:grid-cols-5',
    gridClass: 'grid-cols-4 sm:grid-cols-5 max-w-[540px]',
    description: '20 張卡牌，加入更多動物夥伴'
  }
};
