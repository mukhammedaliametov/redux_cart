const SkeletonCard = () => {
  return (
    <div className="animate-pulse border border-gray-300 rounded-xl p-4 hover:shadow-md w-[280px] h-[350px]">
      <div className="bg-gray-300 w-full h-40 rounded"></div>
      <div className="bg-gray-300 h-4 w-2/3 mt-4 rounded"></div>
      <div className="bg-gray-300 h-4 w-1/2 mt-2 rounded"></div>
      <div className="bg-gray-300 h-8 w-full mt-4 rounded"></div>
    </div>
  );
};

export default SkeletonCard;
