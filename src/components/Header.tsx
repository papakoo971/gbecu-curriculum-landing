export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-[1400px] items-center gap-2.5 px-5 py-3">
        {/* 로고 파일: public/logo.png 에 저장하면 표시됩니다 */}
        <img
          src={`${import.meta.env.BASE_URL}logo.png`}
          alt="경상북도교육청 로고"
          className="h-9 w-auto"
        />
        <span className="text-lg font-bold text-slate-900">
          경상북도교육청
        </span>
      </div>
    </header>
  );
}
