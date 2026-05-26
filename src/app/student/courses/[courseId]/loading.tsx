export default function LoadingCourse() {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto grid max-w-6xl gap-6 px-6 py-8">
        <div className="h-32 animate-pulse rounded-md bg-slate-200" />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <div className="h-72 animate-pulse rounded-md bg-slate-200" />
          <div className="h-72 animate-pulse rounded-md bg-slate-200" />
          <div className="h-72 animate-pulse rounded-md bg-slate-200" />
        </div>
      </div>
    </main>
  );
}
