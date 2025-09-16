"use client";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-background">
      {/* radial background accents */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,0,255,0.15),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_60%,rgba(0,255,255,0.12),transparent_55%)]" />

      {/* Heart Loader */}
      <div className="relative w-32 h-32">
        <div className="cssload-main">
          <div className="cssload-heart">
            <span className="cssload-heartL" />
            <span className="cssload-heartR" />
            <span className="cssload-square" />
          </div>
          <div className="cssload-shadow" />
        </div>
      </div>
    </div>
  )
}