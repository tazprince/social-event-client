
import {
  CalendarDays,
  Users,
  HeartHandshake,
  Globe,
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
    <section className="bg-white px-5 py-20">
      <div className="mx-auto max-w-7xl">

        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="font-semibold uppercase tracking-widest text-[#24945f]">
            What We Offer
          </span>

          <h2 className="mt-3 text-3xl font-bold text-[#193D32] sm:text-4xl">
            Everything Starts With You
          </h2>

          <p className="mt-4 leading-7 text-gray-500">
            We bring people together to turn small efforts into
            meaningful community changes.
          </p>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="group rounded-2xl border border-gray-100 bg-[#F7F8F4] p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex size-14 items-center justify-center rounded-xl bg-[#dff1e5] text-[#176b45] transition group-hover:bg-[#176b45] group-hover:text-white">
                  <Icon size={27} />
                </div>

                <h3 className="mt-6 text-xl font-bold text-[#193D32]">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-500">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Features;
