export default function PeminjamanLoading() {
  return (
    <div className="mx-auto max-w-5xl animate-pulse p-6">
      <div className="mb-2 h-7 w-60 rounded bg-slate-200" />
      <div className="mb-6 h-3 w-72 max-w-full rounded bg-slate-200" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-36 rounded-xl border border-slate-200 bg-slate-100"
          />
        ))}
      </div>
    </div>
  );
}
