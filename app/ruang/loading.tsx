export default function DaftarRuangLoading() {
  return (
    <div className="mx-auto max-w-6xl animate-pulse p-6">
      <div className="mb-5 h-7 w-56 rounded bg-slate-200" />

      <div className="mb-5 flex gap-2">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-9 w-20 rounded bg-slate-200" />
        ))}
      </div>

      <div className="mb-4 h-3 w-28 rounded bg-slate-200" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-44 rounded-xl border border-slate-200 bg-slate-100"
          />
        ))}
      </div>
    </div>
  );
}
