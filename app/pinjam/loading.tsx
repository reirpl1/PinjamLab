export default function PinjamLoading() {
  return (
    <div className="mx-auto max-w-xl animate-pulse p-6">
      <div className="mb-2 h-7 w-64 rounded bg-slate-200" />
      <div className="mb-6 h-3 w-56 rounded bg-slate-200" />

      <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5">
        {[1, 2, 3, 4].map((i) => (
          <div key={i}>
            <div className="mb-2 h-3 w-28 rounded bg-slate-200" />
            <div className="h-10 w-full rounded bg-slate-100" />
          </div>
        ))}

        <div className="grid grid-cols-2 gap-3">
          <div className="h-10 rounded bg-slate-100" />
          <div className="h-10 rounded bg-slate-100" />
        </div>

        <div className="h-11 rounded bg-slate-200" />
      </div>
    </div>
  );
}
