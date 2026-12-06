import { useCart } from '../hooks/useCart';
function FoodCard({ food, index }) {
  const { addToCart } = useCart();

  return (
    <article className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">

      <img
        src={`${food.image_url}?auto=format&fit=crop&w=600&q=70`}
        alt={food.name}
        loading={index === 0 ? 'eager' : 'lazy'}
        fetchPriority={index === 0 ? 'high' : 'auto'}
        decoding="async"
        width="600"
        height="208"
        className="w-full h-52 object-cover"
      />

      <div className="p-5">

        <span className="text-sm text-orange-600 font-semibold">
          {food.category}
        </span>

        <h3 className="text-xl font-bold text-gray-800 mt-2">
          {food.name}
        </h3>

        <p className="text-gray-500 mt-2">
          {food.description}
        </p>

        <div className="flex items-center justify-between mt-5">

          <span className="text-lg font-bold text-orange-600">
            {Number(food.price).toFixed(2)}
          </span>

          <button
            onClick={() => addToCart(food)}
            className="bg-orange-500 text-white px-5 py-2 rounded-lg hover:bg-orange-600 transition"
          >
            Add to Cart
          </button>

        </div>
      </div>
    </article>
  );
}

export default FoodCard;