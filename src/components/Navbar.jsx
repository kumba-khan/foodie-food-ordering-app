import { useCart } from '../hooks/useCart';
function Navbar() {
  const { totalItems, toggleCart } = useCart();

  return (
    <header className="bg-white shadow-sm px-6 md:px-10 py-5">
      <nav className="max-w-7xl mx-auto flex items-center justify-between">

        <h1 className="text-3xl font-bold text-orange-600">
          Foodie
        </h1>

        <div className="flex items-center gap-6">

          <a
            href="/"
            className="text-gray-700 hover:text-orange-600"
          >
            Home
          </a>

          <a
            href="#menu"
            className="text-gray-700 hover:text-orange-600"
          >
            Menu
          </a>

          <button
            onClick={toggleCart}
            className="bg-orange-500 text-white px-5 py-2 rounded-lg hover:bg-orange-600"
          >
            Cart ({totalItems})
          </button>

        </div>

      </nav>
    </header>
  );
}

export default Navbar;