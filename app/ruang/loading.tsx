export default function DaftarRuangLoading() {
    return (
        <div className="animate-pulse p-6 max-w-6xl mx-auto">
            <div className="mb-4 h-8 w-72 bg-slate-200 rounded-md"></div>

            <div className="mb-5 flex flex-wrap gap-2">
                <div className="h-9 w-20 bg-slate-200 rounded-md"></div>
                <div className="h-9 w-20 bg-slate-200 rounded-md"></div>
                <div className="h-9 w-20 bg-slate-200 rounded-md"></div>
                <div className="h-9 w-20 bg-slate-200 rounded-md"></div>
            </div>

        <div className="mb-3 h-4 w-28 bg-slate-200 rounded-md"></div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="h-52 rounded-xl border border-slate-200 bg-slate-50 p-4 shadow-sm"
          ></div>
        ))}
      </div>
    </div>
  );
}