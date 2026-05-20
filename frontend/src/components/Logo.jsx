/** Logo integre (pas de fichier externe) — affichage garanti */
export default function Logo({ className = '', height = 44 }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 220 48"
      height={height}
      className={className}
      role="img"
      aria-label="Livres Gourmands"
    >
      <defs>
        <linearGradient id="lg-book" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8b5a3c" />
          <stop offset="100%" stopColor="#5c3820" />
        </linearGradient>
        <linearGradient id="lg-spine" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#c45c26" />
          <stop offset="100%" stopColor="#a04820" />
        </linearGradient>
      </defs>
      <g transform="translate(2,4)">
        <rect x="4" y="2" width="32" height="38" rx="3" fill="url(#lg-book)" />
        <rect x="4" y="2" width="7" height="38" rx="2" fill="url(#lg-spine)" />
        <path
          d="M14 12h18M14 18h14M14 24h16M14 30h12"
          stroke="#f5ebe0"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.85"
          fill="none"
        />
        <circle cx="34" cy="10" r="7" fill="#c45c26" />
        <path
          d="M32 10h4M34 8v4"
          stroke="#fff"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />
      </g>
      <text
        x="48"
        y="22"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="18"
        fontWeight="700"
        fill="#2c2419"
      >
        Livres
      </text>
      <text
        x="48"
        y="40"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="18"
        fontWeight="700"
        fill="#8b5a3c"
      >
        Gourmands
      </text>
      <text
        x="48"
        y="46"
        fontFamily="system-ui, sans-serif"
        fontSize="7"
        fill="#7a7268"
        letterSpacing="1.2"
      >
        LIVRES DE CUISINE
      </text>
    </svg>
  );
}
