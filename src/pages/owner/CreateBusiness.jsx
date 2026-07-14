import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import toast from "react-hot-toast";

const CATEGORIES = [
  "Food",
  "Health",
  "Education",
  "Retail",
  "Beauty",
  "Repair",
  "Transport",
  "Other",
];

export default function CreateBusiness() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    category: "Food",
    description: "",
    city: "",
    area: "",
    address: "",
    phone: "",
    email: "",
    website: "",
    timings: "",
  });
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    photos.forEach((p) => fd.append("photos", p));

    try {
      await api.post("/businesses", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Listing submitted for admin review!");
      navigate("/owner/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Error creating listing");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500";

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Add Your Business</h1>
      <form
        onSubmit={handleSubmit}
        className="space-y-4 bg-white rounded-2xl p-6 shadow-sm"
      >
        <div>
          <label className="text-sm font-medium text-gray-700 mb-1 block">
            Business Name *
          </label>
          <input
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700 mb-1 block">
            Category *
          </label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className={inputClass}
          >
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700 mb-1 block">
            Description
          </label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            className={`${inputClass} h-24 resize-none`}
            placeholder="Tell customers about your business..."
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">
              City *
            </label>
            <input
              name="city"
              required
              value={form.city}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">
              Area / Locality
            </label>
            <input
              name="area"
              value={form.area}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700 mb-1 block">
            Full Address
          </label>
          <input
            name="address"
            value={form.address}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">
              Phone
            </label>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">
              Timings
            </label>
            <input
              name="timings"
              placeholder="Mon-Sat 9am-6pm"
              value={form.timings}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700 mb-1 block">
            Photos (max 5)
          </label>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => setPhotos(Array.from(e.target.files).slice(0, 5))}
            className="text-sm text-gray-500"
          />
          {photos.length > 0 && (
            <p className="text-xs text-gray-500 mt-1">
              {photos.length} photo(s) selected
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Submitting..." : "Submit for Review"}
        </button>
      </form>
    </div>
  );
}
