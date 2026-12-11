// Logo do HeyChat redesenhada em vetor a partir da imagem original (planejamento/logo-heychat.jpg).
export function LogoMark({ className = "h-8" }: { className?: string }) {
  return (
    <svg viewBox="-4 -4 108 101" className={className} aria-hidden>
      <path d="M2 22 L20 2 H86 Q93 2 94 9 L99 72 L82 91 H9 Q2 91 2 84 Z" fill="currentColor" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
      <path d="M28 7 H84 Q88 7 88.5 11 L92.5 64 Q93 69 88 69 H35 Q31 69 30.5 65 L24.5 12 Q24 7 28 7 Z" fill="#fff" />
      <path d="M78.5 37 L58 23 V31.5 C47 31.5 38.5 38 37.5 47.5 C42.5 43.5 49.5 41.8 58 42.3 V51.5 Z" fill="currentColor" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 text-black ${className}`}>
      <LogoMark />
      <span className="font-logo text-[0.95rem] font-bold leading-[0.9]">
        Hey<br />Chat
      </span>
    </span>
  );
}
