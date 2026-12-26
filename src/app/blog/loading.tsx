// Skeleton shown while a route streams in. Fixed heights prevent
// layout shift when real content replaces it.
export default function Loading() {
  return <div className="px-5 py-16 sm:px-12" aria-busy="true" aria-label="Loading">
    <div className="h-4 w-32 animate-pulse bg-line" />
    <div className="mt-6 h-14 w-full max-w-2xl animate-pulse bg-line" />
    <div className="mt-3 h-14 w-full max-w-xl animate-pulse bg-line" />
    <div className="mt-8 h-5 w-full max-w-lg animate-pulse bg-line" />
    <div className="mt-14 space-y-4">
      {[0,1,2].map((i) => <div key={i} className="h-24 animate-pulse border-t border-line bg-white/60" />)}
    </div>
  </div>;
}
