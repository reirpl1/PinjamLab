export default function CekLoading() {
  return (
    <div className="mx-auto max-w-4xl p-6 animate-pulse">
      <div className="mb-2 h-8 w-64 bg-slate-200 rounded-md"></div>
      <div className="mb-6 h-4 w-96 bg-slate-200 rounded-md"></div>

      <div className="mb-8 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row">
        <div className="flex-1 h-11 bg-slate-100 rounded-lg"></div>
        <div className="w-full sm:w-48 h-11 bg-slate-100 rounded-lg"></div>
        <div className="w-full sm:w-32 h-11 bg-slate-200 rounded-lg"></div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="h-44 rounded-xl border border-slate-200 bg-slate-50 p-5"></div>
        <div className="h-44 rounded-xl border border-slate-200 bg-slate-50 p-5"></div>
      </div>
    </div>
  );
}
