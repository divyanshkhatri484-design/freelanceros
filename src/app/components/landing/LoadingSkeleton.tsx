"use client";

const shimmer =
  "bg-gradient-to-r from-surface-100 via-surface-200/60 to-surface-100 dark:from-gray-800 dark:via-gray-700/60 dark:to-gray-800 bg-[length:200%_100%] animate-shimmer rounded-xl";

function SkeletonBar({ className }: { className?: string }) {
  return <div className={`${shimmer} ${className ?? ""}`} />;
}

function SkeletonBlock({ className }: { className?: string }) {
  return <div className={`${shimmer} ${className ?? ""}`} />;
}

export default function LoadingSkeleton() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Navbar skeleton */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-gray-950/80 border-b border-surface-100 dark:border-surface-800">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SkeletonBlock className="w-8 h-8 rounded-xl" />
            <SkeletonBar className="w-24 h-5" />
          </div>
          <div className="hidden md:flex items-center gap-8">
            <SkeletonBar className="w-16 h-4" />
            <SkeletonBar className="w-14 h-4" />
            <SkeletonBar className="w-20 h-4" />
          </div>
          <div className="hidden md:flex items-center gap-3">
            <SkeletonBar className="w-20 h-9 rounded-xl" />
            <SkeletonBar className="w-32 h-9 rounded-xl" />
          </div>
          <SkeletonBlock className="md:hidden w-9 h-9 rounded-lg" />
        </div>
      </div>

      {/* Hero skeleton */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-12 space-y-6">
            <div className="flex justify-center">
              <SkeletonBar className="w-56 h-7 rounded-full" />
            </div>
            <SkeletonBar className="w-full max-w-2xl mx-auto h-16" />
            <SkeletonBar className="w-full max-w-xl mx-auto h-6" />
            <div className="flex justify-center gap-4">
              <SkeletonBar className="w-44 h-12 rounded-xl" />
              <SkeletonBar className="w-40 h-12 rounded-xl" />
            </div>
            <div className="flex justify-center gap-8">
              <SkeletonBar className="w-32 h-4" />
              <SkeletonBar className="w-28 h-4" />
              <SkeletonBar className="w-32 h-4" />
            </div>
          </div>

          {/* Dashboard preview skeleton */}
          <div className="max-w-5xl mx-auto rounded-2xl border border-surface-200/60 dark:border-surface-700/60 overflow-hidden">
            <div className="h-10 bg-surface-100 dark:bg-gray-800 border-b border-surface-200 dark:border-surface-700 flex items-center px-4 gap-2">
              <SkeletonBlock className="w-3 h-3 rounded-full" />
              <SkeletonBlock className="w-3 h-3 rounded-full" />
              <SkeletonBlock className="w-3 h-3 rounded-full" />
              <SkeletonBar className="w-44 h-3 ml-4" />
            </div>
            <div className="p-6 grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-surface-100 dark:border-surface-800 space-y-3">
                  <SkeletonBar className="w-full h-2" />
                  <SkeletonBar className="w-16 h-6" />
                  <SkeletonBar className="w-12 h-3" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar skeleton */}
      <div className="py-16 bg-surface-50 dark:bg-gray-950 border-y border-surface-100 dark:border-surface-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="text-center space-y-2">
                <SkeletonBar className="w-20 h-10 mx-auto" />
                <SkeletonBar className="w-32 h-4 mx-auto" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features skeleton */}
      <div className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <div className="flex justify-center">
              <SkeletonBar className="w-40 h-7 rounded-full" />
            </div>
            <SkeletonBar className="w-full max-w-lg mx-auto h-10" />
            <SkeletonBar className="w-full max-w-xl mx-auto h-5" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="p-6 rounded-2xl border border-surface-200/60 dark:border-surface-700/60 space-y-4">
                <SkeletonBlock className="w-12 h-12 rounded-xl" />
                <SkeletonBar className="w-40 h-5" />
                <SkeletonBar className="w-full h-4" />
                <SkeletonBar className="w-3/4 h-4" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials skeleton */}
      <div className="py-24 px-6 bg-surface-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <div className="flex justify-center">
              <SkeletonBar className="w-36 h-7 rounded-full" />
            </div>
            <SkeletonBar className="w-full max-w-lg mx-auto h-10" />
            <SkeletonBar className="w-full max-w-xl mx-auto h-5" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-6 rounded-2xl border border-surface-200 dark:border-surface-700 bg-white dark:bg-gray-900 space-y-4">
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((j) => (
                    <SkeletonBlock key={j} className="w-3.5 h-3.5 rounded-sm" />
                  ))}
                </div>
                <SkeletonBar className="w-full h-4" />
                <SkeletonBar className="w-3/4 h-4" />
                <div className="flex items-center gap-3 pt-2">
                  <SkeletonBlock className="w-10 h-10 rounded-full" />
                  <div className="space-y-1.5">
                    <SkeletonBar className="w-28 h-4" />
                    <SkeletonBar className="w-20 h-3" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pricing skeleton */}
      <div className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <div className="flex justify-center">
              <SkeletonBar className="w-32 h-7 rounded-full" />
            </div>
            <SkeletonBar className="w-full max-w-md mx-auto h-10" />
            <SkeletonBar className="w-full max-w-sm mx-auto h-5" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-8 rounded-2xl border-2 border-surface-200 dark:border-surface-700 bg-white dark:bg-gray-900 space-y-4">
                <SkeletonBar className="w-20 h-5" />
                <SkeletonBar className="w-32 h-4" />
                <SkeletonBar className="w-24 h-10" />
                <div className="space-y-2.5 pt-2">
                  {[1, 2, 3, 4].map((j) => (
                    <div key={j} className="flex items-center gap-2">
                      <SkeletonBlock className="w-4 h-4 rounded-sm" />
                      <SkeletonBar className="w-36 h-4" />
                    </div>
                  ))}
                </div>
                <SkeletonBar className="w-full h-11 rounded-xl mt-6" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA skeleton */}
      <div className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="p-12 md:p-16 rounded-3xl bg-surface-100 dark:bg-gray-800 border border-surface-200 dark:border-surface-700">
            <div className="text-center space-y-5">
              <div className="flex justify-center">
                <SkeletonBar className="w-44 h-7 rounded-full" />
              </div>
              <SkeletonBar className="w-full max-w-xl mx-auto h-12" />
              <SkeletonBar className="w-full max-w-lg mx-auto h-5" />
              <div className="flex justify-center gap-4 pt-2">
                <SkeletonBar className="w-44 h-12 rounded-xl" />
                <SkeletonBar className="w-36 h-12 rounded-xl" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer skeleton */}
      <footer className="py-12 px-6 border-t border-surface-100 dark:border-surface-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2 space-y-3">
              <div className="flex items-center gap-2">
                <SkeletonBlock className="w-8 h-8 rounded-xl" />
                <SkeletonBar className="w-36 h-5" />
              </div>
              <SkeletonBar className="w-full max-w-xs h-4" />
              <SkeletonBar className="w-3/4 max-w-[200px] h-4" />
            </div>
            {[1, 2, 3].map((col) => (
              <div key={col} className="space-y-3">
                <SkeletonBar className="w-16 h-4" />
                {[1, 2, 3, 4].map((link) => (
                  <SkeletonBar key={link} className="w-20 h-3" />
                ))}
              </div>
            ))}
          </div>
          <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-surface-200 dark:border-surface-700">
            <SkeletonBar className="w-48 h-3" />
            <div className="flex items-center gap-4 mt-4 md:mt-0">
              <SkeletonBlock className="w-5 h-5 rounded" />
              <SkeletonBlock className="w-5 h-5 rounded" />
              <SkeletonBlock className="w-5 h-5 rounded" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
