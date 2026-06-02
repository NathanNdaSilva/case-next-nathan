export default function Loading() {
  const skeletonCards = Array.from({ length: 3 });

  return (
    <main className="max-w-6xl mx-auto p-6 md:p-12 min-h-screen">
      <header className="mb-10 space-y-2">
        <div className="h-8 w-56 bg-slate-200 rounded-xl animate-pulse" />
        <div className="h-4 w-72 bg-slate-100 rounded-lg animate-pulse" />
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-4">
          <div className="h-6 w-40 bg-slate-200 rounded-lg mb-4 animate-pulse" />

          {skeletonCards.map((_, index) => (
            <div
              key={index}
              className="p-6 bg-white border border-slate-100 rounded-2xl space-y-4 shadow-sm"
            >
              <div className="flex justify-between items-start">
                <div className="h-5 w-1/2 bg-slate-200 rounded-lg animate-pulse" />
                <div className="h-6 w-20 bg-slate-100 rounded-full animate-pulse" />
              </div>
              <div className="space-y-2">
                <div className="h-4 w-full bg-slate-100 rounded-lg animate-pulse" />
                <div className="h-4 w-5/6 bg-slate-100 rounded-lg animate-pulse" />
              </div>
              <div className="h-3 w-16 bg-slate-100 rounded animate-pulse pt-2" />
            </div>
          ))}
        </div>

        <aside className="w-full bg-white p-8 rounded-2xl shadow-sm border border-slate-100 space-y-6">
          <div className="h-6 w-44 bg-slate-200 rounded-lg animate-pulse" />

          <div className="space-y-2">
            <div className="h-4 w-28 bg-slate-100 rounded-lg animate-pulse" />
            <div className="h-12 w-full bg-slate-50 border border-slate-100 rounded-xl animate-pulse" />
          </div>

          <div className="space-y-2">
            <div className="h-4 w-32 bg-slate-100 rounded-lg animate-pulse" />
            <div className="h-28 w-full bg-slate-50 border border-slate-100 rounded-xl animate-pulse" />
          </div>

          <div className="h-12 w-full bg-slate-200 rounded-xl animate-pulse mt-2" />
        </aside>
      </div>
    </main>
  );
}
