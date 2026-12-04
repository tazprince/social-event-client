
import { Camera, ArrowUpRight } from "lucide-react";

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
    <section className="bg-[#f7faf7] px-5 py-20 transition-colors duration-300 dark:bg-[#090f0b]">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-14 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-green-600/20 bg-green-600/10 px-4 py-2 text-xs font-bold uppercase tracking-[2px] text-[#176b45] dark:border-green-400/20 dark:bg-green-400/10 dark:text-[#70c69a]">
            <Camera size={16} />
            Our Memories
          </span>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#193D32] dark:text-[#f0fdf4] sm:text-4xl lg:text-5xl">
            Moments That Matter
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-8 text-gray-600 dark:text-gray-400">
            Every volunteer, every smile, and every little effort
            creates a beautiful story of change. Explore the moments
            that bring our community together.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {galleryImages.map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl border border-[#e2ebe3] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-[#293a30] dark:bg-[#142019]"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-52 w-full object-cover transition-transform duration-700 group-hover:scale-110 sm:h-64 md:h-72"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Image Number */}
                <span className="absolute right-4 top-4 rounded-lg border border-white/20 bg-black/30 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                  0{index + 1}
                </span>

                {/* Image Title */}
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 sm:p-6">
                  <h3 className="text-sm font-bold text-white sm:text-lg">
                    {item.title}
                  </h3>

                  <div className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                    <ArrowUpRight size={18} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Text */}
        <p className="mt-10 text-center text-sm text-gray-500 dark:text-gray-400">
          Together, we create memories that inspire change.
        </p>

      </div>
    </section>
  );
};

export default Gallery;
