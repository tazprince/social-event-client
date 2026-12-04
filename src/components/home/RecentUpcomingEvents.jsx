
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CalendarDays, MapPin, ArrowRight } from "lucide-react";

const RecentUpcomingEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch(
          "http://localhost:8000/recent-upcoming-events"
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
    <section className="bg-[#F7F8F4] px-5 py-20">
      <div className="mx-auto max-w-7xl">

        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

          <div>
            <span className="font-semibold uppercase tracking-widest text-[#24945f]">
              Get Involved
            </span>

            <h2 className="mt-3 text-3xl font-bold text-[#193D32] sm:text-4xl">
              Recent Upcoming Events
            </h2>

            <p className="mt-3 text-gray-500">
              Find an event and become part of something meaningful.
            </p>
          </div>

          <Link
            href="/upcoming-events"
            className="inline-flex items-center gap-2 font-semibold text-[#176b45] transition hover:gap-3"
          >
            View All Events
            <ArrowRight size={18} />
          </Link>

        </div>

        {loading ? (
          <p className="py-16 text-center text-gray-500">
            Loading events...
          </p>
        ) : events.length === 0 ? (
          <p className="py-16 text-center text-gray-500">
            No upcoming events available right now.
          </p>
        ) : (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

            {events.map((event) => (
              <div
                key={event._id}
                className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={
                      event.image ||
                      "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?q=80&w=800"
                    }
                    alt={event.title}
                    className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#176b45] shadow">
                    {event.eventType}
                  </span>
                </div>

                <div className="p-6">

                  <h3 className="text-xl font-bold text-[#193D32]">
                    {event.title}
                  </h3>

                  <div className="mt-5 space-y-3 text-sm text-gray-500">
                    <p className="flex items-center gap-2">
                      <CalendarDays size={17} className="text-[#24945f]" />
                      {event.eventDate}
                    </p>

                    <p className="flex items-center gap-2">
                      <MapPin size={17} className="text-[#24945f]" />
                      {event.location}
                    </p>
                  </div>

                  <Link
                    href={`/event/${event._id}`}
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#245C45] py-3 font-semibold text-white transition hover:bg-[#193D32]"
                  >
                    View Event
                    <ArrowRight size={17} />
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
