import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import api from "../services/api";

const empty = { name: "", trip: "", rating: 0, text: "" };
const Stars = ({ value }) => (
  <div className="flex gap-1" aria-label={`${value} out of 5`}>
    {[1, 2, 3, 4, 5].map((n) => <Star key={n} size={16} className={n <= value ? "text-amber-500 fill-amber-500" : "text-gray-300"} />)}
  </div>
);

export default function ReviewSection() {
  const [reviews, setReviews] = useState([]);
  const [form, setForm] = useState(empty);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api.get("/reviews").then((r) => setReviews(r.data.reviews || [])).catch(() => setNote("Reviews could not be loaded."));
  }, []);

  const field = (key) => ({ value: form[key], onChange: (e) => setForm({ ...form, [key]: e.target.value }), className: "input-field w-full mt-1" });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.rating) return setNote("Choose a star rating.");
    setBusy(true);
    try {
      const { data } = await api.post("/reviews", form);
      setReviews((list) => [data.review, ...list]);
      setForm(empty);
      setNote("Thank you. Your review is posted.");
    } catch (err) {
      setNote(err.response?.data?.errors?.[0]?.msg || err.response?.data?.message || "Your review could not be saved. Try again.");
    }
    setBusy(false);
  };

  return (
    <section id="reviews" className="py-24 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto grid gap-10 lg:grid-cols-2 items-start">
        <div className="space-y-4">
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white">Traveller reviews</h2>
          {!reviews.length && <p className="text-gray-500">No reviews yet. Be the first to share your experience.</p>}
          {reviews.slice(0, 4).map((r) => (
            <article key={r._id} className="card p-5">
              <Stars value={r.rating} />
              <p className="my-3 text-sm text-gray-600 dark:text-gray-400 break-words">{r.text}</p>
              <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{r.name}{r.trip && <span className="font-normal text-gray-500">, {r.trip}</span>}</p>
            </article>
          ))}
        </div>
        <form onSubmit={submit} className="card p-7 space-y-4">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">Write a review</h3>
          <label className="block text-sm font-medium">Name<input required maxLength={60} {...field("name")} /></label>
          <label className="block text-sm font-medium">Trip (optional)<input maxLength={80} placeholder="Delhi to Manali" {...field("trip")} /></label>
          <div className="flex gap-1" role="group" aria-label="Rating">
            {[1, 2, 3, 4, 5].map((n) => (
              <button type="button" key={n} aria-label={`${n} stars`} aria-pressed={form.rating === n} onClick={() => setForm({ ...form, rating: n })}>
                <Star size={26} className={n <= form.rating ? "text-amber-500 fill-amber-500" : "text-gray-300"} />
              </button>
            ))}
          </div>
          <label className="block text-sm font-medium">Review<textarea required minLength={10} maxLength={500} rows={4} {...field("text")} /></label>
          <button disabled={busy} className="btn-primary w-full justify-center">{busy ? "Posting…" : "Post review"}</button>
          <p role="status" className="text-sm text-gray-500">{note}</p>
        </form>
      </div>
    </section>
  );
}
