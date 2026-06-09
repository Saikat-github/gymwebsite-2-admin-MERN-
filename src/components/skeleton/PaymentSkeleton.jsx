const PaymentSkeleton = () => {
  return (
    Array(3).fill(0).map((_, idx) => (
      <div className="rounded p-3 sm:p-6 border border-white/10 bg-white/[0.02] animate-pulse max-w-xl" key={idx}>

        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="h-5 w-60 bg-white/10 rounded" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-4 w-full bg-white/10 rounded" />
          ))}
        </div>
        <div className="h-6 w-40 bg-white/10 mt-4 rounded" />
      </div>
    ))
  )
};

export default PaymentSkeleton;
