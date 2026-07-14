import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const CATEGORIES = [
  { name: "Food", icon: "🍛" },
  { name: "Health", icon: "🏥" },
  { name: "Education", icon: "📚" },
  { name: "Retail", icon: "🛒" },
  { name: "Beauty", icon: "💄" },
  { name: "Repair", icon: "🔧" },
  { name: "Transport", icon: "🚗" },
  { name: "Other", icon: "🏪" },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/explore?search=${encodeURIComponent(search)}`);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">
            Discover Local Businesses Near You
          </h1>
          <p className="text-blue-100 mb-8 text-lg">
            Find trusted coaches, doctors, salons, repair shops and more in your
            neighbourhood
          </p>
          <form onSubmit={handleSearch} className="flex gap-2 max-w-xl mx-auto">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search coaching, salon, plumber..."
              className="flex-1 px-4 py-3 rounded-l-lg text-gray-900 outline-none text-sm"
            />
            <button
              type="submit"
              className="bg-yellow-400 text-gray-900 px-6 py-3 rounded-r-lg font-semibold hover:bg-yellow-300"
            >
              Search
            </button>
          </form>
        </div>
      </div>

      {/* Categories */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-xl font-semibold mb-6 text-gray-800">
          Browse by Category
        </h2>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              to={`/explore?category=${cat.name}`}
              className="flex flex-col items-center gap-2 p-3 bg-white rounded-xl shadow-sm hover:shadow-md hover:text-blue-600 transition text-center"
            >
              <span className="text-3xl">{cat.icon}</span>
              <span className="text-xs text-gray-700">{cat.name}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* India Focus Banner */}
      <div className="bg-orange-50 border-t border-orange-100 py-10 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-2xl mb-2">🇮🇳</p>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Made for India's 63 Million Small Businesses
          </h3>
          <p className="text-gray-500 text-sm">
            From dhabas to coaching centres — every local business deserves to
            be found online
          </p>
        </div>
      </div>
    </div>
  );
}
