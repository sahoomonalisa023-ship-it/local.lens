import { useParams } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import api from "../services/api";
import { useAuthStore } from "../store/authStore";
import StarRating from "../components/shared/StarRating";
import toast from "react-hot-toast";

export default function BusinessDetail() {
  const { id } = useParams();
  const { user } = useAuthStore();
  const qc = useQueryClient();
  const [rating, setRating] = useState(0);
  const [text, setText] = useState("");
  const [replyText, setReplyText] = useState("");
  const [replyingTo, setReplyingTo] = useState(null);

  const { data: biz, isLoading } = useQuery({
    queryKey: ["business", id],
    queryFn: async () => (await api.get(`/businesses/${id}`)).data.data,
  });

  const { data: reviewData } = useQuery({
    queryKey: ["reviews", id],
    queryFn: async () => (await api.get(`/reviews/business/${id}`)).data,
  });

  const submitReview = useMutation({
    mutationFn: () => api.post("/reviews", { businessId: id, rating, text }),
    onSuccess: () => {
      toast.success("Review submitted!");
      qc.invalidateQueries(["reviews", id]);
      qc.invalidateQueries(["business", id]);
      setRating(0);
      setText("");
    },
    onError: (e) => toast.error(e.response?.data?.message || "Error"),
  });

  const toggleHelpful = useMutation({
    mutationFn: (reviewId) => api.put(`/reviews/${reviewId}/helpful`),
    onSuccess: () => qc.invalidateQueries(["reviews", id]),
  });

  const submitReply = useMutation({
    mutationFn: (reviewId) =>
      api.put(`/reviews/${reviewId}/reply`, { text: replyText }),
    onSuccess: () => {
      toast.success("Reply posted!");
      qc.invalidateQueries(["reviews", id]);
      setReplyText("");
      setReplyingTo(null);
    },
    onError: (e) => toast.error(e.response?.data?.message || "Error"),
  });

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!biz) return <div className="text-center py-20">Business not found</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Photos */}
      {biz.photos?.length > 0 ? (
        <div className="grid grid-cols-3 gap-2 mb-6 rounded-xl overflow-hidden h-56">
          <img
            src={biz.photos[0]}
            alt=""
            className="col-span-2 w-full h-full object-cover"
          />
          <div className="flex flex-col gap-2">
            {biz.photos.slice(1, 3).map((p, i) => (
              <img
                key={i}
                src={p}
                alt=""
                className="w-full h-full object-cover"
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="w-full h-48 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl flex items-center justify-center text-6xl mb-6">
          🏪
        </div>
      )}

      {/* Business Info */}
      <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
        <div className="flex items-start justify-between">
          <div>
            <span className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">
              {biz.category}
            </span>
            <h1 className="text-2xl font-bold mt-1">{biz.name}</h1>
            <p className="text-gray-500 text-sm mt-1">
              📍 {biz.location?.area}, {biz.location?.city}
            </p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-yellow-500">
              {biz.averageRating?.toFixed(1)}
            </div>
            <StarRating rating={Math.round(biz.averageRating)} size="sm" />
            <p className="text-xs text-gray-500">{biz.reviewCount} reviews</p>
          </div>
        </div>

        {biz.description && (
          <p className="text-gray-600 mt-4 leading-relaxed">
            {biz.description}
          </p>
        )}

        <div className="mt-4 flex gap-6 text-sm text-gray-600 flex-wrap">
          {biz.contact?.phone && <span>📞 {biz.contact.phone}</span>}
          {biz.timings && <span>🕐 {biz.timings}</span>}
          {biz.contact?.email && <span>✉️ {biz.contact.email}</span>}
        </div>
      </div>

      {/* Write Review */}
      {user && user.role === "user" && (
        <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
          <h2 className="font-semibold mb-3">Write a Review</h2>
          <div className="mb-3">
            <StarRating rating={rating} onRate={setRating} />
          </div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Share your experience (min 10 characters)..."
            className="w-full border rounded-lg p-3 text-sm h-24 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={() => submitReview.mutate()}
            disabled={!rating || text.length < 10 || submitReview.isPending}
            className="mt-2 bg-blue-600 text-white px-5 py-2 rounded-lg text-sm disabled:opacity-50 hover:bg-blue-700"
          >
            {submitReview.isPending ? "Submitting..." : "Submit Review"}
          </button>
        </div>
      )}

      {/* Reviews List */}
      <div className="space-y-4">
        <h2 className="font-semibold text-lg">
          Reviews ({reviewData?.pagination?.total || 0})
        </h2>

        {reviewData?.data?.map((review) => (
          <div key={review._id} className="bg-white rounded-xl p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-sm font-semibold text-blue-700">
                {review.userId?.name?.[0]?.toUpperCase()}
              </div>
              <div>
                <p className="text-sm font-medium">{review.userId?.name}</p>
                <StarRating rating={review.rating} size="sm" />
              </div>
              <span className="ml-auto text-xs text-gray-400">
                {new Date(review.createdAt).toLocaleDateString("en-IN")}
              </span>
            </div>

            <p className="text-gray-700 text-sm">{review.text}</p>

            {/* Owner Reply */}
            {review.reply?.text && (
              <div className="mt-3 bg-gray-50 rounded-lg p-3 border-l-2 border-blue-400">
                <p className="text-xs font-semibold text-blue-700 mb-1">
                  Owner's reply
                </p>
                <p className="text-sm text-gray-600">{review.reply.text}</p>
              </div>
            )}

            {/* Reply box for owner */}
            {user?.role === "owner" && !review.reply?.text && (
              <div className="mt-3">
                {replyingTo === review._id ? (
                  <div>
                    <textarea
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder="Write your reply..."
                      className="w-full border rounded-lg p-2 text-sm h-16 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <div className="flex gap-2 mt-1">
                      <button
                        onClick={() => submitReply.mutate(review._id)}
                        disabled={!replyText.trim()}
                        className="bg-blue-600 text-white text-xs px-3 py-1.5 rounded-lg disabled:opacity-50"
                      >
                        Post Reply
                      </button>
                      <button
                        onClick={() => setReplyingTo(null)}
                        className="text-gray-500 text-xs px-3 py-1.5 rounded-lg border"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => setReplyingTo(review._id)}
                    className="text-xs text-blue-600 hover:underline mt-1"
                  >
                    Reply to this review
                  </button>
                )}
              </div>
            )}

            <div className="flex gap-3 mt-3">
              <button
                onClick={() => toggleHelpful.mutate(review._id)}
                className="text-xs text-gray-500 hover:text-blue-600"
              >
                👍 Helpful ({review.helpfulVotes?.length || 0})
              </button>
            </div>
          </div>
        ))}

        {reviewData?.data?.length === 0 && (
          <div className="text-center py-10 text-gray-400">
            No reviews yet — be the first to review!
          </div>
        )}
      </div>
    </div>
  );
}
