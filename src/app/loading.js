export default function Loading() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6 text-gray-300 animate-pulse">Loading Products...</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Create 3 fake skeleton cards */}
        {[1, 2, 3].map((i) => (
          <div key={i} className="border p-4 rounded shadow bg-gray-50 h-64 animate-pulse">
            <div className="bg-gray-200 h-48 w-full mb-4 rounded"></div>
            <div className="bg-gray-200 h-6 w-3/4 mb-2 rounded"></div>
            <div className="bg-gray-200 h-4 w-1/2 rounded"></div>
          </div>
        ))}
      </div>
    </div>
  );
}