
import FoodCard from './FoodCard';

function FoodList({ foodItems, loading, error }) {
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

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

      {foodItems.map((food, index) => (
        <FoodCard
          key={food.id}
          food={food}
          index={index}
        />
      ))}

    </div>
  );
}

export default FoodList;
