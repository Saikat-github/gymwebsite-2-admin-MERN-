const MemberCardSkeleton = () => {
  return (
    Array(4).fill(0).map((_, index) => (
      <div key={index} className="bg-gray-900 rounded-xl shadow-md overflow-hidden flex items-center p-4 gap-10 animate-pulse">
      
      {/* Profile Image */}
      <div className="flex flex-col items-center">
        <div className="w-20 h-20 rounded-full bg-white/10" />
      </div>

      {/* Info Section */}
      <div className="flex flex-col justify-center flex-1 gap-2">
        <div className="h-5 w-28 bg-white/10 rounded" />
        <div className="h-4 w-30 bg-white/10 rounded" />
        <div className="h-4 w-10 bg-white/10 rounded-full" />
        <div className="h-4 w-18 bg-white/10 rounded mt-2" />
      </div>
    </div>
  ))
  );
}

export default MemberCardSkeleton;
