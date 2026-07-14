import { Link } from "react-router-dom";
import StarRating from "../shared/StarRating";

const CATEGORY_ICONS = {
  Food: "🍛",
  Health: "🏥",
  Education: "📚",
  Retail: "🛒",
  Beauty: "💄",
  Repair: "🔧",
  Transport: "🚗",
  Other: "🏪",
};

export default function BusinessCard({ business }) {
  return (
    <Link
      to={`/business/${business._id}`}
      className="block bg-white rounded-xl shadow-sm hover:shadow-md transition overflow-hidden"
    >
      {business.photos?.[0] ? (
        <img
          src={business.photos[0]}
          alt={business.name}
          className="w-full h-40 object-cover"
        />
      ) : (
        <div className="w-full h-40 bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center text-5xl">
          {CATEGORY_ICONS[business.category] || "🏪"}
        </div>
      )}

      <div className="p-4">
        <span className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">
          {business.category}
        </span>
        <h3 className="font-semibold text-gray-900 mt-1 truncate">
          {business.name}
        </h3>
        <p className="text-xs text-gray-500 mt-0.5">
          📍 {business.location?.area}, {business.location?.city}
        </p>
        <div className="flex items-center gap-2 mt-2">
          <StarRating rating={Math.round(business.averageRating)} size="sm" />
          <span className="text-sm text-gray-600">
            {business.averageRating?.toFixed(1)} ({business.reviewCount})
          </span>
        </div>
      </div>
    </Link>
  );
}
