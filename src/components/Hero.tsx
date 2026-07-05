import Timeline from './Timeline';

function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 340 180"
      className="h-auto w-full max-w-sm"
      aria-hidden
    >
      {/* 바닥 그림자 */}
      <ellipse cx="185" cy="168" rx="140" ry="8" fill="#dbe7f5" />

      {/* 화분 + 식물 */}
      <path d="M52 148h24l-3 22H55l-3-22z" fill="#e8c9a8" />
      <path
        d="M64 148c-2-14-10-22-18-26 6 12 8 18 10 26h8z"
        fill="#8fce9f"
      />
      <path
        d="M64 148c0-16 6-26 14-32-3 13-5 22-6 32h-8z"
        fill="#5cb877"
      />
      <path d="M63 148c-1-10-1-20 1-30 2 10 2 20 1 30h-2z" fill="#3f9e60" />

      {/* 책 3권 */}
      <rect x="96" y="78" width="26" height="88" rx="3" fill="#2f6fd0" />
      <rect x="100" y="90" width="18" height="6" rx="2" fill="#ffffff" opacity="0.7" />
      <rect x="126" y="64" width="28" height="102" rx="3" fill="#9db8dd" />
      <rect x="131" y="76" width="18" height="6" rx="2" fill="#ffffff" opacity="0.8" />
      <rect x="158" y="96" width="18" height="70" rx="3" fill="#f0b445" />

      {/* 노트북 */}
      <rect x="196" y="86" width="112" height="72" rx="6" fill="#7d8ea6" />
      <rect x="203" y="93" width="98" height="58" rx="3" fill="#eef7f2" />
      <rect x="212" y="102" width="44" height="7" rx="3.5" fill="#bfe3d2" />
      <rect x="212" y="116" width="72" height="5" rx="2.5" fill="#d7e6f5" />
      <rect x="212" y="127" width="60" height="5" rx="2.5" fill="#d7e6f5" />
      <rect x="212" y="138" width="68" height="5" rx="2.5" fill="#d7e6f5" />
      <path d="M182 158h140l-8 10H190l-8-10z" fill="#aebdd1" />
      <rect x="182" y="166" width="140" height="4" rx="2" fill="#8fa2ba" />

      {/* 배경 점 장식 */}
      <circle cx="300" cy="40" r="10" fill="#dce9f8" />
      <circle cx="40" cy="60" r="6" fill="#dce9f8" />
      <circle cx="240" cy="24" r="4" fill="#cfe0f4" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="bg-[#e9f1fa]">
      <div className="mx-auto grid max-w-[1400px] items-stretch gap-8 px-5 py-10 lg:grid-cols-[2fr_3fr]">
        <div className="flex flex-col justify-between py-2 pl-2">
          <div>
            <p className="text-3xl font-extrabold tracking-tight text-brand-900 sm:text-4xl">
              2027
            </p>
            <h1 className="mt-1 text-4xl font-extrabold leading-tight text-brand-900 sm:text-5xl">
              학교교육과정 도움자료
            </h1>
            <p className="mt-5 text-base font-medium text-slate-700 sm:text-lg">
              학교교육과정, 함께 설계하고 성장하는 교육
            </p>
          </div>
          <div className="mt-8 flex justify-center lg:justify-end lg:pr-8">
            <HeroIllustration />
          </div>
        </div>
        <div>
          <Timeline />
        </div>
      </div>
    </section>
  );
}
