import { useState, useEffect } from "react";

const mentors = [
  {
    id: 1,
    name: "Manoaj K",
    image: "/images/manoj-k-poster.png",
    alt: "Manoaj K - Chess Coach",
  },
  {
    id: 2,
    name: "Felix A",
    image: "/images/felix-poster.png",
    alt: "Felix A - Chess Coach Assistant",
  },
  {
    id: 3,
    name: "Akshay Vino V",
    image: "/images/akshay-poster.png",
    alt: "Akshay Vino V - Chess Coach Assistant",
  },
];

const MentorshipSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedMentor, setSelectedMentor] = useState(null);

  // Automatic sliding every 3 seconds
  useEffect(() => {
    if (selectedMentor) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % mentors.length);
    }, 7000);

    return () => clearInterval(interval);
  }, [selectedMentor]);

  // Keyboard Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedMentor(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Prevent background scrolling in full view
  useEffect(() => {
    document.body.style.overflow = selectedMentor ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedMentor]);

  // Three posters in a continuous circular sequence
  const visibleMentors = [0, 1, 2].map(
    (offset) => mentors[(currentSlide + offset) % mentors.length],
  );

  return (
    <section className="relative overflow-hidden bg-slate-950 py-16 px-3 sm:px-6">
      {/* Premium Background Glow */}
      <div
        className="absolute w-80 h-80 rounded-full
        bg-amber-500/10 blur-[120px]
        top-10 left-1/2 -translate-x-1/2 pointer-events-none"
      />

      <div className="relative max-w-5xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-10">
          <p
            className="text-amber-400 text-xs sm:text-sm
            font-bold tracking-[0.35em] uppercase mb-3"
          >
            Meet Our Team
          </p>

          <h2
            className="text-3xl sm:text-4xl md:text-5xl
            font-black text-white"
          >
            Our <span className="text-amber-400">Chess Coaches</span>
          </h2>

          <div
            className="w-16 h-[3px] bg-amber-400
            rounded-full mx-auto mt-5"
          />
        </div>

        {/* Premium Three Poster Slider */}
        <div
          className="grid grid-cols-3 items-center
          gap-2 sm:gap-6 md:gap-9"
        >
          {visibleMentors.map((mentor, index) => (
            <button
              key={mentor.id}
              type="button"
              onClick={() => setSelectedMentor(mentor)}
              aria-label={`View ${mentor.name} poster`}
              className={`
                relative overflow-hidden rounded-lg sm:rounded-2xl
                p-[2px] sm:p-1
                bg-gradient-to-br from-amber-300
                via-yellow-600 to-amber-900
                shadow-xl
                transition-all duration-700 ease-in-out
                ${
                  index === 1
                    ? "scale-100 opacity-100 shadow-amber-400/20"
                    : "scale-[0.88] opacity-70"
                }
              `}
            >
              <div
                className="aspect-[3/4] overflow-hidden
                rounded-md sm:rounded-xl bg-slate-900"
              >
                <img
                  src={mentor.image}
                  alt={mentor.alt}
                  loading="lazy"
                  className="w-full h-full object-contain
                    transition-transform duration-700
                    hover:scale-105"
                />
              </div>
            </button>
          ))}
        </div>

        {/* Minimal Slider Indicators */}
        <div
          className="flex justify-center items-center
          gap-2 mt-8"
        >
          {mentors.map((mentor, index) => (
            <span
              key={mentor.id}
              className={`rounded-full transition-all duration-500 ${
                currentSlide === index
                  ? "w-7 h-1.5 bg-amber-400"
                  : "w-1.5 h-1.5 bg-slate-600"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Full Poster View - No Close Button */}
      {selectedMentor && (
        <div
          className="fixed inset-0 z-[9999]
            bg-black/95 backdrop-blur-md
            flex items-center justify-center p-3"
          onClick={() => setSelectedMentor(null)}
        >
          <img
            src={selectedMentor.image}
            alt={selectedMentor.alt}
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[92vh]
              w-auto h-auto object-contain
              rounded-lg shadow-2xl"
          />
        </div>
      )}
    </section>
  );
};

export default MentorshipSlider;
