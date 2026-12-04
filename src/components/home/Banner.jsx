
import Link from "next/link";
import { ArrowRight, Sprout, Users } from "lucide-react";

const Banner = () => {
  return (
    <section className="relative overflow-hidden bg-[#10271c]">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1559027615-cd4628902d4a?q=80&w=2000')",
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#10271c] via-[#10271c]/90 to-transparent" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 md:grid-cols-2 md:py-32">

        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-green-400/30 bg-green-400/10 px-4 py-2 text-sm font-medium text-green-300">
            <Sprout size={17} />
            Together We Can Make a Difference
          </span>

          <h1 className="mt-7 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
            Small Acts,
            <span className="block text-[#70c69a]">
              Big Changes.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-gray-300">
            Join a community of passionate people who believe
            in making the world a better place. Participate in
            meaningful events and create positive changes together.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/upcoming-events"
              className="inline-flex items-center gap-2 rounded-xl bg-[#24945f] px-7 py-3.5 font-semibold text-white transition hover:bg-[#176b45]"
            >
              Explore Events
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/create-event"
              className="rounded-xl border border-white/30 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10"
            >
              Create an Event
            </Link>
          </div>

          <div className="mt-12 flex items-center gap-3 text-sm text-gray-300">
            <Users size={21} className="text-[#70c69a]" />
            Be part of something meaningful.
          </div>
        </div>

        <div className="hidden md:block">
          <img
            src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=1000"
            alt="Community volunteers working together"
            className="h-[430px] w-full rounded-3xl object-cover shadow-2xl"
          />
        </div>

      </div>
    </section>
  );
};

export default Banner;
