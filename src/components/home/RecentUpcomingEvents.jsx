
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  MapPin,
  ArrowRight,
  CalendarX,
  Sparkles,
} from "lucide-react";

const RecentUpcomingEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/recent-upcoming-events`
        );

        const data = await res.json();

        if (!res.ok) {
          throw new Error("Failed to fetch events!");
        }

        setEvents(data.events || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  return (
    <section className="bg-[#f7faf7] px-5 py-20 transition-colors duration-300 dark:bg-[#090f0b]">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-green-600/20 bg-green-600/10 px-4 py-2 text-xs font-bold uppercase tracking-[2px] text-[#176b45] dark:border-green-400/20 dark:bg-green-400/10 dark:text-[#70c69a]">
              <Sparkles size={15} />
              Get Involved
            </span>

            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#193D32] dark:text-[#f0fdf4] sm:text-4xl lg:text-5xl">
              Recent Upcoming Events
            </h2>

            <p className="mt-4 max-w-xl leading-7 text-gray-600 dark:text-gray-400">
              Find an event, connect with passionate people,
              and become part of something meaningful.
            </p>
          </div>

          <Link
            href="/upcoming-events"
            className="group inline-flex w-fit items-center gap-2 rounded-xl border border-[#176b45]/20 bg-white px-5 py-3 font-semibold text-[#176b45] shadow-sm transition-all duration-300 hover:border-[#176b45] hover:bg-[#176b45] hover:text-white dark:border-[#48a878]/30 dark:bg-[#142019] dark:text-[#70c69a] dark:hover:bg-[#48a878] dark:hover:text-[#10271c]"
          >
            View All Events
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-[#293a30] dark:bg-[#142019]"
              >
                <div className="h-56 animate-pulse bg-gray-200 dark:bg-[#263a2d]" />

                <div className="space-y-4 p-6">
                  <div className="h-5 w-3/4 animate-pulse rounded bg-gray-200 dark:bg-[#263a2d]" />
                  <div className="h-4 w-1/2 animate-pulse rounded bg-gray-200 dark:bg-[#263a2d]" />
                  <div className="h-4 w-2/3 animate-pulse rounded bg-gray-200 dark:bg-[#263a2d]" />
                  <div className="h-11 animate-pulse rounded-xl bg-gray-200 dark:bg-[#263a2d]" />
                </div>
              </div>
            ))}
          </div>
        ) : events.length === 0 ? (
          /* Empty State */
          <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-gray-300 bg-white px-5 py-20 text-center dark:border-[#293a30] dark:bg-[#142019]">
            <div className="flex size-20 items-center justify-center rounded-2xl bg-[#e8f5ec] text-[#176b45] dark:bg-[#203d2b] dark:text-[#70c69a]">
              <CalendarX size={35} />
            </div>

            <h3 className="mt-6 text-xl font-bold text-[#193D32] dark:text-[#f0fdf4]">
              No Upcoming Events
            </h3>

            <p className="mt-2 max-w-md text-sm leading-7 text-gray-500 dark:text-gray-400">
              There are no upcoming events available right now.
              Check back later for new opportunities to get involved.
            </p>

            <Link
              href="/upcoming-events"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#176b45] px-6 py-3 font-semibold text-white transition hover:bg-[#124f34]"
            >
              Explore Events
              <ArrowRight size={17} />
            </Link>
          </div>
        ) : (
          /* Event Cards */
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <div
                key={event._id}
                className="group overflow-hidden rounded-2xl border border-[#e2ebe3] bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#24945f]/40 hover:shadow-xl hover:shadow-green-900/10 dark:border-[#293a30] dark:bg-[#142019] dark:hover:border-[#48a878]/50 dark:hover:shadow-black/30"
              >
                {/* Event Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={
                      event.image ||
                      "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?q=80&w=800"
                    }
                    alt={event.title}
                    loading="lazy"
                    className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Image Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                  {/* Category Badge */}
                  <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-white/95 px-4 py-2 text-xs font-bold text-[#176b45] shadow-lg backdrop-blur-md">
                    {event.eventType}
                  </span>

                  {/* Image Decoration */}
                  <div className="absolute bottom-4 right-4 flex size-10 items-center justify-center rounded-full border border-white/30 bg-black/20 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowRight size={19} />
                  </div>
                </div>

                {/* Event Information */}
                <div className="p-6">

                  <h3 className="line-clamp-2 min-h-14 text-xl font-bold leading-7 text-[#193D32] transition-colors group-hover:text-[#24945f] dark:text-[#f0fdf4] dark:group-hover:text-[#70c69a]">
                    {event.title}
                  </h3>

                  <div className="my-5 space-y-3 border-y border-gray-100 py-5 dark:border-[#293a30]">

                    {/* Date */}
                    <div className="flex items-center gap-3">
                      <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#e8f5ec] text-[#176b45] dark:bg-[#203d2b] dark:text-[#70c69a]">
                        <CalendarDays size={17} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                          Event Date
                        </p>
                        <p className="truncate text-sm font-semibold text-gray-700 dark:text-gray-300">
                          {event.eventDate}
                        </p>
                      </div>
                    </div>

                    {/* Location */}
                    <div className="flex items-center gap-3">
                      <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#e8f5ec] text-[#176b45] dark:bg-[#203d2b] dark:text-[#70c69a]">
                        <MapPin size={17} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                          Location
                        </p>
                        <p className="truncate text-sm font-semibold text-gray-700 dark:text-gray-300">
                          {event.location}
                        </p>
                      </div>
                    </div>

                  </div>

                  {/* View Event Button */}
                  <Link
                    href={`/event/${event._id}`}
                    className="group/btn flex w-full items-center justify-center gap-2 rounded-xl bg-[#176b45] py-3.5 font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[#124f34] hover:shadow-lg hover:shadow-green-900/20 dark:bg-[#24945f] dark:hover:bg-[#48a878] dark:hover:text-[#10271c]"
                  >
                    View Event
                    <ArrowRight
                      size={17}
                      className="transition-transform duration-300 group-hover/btn:translate-x-1"
                    />
                  </Link>

                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};

export default RecentUpcomingEvents;
