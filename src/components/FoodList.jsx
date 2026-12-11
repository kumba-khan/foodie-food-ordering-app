
import { useState, useEffect } from 'react';
import FoodCard from './FoodCard';

const ITEMS_PER_PAGE = 8;

function FoodList({ foodItems, loading, error }) {
  const [currentPage, setCurrentPage] = useState(1);

  // Reset to page 1 when the food list changes.
  useEffect(() => {
    setCurrentPage(1);
  }, [foodItems]);

  if (loading) {
    return (
      <p className="text-center text-gray-600">
        Loading delicious meals...
      </p>
    );
  }

  if (error) {
    return (
      <p className="text-center text-red-600">
        {error}
      </p>
    );
  }

  if (foodItems.length === 0) {
    return (
      <p className="text-center text-gray-500">
        No meals are currently available.
      </p>
    );
  }

  const totalPages = Math.ceil(foodItems.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentItems = foodItems.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  return (
    <div>
      <p className="text-gray-600 mb-5">
  
  {Math.min(startIndex + ITEMS_PER_PAGE, foodItems.length)}
  {' '}of {foodItems.length} meals
</p>
      {/* Food Items */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {currentItems.map((food, index) => (
          <FoodCard
            key={food.id}
            food={food}
            index={startIndex + index}
          />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-10 flex-wrap">

          <button
            type="button"
            onClick={() => setCurrentPage((page) => page - 1)}
            disabled={currentPage === 1}
            className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100"
          >
            Previous
          </button>

          {Array.from({ length: totalPages }, (_, index) => index + 1).map(
            (page) => (
              <button
                key={page}
                type="button"
                onClick={() => setCurrentPage(page)}
                className={`w-10 h-10 rounded-lg font-semibold transition ${
                  currentPage === page
                    ? 'bg-orange-500 text-white'
                    : 'border border-gray-300 text-gray-700 hover:bg-gray-100'
                }`}
              >
                {page}
              </button>
            )
          )}

          <button
            type="button"
            onClick={() => setCurrentPage((page) => page + 1)}
            disabled={currentPage === totalPages}
            className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100"
          >
            Next
          </button>

        </div>
      )}
    </div>
  );
}

export default FoodList;
