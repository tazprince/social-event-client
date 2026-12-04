
import { ArrowRight, Mail, Sparkles } from "lucide-react";

const News = () => {
  return (
    <section className="bg-[#f7faf7] px-5 py-20 transition-colors duration-300 dark:bg-[#090f0b]">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-[#dcebe0] bg-white px-6 py-16 text-center shadow-sm transition-colors duration-300 dark:border-[#293a30] dark:bg-[#142019] sm:px-12">

        {/* Decorative Background */}
        <div className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-[#24945f]/10 blur-3xl dark:bg-[#48a878]/10" />

        <div className="pointer-events-none absolute -bottom-28 -left-20 size-72 rounded-full bg-[#24945f]/10 blur-3xl dark:bg-[#48a878]/10" />

        <div className="relative">

          {/* Icon */}
          <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-[#e8f5ec] text-[#176b45] shadow-sm dark:bg-[#203d2b] dark:text-[#70c69a]">
            <Mail size={29} strokeWidth={1.8} />
          </div>

          {/* Small Label */}
          <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-green-600/20 bg-green-600/10 px-4 py-2 text-xs font-bold uppercase tracking-[2px] text-[#176b45] dark:border-green-400/20 dark:bg-green-400/10 dark:text-[#70c69a]">
            <Sparkles size={14} />
            Stay Updated
          </div>

          {/* Heading */}
          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#193D32] dark:text-[#f0fdf4] sm:text-4xl lg:text-5xl">
            Stay Connected With{" "}
            <i className="text-[#24945f] dark:text-[#70c69a]">
              Survive
            </i>
          </h2>

          {/* Description */}
          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-gray-600 dark:text-gray-400 sm:text-base">
            Get updates about upcoming events, community activities,
            and opportunities to make a positive impact.
            Be the first to know about ways you can help.
          </p>

          {/* Email Input & Button */}
          <div className="mx-auto mt-9 flex max-w-xl flex-col gap-3 rounded-2xl border border-[#e2ebe3] bg-[#f7faf7] p-2 dark:border-[#293a30] dark:bg-[#0e1711] sm:flex-row">

            <input
              type="email"
              placeholder="Enter your email address"
              className="min-w-0 flex-1 rounded-xl border border-transparent bg-transparent px-5 py-4 text-sm text-[#193D32] outline-none transition placeholder:text-gray-400 focus:border-[#24945f]/40 dark:text-white dark:placeholder:text-gray-500"
            />

            <button
              type="button"
              className="flex items-center justify-center gap-2 rounded-xl bg-[#176b45] px-7 py-4 font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[#124f34] hover:shadow-lg hover:shadow-green-900/20 dark:bg-[#24945f] dark:hover:bg-[#48a878] dark:hover:text-[#10271c]"
            >
              Subscribe
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>

          </div>

          {/* Bottom Text */}
          <p className="mt-6 text-xs font-medium tracking-wide text-gray-500 dark:text-gray-400">
            Stay inspired. Stay involved. Make a difference.
          </p>

        </div>
      </div>
    </section>
  );
};

export default News;
