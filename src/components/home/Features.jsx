
import {
  CalendarDays,
  Users,
  HeartHandshake,
  Globe,
  ArrowUpRight,
} from "lucide-react";

const features = [
  {
    icon: CalendarDays,
    title: "Discover Events",
    description:
      "Explore upcoming community events and find opportunities to make a difference.",
  },
  {
    icon: Users,
    title: "Join Community",
    description:
      "Connect with like-minded people and work together towards meaningful goals.",
  },
  {
    icon: HeartHandshake,
    title: "Create Events",
    description:
      "Organize your own social initiatives and invite others to participate.",
  },
  {
    icon: Globe,
    title: "Make an Impact",
    description:
      "Contribute your time and effort to build a better and more sustainable society.",
  },
];

const Features = () => {
  return (
    <section className="bg-[#f7faf7] px-5 py-20 transition-colors duration-300 dark:bg-[#090f0b]">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-green-600/20 bg-green-600/10 px-4 py-2 text-xs font-bold uppercase tracking-[2px] text-[#176b45] dark:border-green-400/20 dark:bg-green-400/10 dark:text-[#70c69a]">
            What We Offer
          </span>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#193D32] dark:text-[#f0fdf4] sm:text-4xl lg:text-5xl">
            Everything Starts With You
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-gray-600 dark:text-gray-400">
            We bring people together to turn small efforts into
            meaningful community changes. Every action matters,
            and every person can make a difference.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl border border-[#e2ebe3] bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#24945f]/40 hover:shadow-xl hover:shadow-green-900/10 dark:border-[#293a30] dark:bg-[#142019] dark:hover:border-[#48a878]/50 dark:hover:shadow-black/30"
              >
                {/* Decorative Number */}
                <span className="absolute right-6 top-5 text-5xl font-black text-[#176b45]/[0.06] dark:text-white/[0.04]">
                  0{index + 1}
                </span>

                {/* Icon */}
                <div className="flex size-14 items-center justify-center rounded-2xl bg-[#e8f5ec] text-[#176b45] transition-all duration-300 group-hover:bg-[#176b45] group-hover:text-white group-hover:shadow-lg group-hover:shadow-green-900/20 dark:bg-[#203d2b] dark:text-[#70c69a] dark:group-hover:bg-[#48a878] dark:group-hover:text-[#10271c]">
                  <Icon size={26} strokeWidth={1.8} />
                </div>

                {/* Content */}
                <h3 className="mt-7 text-xl font-bold text-[#193D32] transition-colors group-hover:text-[#24945f] dark:text-[#f0fdf4] dark:group-hover:text-[#70c69a]">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>

                {/* Bottom Decoration */}
                <div className="mt-7 flex items-center justify-between">
                  <div className="h-1 w-12 rounded-full bg-[#24945f]/30 transition-all duration-300 group-hover:w-20 group-hover:bg-[#24945f] dark:bg-[#48a878]/30 dark:group-hover:bg-[#48a878]" />

                  <ArrowUpRight
                    size={19}
                    className="text-gray-300 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#24945f] dark:text-gray-600 dark:group-hover:text-[#70c69a]"
                  />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Features;
