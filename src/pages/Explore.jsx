import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import api from "../services/api";
import BusinessCard from "../components/business/BusinessCard";
import Pagination from "../components/shared/Pagination";

const CATEGORIES = [
  "All",
  "Food",
  "Health",
  "Education",
  "Retail",
  "Beauty",
  "Repair",
  "Transport",
  "Other",
];

export default function Explore() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [page, setPage] = useState(1);

  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "";
  const sort = searchParams.get("sort") || "-createdAt";

  const { data, isLoading } = useQuery({
    queryKey: ["businesses", search, category, sort, page],
    queryFn: async () => {
      const params = new URLSearchParams({ page, limit: 12, sort });
      if (search) params.set("search", search);
      if (category && category !== "All") params.set("category", category);
      const res = await api.get(`/businesses?${params}`);
      return res.data;
    },
  });

  const updateFilter = (key, val) => {
    const p = new URLSearchParams(searchParams);
    if (val) p.set(key, val);
    else p.delete(key);
    setSearchParams(p);
    setPage(1);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Filters */}
      <div className="flex gap-2 mb-6 flex-wrap items-center">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => updateFilter("category", cat === "All" ? "" : cat)}
            className={`px-4 py-1.5 rounded-full text-sm border transition ${
              cat === "All"
                ? !category
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-gray-600 border-gray-200"
                : category === cat
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-gray-600 border-gray-200 hover:border-blue-400"
            }`}
          >
            {cat}
          </button>
        ))}

        <select
          value={sort}
          onChange={(e) => updateFilter("sort", e.target.value)}
          className="ml-auto px-3 py-1.5 rounded-lg border text-sm bg-white"
        >
          <option value="-createdAt">Newest</option>
          <option value="-averageRating">Top Rated</option>
          <option value="-reviewCount">Most Reviewed</option>
        </select>
      </div>

      {search && (
        <p className="text-gray-500 mb-4 text-sm">
          Results for "{search}" — {data?.pagination?.total || 0} found
        </p>
      )}

      {/* Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-64 bg-gray-200 rounded-xl animate-pulse"
            />
          ))}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {data?.data?.map((b) => (
              <BusinessCard key={b._id} business={b} />
            ))}
          </div>

          {data?.data?.length === 0 && (
            <div className="text-center py-20 text-gray-400">
              <p className="text-4xl mb-3">🔍</p>
              <p>No businesses found. Try a different search.</p>
            </div>
          )}

          <Pagination
            currentPage={page}
            totalPages={data?.pagination?.pages || 1}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  );
}
