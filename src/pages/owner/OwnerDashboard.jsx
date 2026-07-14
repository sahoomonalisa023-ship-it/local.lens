import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import api from "../../services/api";

const STATUS_STYLE = {
  approved: "bg-green-100 text-green-700",
  pending: "bg-yellow-100 text-yellow-700",
  rejected: "bg-red-100 text-red-700",
};

export default function OwnerDashboard() {
  const { data: businesses, isLoading } = useQuery({
    queryKey: ["my-businesses"],
    queryFn: async () => (await api.get("/businesses/my")).data.data,
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">My Businesses</h1>
        <Link
          to="/owner/create"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700"
        >
          + Add Listing
        </Link>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-20 bg-gray-200 rounded-xl animate-pulse"
            />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {businesses?.map((b) => (
            <div
              key={b._id}
              className="bg-white rounded-xl p-5 shadow-sm flex items-center justify-between"
            >
              <div>
                <h3 className="font-semibold">{b.name}</h3>
                <p className="text-sm text-gray-500">
                  {b.category} · {b.location?.city}
                </p>
                <p className="text-sm text-gray-500">
                  ⭐ {b.averageRating?.toFixed(1)} · {b.reviewCount} reviews
                </p>
              </div>
              <span
                className={`text-xs px-3 py-1 rounded-full font-medium ${STATUS_STYLE[b.status]}`}
              >
                {b.status}
              </span>
            </div>
          ))}

          {businesses?.length === 0 && (
            <div className="text-center py-16 text-gray-400">
              <p className="text-4xl mb-3">🏪</p>
              <p className="mb-3">No listings yet</p>
              <Link
                to="/owner/create"
                className="text-blue-600 hover:underline text-sm"
              >
                Add your first business →
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
