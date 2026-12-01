export default function PeminjamanLoading() {
  return (
    <div className="mx-auto max-w-5xl p-6 animate-pulse">
      <div className="mb-2 h-8 w-72 bg-slate-200 rounded-md"></div>
      <div className="mb-6 h-4 w-96 bg-slate-200 rounded-md"></div>

      <div className="mb-4 h-4 w-32 bg-slate-200 rounded-md"></div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="h-40 rounded-xl border border-slate-200 bg-slate-50 p-5"
          ></div>
        ))}
      </div>
    </div>
  );
}
