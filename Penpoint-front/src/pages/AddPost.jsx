import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

// Change this to your backend's create-post route
const CREATE_URL = "http://localhost:3000/pen/pages/create";
const MAX_SIZE_MB = 5;

function AddPost() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [form, setForm] = useState({ title: "", description: "" });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Free the preview URL when the image changes or the page closes
  useEffect(() => {
    return () => preview && URL.revokeObjectURL(preview);
  }, [preview]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const pickImage = (file) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file (JPG, PNG, WEBP).");
      return;
    }
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      setError(`Image must be smaller than ${MAX_SIZE_MB} MB.`);
      return;
    }
    setImage(file);
    setPreview(URL.createObjectURL(file));
    setError("");
  };

  const removeImage = () => {
    setImage(null);
    setPreview("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    pickImage(e.dataTransfer.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image) {
      setError("A cover image is required.");
      return;
    }
    if (!form.title.trim() || !form.description.trim()) {
      setError("Please add a title and some description.");
      return;
    }

    // Files must be sent as FormData, not JSON
    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("description", form.description);
    formData.append("image", image);

    setLoading(true);
    try {
      const res = await fetch(CREATE_URL, {
        method: "POST",
        credentials: "include", // sends your jwt_token cookie
        body: formData, // don't set Content-Type; the browser adds it
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Couldn't publish the post");

      console.log("Created post:", data);
      navigate("/posts");
    } catch (err) {
      setError(err.message || "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const fieldClass =
    "w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 placeholder-slate-400 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-200";

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Create a post</h1>
          <p className="mt-2 text-slate-500">
            Share something with your readers.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        >
          {error && (
            <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </p>
          )}

          {/* Cover image (required) */}
          <div>
            <p className="mb-1.5 text-sm font-medium text-slate-700">
              Cover image <span className="text-red-500">*</span>
            </p>

            {preview ? (
              <div className="relative overflow-hidden rounded-xl border border-slate-200">
                <img
                  src={preview}
                  alt="Cover preview"
                  className="h-64 w-full object-cover"
                />
                <div className="absolute right-3 top-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="rounded-lg bg-white/90 px-3 py-1.5 text-sm font-semibold text-slate-800 shadow backdrop-blur transition hover:bg-white"
                  >
                    Change
                  </button>
                  <button
                    type="button"
                    onClick={removeImage}
                    className="rounded-lg bg-white/90 px-3 py-1.5 text-sm font-semibold text-red-600 shadow backdrop-blur transition hover:bg-white"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
                className={`flex h-64 w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed transition ${
                  dragging
                    ? "border-amber-400 bg-amber-50"
                    : "border-slate-300 bg-slate-50 hover:border-amber-400 hover:bg-amber-50/50"
                }`}
              >
                <svg
                  className="h-10 w-10 text-slate-400"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 16.5V18a2.25 2.25 0 002.25 2.25h13.5A2.25 2.25 0 0021 18v-1.5M16.5 7.5L12 3m0 0L7.5 7.5M12 3v13.5"
                  />
                </svg>
                <span className="font-semibold text-slate-700">
                  Click to upload or drag an image here
                </span>
                <span className="text-sm text-slate-500">
                  JPG, PNG or WEBP, up to {MAX_SIZE_MB} MB
                </span>
              </button>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => pickImage(e.target.files[0])}
            />
          </div>

          <div>
            <label
              htmlFor="title"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Title <span className="text-red-500">*</span>
            </label>
            <input
              id="title"
              name="title"
              type="text"
              placeholder="Give your post a title"
              maxLength={120}
              value={form.title}
              onChange={handleChange}
              className={`${fieldClass} text-xl font-semibold`}
            />
            <p className="mt-1 text-right text-xs text-slate-400">
              {form.title.length}/120
            </p>
          </div>

          <div>
            <label
              htmlFor="description"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              description <span className="text-red-500">*</span>
            </label>
            <textarea
              id="description"
              name="description"
              rows={12}
              placeholder="Write your post..."
              value={form.description}
              onChange={handleChange}
              className={`${fieldClass} resize-y leading-relaxed`}
            />
            <p className="mt-1 text-right text-xs text-slate-400">
              {form.description.trim()
                ? form.description.trim().split(/\s+/).length
                : 0}{" "}
              words
            </p>
          </div>

          <div className="flex justify-end gap-3 border-t border-slate-100 pt-6">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="rounded-lg px-5 py-2.5 font-semibold text-slate-600 transition hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 rounded-lg bg-amber-400 px-6 py-2.5 font-semibold text-slate-900 shadow-sm transition hover:bg-amber-500 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading && (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-900 border-t-transparent" />
              )}
              {loading ? "Publishing..." : "Publish"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddPost;
