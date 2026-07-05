export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col gap-2 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-slate-700">경상북도교육청 교육과정정책과</p>
            <p className="mt-1">
              경상북도 안동시 풍천면 도청대로 511 · Tel. 054-805-3000
            </p>
          </div>
          <p className="text-xs text-slate-400">
            Copyright © Gyeongsangbuk-do Office of Education. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
