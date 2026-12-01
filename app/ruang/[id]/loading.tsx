export default function DetailRuangLoading() {
  return (
    <div className="mx-auto max-w-4xl animate-pulse p-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="mb-3 h-4 w-20 rounded bg-slate-200" />
        <div className="mb-3 h-8 w-56 rounded bg-slate-200" />
        <div className="h-3 w-40 rounded bg-slate-200" />

        <div className="my-6 h-16 rounded-lg bg-slate-100" />

        <div className="h-10 w-full rounded bg-slate-200 sm:w-64" />

        <div className="mt-8 border-t border-slate-100 pt-6">
          <div className="mb-4 h-5 w-48 rounded bg-slate-200" />
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="h-28 rounded-xl bg-slate-100" />
            <div className="h-28 rounded-xl bg-slate-100" />
          </div>
        </div>
      </div>
    </div>
  );
}
