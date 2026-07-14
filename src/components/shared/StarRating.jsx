export default function StarRating({ rating, onRate, size = "md" }) {
  const sizeClass = size === "sm" ? "text-sm" : "text-xl";

  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          onClick={() => onRate && onRate(star)}
          className={`${sizeClass} ${onRate ? "cursor-pointer" : ""} ${
            star <= rating ? "text-yellow-400" : "text-gray-300"
          }`}
        >
          ★
        </span>
      ))}
    </div>
  );
}
