export default function Footer() {
  return (
    <footer className="bg-brand-900 text-white">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-2 px-5 py-4 text-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="font-semibold">경상북도교육청연구원</span>
          <span className="text-white/40" aria-hidden>|</span>
          <span>Tel. 054-840-2100</span>
          <span className="text-white/40" aria-hidden>|</span>
          <span>Fax. 054-859-4107</span>
        </div>
        <p className="text-xs text-white/80">
          Copyright © Gyeongsangbuk-do Office of Education. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
