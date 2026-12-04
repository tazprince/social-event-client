
import { Camera } from "lucide-react";

const galleryImages = [
  {
    image:
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?q=80&w=900",
    title: "Community Support",
  },
  {
    image:
      "https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=900",
    title: "Helping Children",
  },
  {
    image:
      "https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=900",
    title: "Community Gathering",
  },
  {
    image:
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?q=80&w=900",
    title: "Nature Protection",
  },
  {
    image:
      "https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=900",
    title: "Volunteer Activities",
  },
  {
    image:
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=900",
    title: "Working Together",
  },
];

const Gallery = () => {
  return (
    <section className="bg-white px-5 py-20">
      <div className="mx-auto max-w-7xl">

        <div className="mb-12 text-center">
          <span className="inline-flex items-center gap-2 font-semibold uppercase tracking-widest text-[#24945f]">
            <Camera size={18} />
            Our Memories
          </span>

          <h2 className="mt-3 text-3xl font-bold text-[#193D32] sm:text-4xl">
            Moments That Matter
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-500">
            Every volunteer, every smile, and every little effort
            creates a beautiful story of change.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {galleryImages.map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-52 w-full object-cover transition duration-500 group-hover:scale-110 sm:h-64 md:h-72"
              />

              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-transparent to-transparent p-5 opacity-100 transition">
                <h3 className="font-semibold text-white sm:text-lg">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Gallery;
