export default function DetailRuangLoading() {
  return (
    <div className="mx-auto max-w-4xl p-6 animate-pulse">
      <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="space-y-3">
          <div className="h-5 w-20 bg-slate-200 rounded"></div>
          <div className="h-9 w-64 bg-slate-200 rounded"></div>
          <div className="h-4 w-40 bg-slate-200 rounded"></div>

          <div className="flex gap-4 pt-2">
            <div className="h-16 w-36 bg-slate-100 rounded-lg"></div>
            <div className="h-16 w-64 bg-slate-100 rounded-lg"></div>
          </div>
        </div>

        <div className="mt-6 border-t border-slate-100 pt-6">
          <div className="h-12 w-full sm:w-72 bg-slate-200 rounded-xl mx-auto sm:mx-0"></div>
        </div>

        <section className="mt-8 border-t border-slate-100 pt-6 space-y-4">
          <div className="h-6 w-56 bg-slate-200 rounded"></div>
          <div className="h-4 w-72 bg-slate-200 rounded"></div>

          <div className="grid gap-4 sm:grid-cols-2 pt-2">
            <div className="h-32 rounded-xl border border-slate-200 bg-slate-50 p-4"></div>
            <div className="h-32 rounded-xl border border-slate-200 bg-slate-50 p-4"></div>
          </div>
        </section>
      </article>
    </div>
  );
}
