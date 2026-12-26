/** One red thread ties a wedding invitation to a vocabulary flashcard. */
export function HeroArt() {
  return (
    <svg viewBox="0 0 640 540" role="img" aria-labelledby="art-title" className="art">
      <title id="art-title">Một sợi chỉ đỏ nối tấm thiệp cưới với thẻ học từ vựng</title>
      <defs>
        <linearGradient id="paper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#fff3d6" />
        </linearGradient>
        <linearGradient id="red" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d8262f" />
          <stop offset="1" stopColor="#b3141f" />
        </linearGradient>
      </defs>
      <circle cx="350" cy="262" r="244" fill="#ffc21f" />
      <path d="M-20 420C70 470 60 300 170 330M240 380C262 440 290 474 330 474S420 440 450 380M560 400C590 460 620 452 660 430" fill="none" stroke="#c81e2b" strokeWidth="6" strokeLinecap="round" />

      <g transform="rotate(-8 200 250)">
        <path d="M88 82h236v340H88z" fill="#c98f00" opacity=".45" transform="translate(16 18)" />
        <rect x="88" y="82" width="236" height="340" rx="6" fill="url(#red)" />
        <rect x="104" y="98" width="204" height="308" rx="3" fill="url(#paper)" />
        <rect x="113" y="107" width="186" height="290" rx="2" fill="none" stroke="#c81e2b" strokeWidth="1.5" />
        <path d="M113 107h44c-4 26-18 40-44 44zM299 107h-44c4 26 18 40 44 44zM113 397h44c-4-26-18-40-44-44zM299 397h-44c4-26 18-40 44-44z" fill="#c81e2b" />
        <g textAnchor="middle" fill="#1d1a2b">
          <text x="206" y="180" fontSize="17">Thiệp mời cưới</text>
          <text x="206" y="231" fontSize="32" fontWeight="800" fill="#b3141f">Minh Quân</text>
          <text x="206" y="262" fontSize="22" fill="#b3141f">&amp;</text>
          <text x="206" y="298" fontSize="32" fontWeight="800" fill="#b3141f">Thu Hà</text>
          <text x="206" y="338" fontSize="16">Trân trọng kính mời</text>
        </g>
      </g>

      <g transform="rotate(7 460 330)">
        <rect x="334" y="222" width="258" height="196" rx="16" fill="#c98f00" opacity=".45" transform="translate(12 16)" />
        <rect x="346" y="206" width="258" height="196" rx="16" fill="#1d1a2b" />
        <rect x="334" y="222" width="258" height="196" rx="16" fill="url(#paper)" />
        <text x="358" y="276" fontSize="38" fontWeight="800" fill="#1d1a2b">thread</text>
        <text x="358" y="306" fontSize="18" fill="#1d1a2b">sợi chỉ; mạch nối</text>
        <path d="M358 326h210" stroke="#1d1a2b" strokeOpacity=".2" strokeWidth="2" />
        <text x="358" y="358" fontSize="17" fill="#1d1a2b">One <tspan fontWeight="800" fill="#b3141f">thread</tspan> links them.</text>
        <text x="358" y="388" fontSize="15" fill="#1d1a2b" opacity=".75">Ôn lại sau 3 ngày</text>
      </g>

      <g transform="translate(0 22)" fill="none" stroke="#c81e2b" strokeWidth="6" strokeLinejoin="round">
        <path d="M330 452c-34-40-62-14-46 6 12 14 34 8 46-6 34-40 62-14 46 6-12 14-34 8-46-6z" />
        <path d="M330 452l-22 46M330 452l24 44" strokeLinecap="round" />
      </g>
      <circle cx="330" cy="474" r="8" fill="#8f0f18" />
    </svg>
  );
}
