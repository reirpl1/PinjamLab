export default function CekLoading() {
  return (
    <div className="mx-auto max-w-4xl animate-pulse p-6">
      <div className="mb-2 h-7 w-52 rounded bg-slate-200" />
      <div className="mb-6 h-3 w-72 max-w-full rounded bg-slate-200" />

      <div className="mb-6 rounded-xl border border-slate-200 bg-white p-4">
        <div className="h-10 rounded bg-slate-100" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {[1, 2].map((i) => (
          <div
            key={i}
            className="h-32 rounded-xl border border-slate-200 bg-slate-100"
          />
        ))}
      </div>
    </div>
  );
}
