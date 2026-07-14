import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "../../store/authStore";
import api from "../../services/api";
import StarRating from "../../components/shared/StarRating";
import { Link } from "react-router-dom";

export default function Profile() {
  const { user } = useAuthStore();

  const { data, isLoading } = useQuery({
    queryKey: ["profile"],
    queryFn: async () => (await api.get("/users/profile")).data.data,
  });

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {/* User Info */}
      <div className="bg-white rounded-xl p-6 shadow-sm mb-6 flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center text-2xl font-bold text-blue-600">
          {user?.name?.[0]?.toUpperCase()}
        </div>
        <div>
          <h1 className="text-xl font-bold">{user?.name}</h1>
          <p className="text-gray-500 text-sm">{user?.email}</p>
          <span className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full capitalize">
            {user?.role}
          </span>
        </div>
      </div>

      {/* My Reviews */}
      <div className="mb-6">
        <h2 className="font-semibold text-lg mb-3">
          My Reviews ({data?.reviews?.length || 0})
        </h2>
        <div className="space-y-3">
          {data?.reviews?.map((r) => (
            <div key={r._id} className="bg-white rounded-xl p-4 shadow-sm">
              <Link
                to={`/business/${r.businessId?._id}`}
                className="font-medium text-blue-600 hover:underline"
              >
                {r.businessId?.name}
              </Link>
              <p className="text-xs text-gray-500">{r.businessId?.category}</p>
              <StarRating rating={r.rating} size="sm" />
              <p className="text-sm text-gray-600 mt-1">{r.text}</p>
            </div>
          ))}
          {data?.reviews?.length === 0 && (
            <p className="text-gray-400 text-sm">No reviews yet.</p>
          )}
        </div>
      </div>

      {/* Saved Businesses */}
      <div>
        <h2 className="font-semibold text-lg mb-3">
          Saved Businesses ({data?.savedBusinesses?.length || 0})
        </h2>
        <div className="space-y-3">
          {data?.savedBusinesses?.map((b) => (
            <Link
              key={b._id}
              to={`/business/${b._id}`}
              className="block bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition"
            >
              <h3 className="font-medium">{b.name}</h3>
              <p className="text-xs text-gray-500">
                {b.category} · {b.location?.city}
              </p>
            </Link>
          ))}
          {data?.savedBusinesses?.length === 0 && (
            <p className="text-gray-400 text-sm">No saved businesses yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
