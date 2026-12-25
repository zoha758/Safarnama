import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const PLACES = [
  { id: "manali", name: "Manali", line: "Pine valleys, mountain rivers and slow mornings.", photo: "/places/manali.jpg", position: "center 35%" },
  { id: "goa", name: "Goa", line: "Beach shacks, warm water and late seafood dinners.", photo: "/places/goa.jpg", position: "center 85%" },
  { id: "jaipur", name: "Jaipur", line: "Hill forts, old bazaars and rooftop evenings.", photo: "/places/jaipur.jpg", position: "center 55%" },
  { id: "kerala", name: "Kerala", line: "Quiet backwaters and coconut shade.", photo: "/places/kerala.jpg", position: "center 74%" },
];

export default function SceneHero() {
  const [place, setPlace] = useState(PLACES[0]);

  return (
    <section className="pt-16">
      <div className="relative flex min-h-[640px] h-[calc(100vh-4rem)] flex-col justify-end overflow-hidden bg-primary-900">
        {PLACES.map((p) => (
          <img key={p.id} src={p.photo} style={{ objectPosition: p.position }} alt={p.id === place.id ? `${p.name} scenery` : ""}
            onError={(e) => { e.currentTarget.style.visibility = "hidden"; }}
            className={`absolute inset-0 h-full w-full object-cover motion-safe:transition-all motion-safe:duration-1000 ${p.id === place.id ? "opacity-100 scale-100" : "opacity-0 scale-105"}`} />
        ))}
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 pb-10">
          <h1 className="text-4xl sm:text-6xl leading-tight text-white mb-4">Plan group trips<br />without the chaos</h1>
          <p className="text-lg text-white/90 max-w-xl mb-6" aria-live="polite">{place.line}</p>
          <Link to="/register" className="btn-primary px-6 py-3">Plan {place.name} <ArrowRight size={16} /></Link>

          <div className="mt-10 grid grid-cols-4 gap-2 sm:gap-4" role="group" aria-label="Choose a destination">
            {PLACES.map((p) => (
              <button key={p.id} onClick={() => setPlace(p)} aria-pressed={p.id === place.id}
                className={`relative h-20 sm:h-28 overflow-hidden rounded-md border-2 bg-primary-800 ${p.id === place.id ? "border-white" : "border-white/30 hover:border-white/70"}`}>
                <img src={p.photo} style={{ objectPosition: p.position }} alt="" className="absolute inset-0 h-full w-full object-cover" onError={(e) => { e.currentTarget.style.visibility = "hidden"; }} />
                <span className="absolute inset-x-0 bottom-0 bg-black/55 py-1 text-xs sm:text-sm font-semibold text-white">{p.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
