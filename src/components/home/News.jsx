
import { ArrowRight, Mail } from "lucide-react";

const News = () => {
  return (
    <section className="bg-[#F7F8F4] px-5 py-20">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-[#10271c] px-6 py-16 text-center sm:px-12">

        <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-[#24945f]/20 text-[#70c69a]">
          <Mail size={30} />
        </div>

        <h2 className="mt-7 text-3xl font-bold text-white sm:text-4xl">
          Stay Connected With <i>Survive</i>
        </h2>

        <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-300">
          Get updates about upcoming events, community activities,
          and opportunities to make a positive impact.
        </p>

        <div className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row">
          <input
            type="email"
            placeholder="Enter your email address"
            className="min-w-0 flex-1 rounded-xl border border-white/20 bg-white/10 px-5 py-4 text-white outline-none placeholder:text-gray-400 focus:border-[#70c69a]"
          />

          <button
            type="button"
            className="flex items-center justify-center gap-2 rounded-xl bg-[#24945f] px-7 py-4 font-semibold text-white transition hover:bg-[#176b45]"
          >
            Subscribe
            <ArrowRight size={18} />
          </button>
        </div>

        <p className="mt-5 text-xs text-gray-400">
          Stay inspired. Stay involved. Make a difference.
        </p>

      </div>
    </section>
  );
};

export default News;
