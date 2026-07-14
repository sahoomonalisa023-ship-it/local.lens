import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../../services/api";
import toast from "react-hot-toast";

export default function PendingListings() {
  const qc = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["pending-listings"],
    queryFn: async () => (await api.get("/admin/listings/pending")).data.data,
  });

  const action = useMutation({
    mutationFn: ({ id, type }) => api.put(`/admin/listings/${id}/${type}`),
    onSuccess: (_, { type }) => {
      toast.success(
        type === "approve" ? "Listing approved!" : "Listing rejected",
      );
      qc.invalidateQueries(["pending-listings"]);
    },
    onError: (e) => toast.error(e.response?.data?.message || "Error"),
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">
        Pending Listings ({data?.length || 0})
      </h1>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-24 bg-gray-200 rounded-xl animate-pulse"
            />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {data?.map((b) => (
            <div key={b._id} className="bg-white rounded-xl p-5 shadow-sm">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold">{b.name}</h3>
                  <p className="text-sm text-gray-500">
                    {b.category} · {b.location?.city}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    Owner: {b.ownerId?.name} ({b.ownerId?.email})
                  </p>
                  {b.description && (
                    <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                      {b.description}
                    </p>
                  )}
                </div>
                <div className="flex gap-2 flex-shrink-0 ml-4">
                  <button
                    onClick={() =>
                      action.mutate({ id: b._id, type: "approve" })
                    }
                    disabled={action.isPending}
                    className="bg-green-600 text-white px-4 py-1.5 rounded-lg text-sm hover:bg-green-700 disabled:opacity-50"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => action.mutate({ id: b._id, type: "reject" })}
                    disabled={action.isPending}
                    className="bg-red-500 text-white px-4 py-1.5 rounded-lg text-sm hover:bg-red-600 disabled:opacity-50"
                  >
                    Reject
                  </button>
                </div>
              </div>
            </div>
          ))}

          {data?.length === 0 && (
            <div className="text-center py-16 text-gray-400">
              <p className="text-4xl mb-3">🎉</p>
              <p>No pending listings!</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
