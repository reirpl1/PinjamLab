export default function PinjamLoading() {
  return (
    <div className="mx-auto max-w-xl p-6 animate-pulse">
      <div className="mb-2 h-8 w-80 bg-slate-200 rounded-md"></div>
      <div className="mb-6 h-4 w-72 bg-slate-200 rounded-md"></div>

      <div className="space-y-4">
        <div>
          <div className="h-4 w-28 bg-slate-200 rounded-md mb-1"></div>
          <div className="h-11 w-full bg-slate-100 rounded-lg"></div>
        </div>
        <div>
          <div className="h-4 w-36 bg-slate-200 rounded-md mb-1"></div>
          <div className="h-11 w-full bg-slate-100 rounded-lg"></div>
        </div>
        <div>
          <div className="h-4 w-32 bg-slate-200 rounded-md mb-1"></div>
          <div className="h-20 w-full bg-slate-100 rounded-lg"></div>
        </div>
        <div>
          <div className="h-4 w-32 bg-slate-200 rounded-md mb-1"></div>
          <div className="h-11 w-full bg-slate-100 rounded-lg"></div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="h-11 bg-slate-100 rounded-lg"></div>
          <div className="h-11 bg-slate-100 rounded-lg"></div>
        </div>
        <div>
          <div className="h-4 w-28 bg-slate-200 rounded-md mb-1"></div>
          <div className="h-11 w-full bg-slate-100 rounded-lg"></div>
        </div>
        <div className="h-12 w-full bg-slate-200 rounded-xl"></div>
      </div>
    </div>
  );
}
