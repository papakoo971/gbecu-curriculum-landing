import Timeline from './Timeline';

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-brand-50 to-white">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 lg:grid-cols-3 lg:py-16">
        <div className="lg:col-span-1">
          <p className="mb-2 text-sm font-semibold text-brand-600">2027</p>
          <h1 className="text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
            학교교육과정 도움자료
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600">
            학교교육과정, 함께 설계하고 성장하는 교육. 준비부터 평가·환류까지
            단계별 자료를 한곳에서 확인하세요.
          </p>
        </div>
        <div className="lg:col-span-2">
          <Timeline />
        </div>
      </div>
    </section>
  );
}
