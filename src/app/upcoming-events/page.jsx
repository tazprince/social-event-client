
"use client";

import { useEffect, useState } from "react";

const UpcomingEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
  try {
    const res = await fetch("http://localhost:8000/upcoming-events");

    const data = await res.json();

    if (!res.ok) {
      throw new Error("Failed to fetch events!");
    }

    setEvents(Array.isArray(data) ? data : data.events || []);

  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};

    fetchEvents();
  }, []);

  if (loading) {
    return <p className="py-20 text-center">Loading events...</p>;
  }

  return (
    <main className="min-h-screen bg-[#F7F8F4] px-5 py-16">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-[#193D32]">
            Upcoming Events
          </h1>

          <p className="mt-3 text-gray-500">
            Explore events and make a difference in your community.
          </p>
        </div>

        {events.length === 0 ? (
          <p className="py-16 text-center text-gray-500">
            No upcoming events available.
          </p>
        ) : (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

            {events.map((event) => (
              <div
                key={event._id}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <img
                  src={event.image}
                  alt={event.title}
                  className="h-52 w-full object-cover"
                />

                <div className="p-5">

                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800">
                    {event.eventType}
                  </span>

                  <h2 className="mt-4 text-xl font-bold text-[#193D32]">
                    {event.title}
                  </h2>

                  <div className="mt-4 space-y-2 text-sm text-gray-500">
                    <p>📍 {event.location}</p>

                    <p>📅 {event.eventDate}</p>
                  </div>

                  <button
                    onClick={() =>
                      window.location.href = `/event/${event._id}`
                    }
                    className="mt-6 w-full rounded-lg bg-[#245C45] py-3 font-semibold text-white transition hover:bg-[#193D32]"
                  >
                    View Event
                  </button>

                </div>
              </div>
            ))}

          </div>
        )}

      </div>
    </main>
  );
};

export default UpcomingEvents;
