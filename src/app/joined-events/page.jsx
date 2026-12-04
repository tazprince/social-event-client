"use client";

import { useEffect, useState } from "react";
import useAuth from "@/hooks/useAuth";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { CalendarDays, MapPin, ArrowRight, Users } from "lucide-react";
import { getTokenFromClient } from "@/lib/getTokenFromClient";

const JoinedEventsPage = () => {
  const { user, isPending, isAuthenticated } = useAuth();
  const router = useRouter();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isPending) return;

    if (!isAuthenticated || !user?.email) {
      setLoading(false);
      toast.error("Please login first!");
      router.push("/login");
      return;
    }
    
    
    const fetchJoinedEvents = async () => {
      try {
        const token = await getTokenFromClient();

        if (!token) {
          throw new Error("Authentication token not found!");
        }
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/joined-events?email=${user.email}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Failed to fetch joined events!");
        }

        setEvents(data.joinedEvents || []);
      } catch (error) {
        console.error(error);
        toast.error("Failed to load joined events!");
      } finally {
        setLoading(false);
      }
    };

    fetchJoinedEvents();
  }, [user, isPending, isAuthenticated, router]);

  if (isPending || loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-background transition-colors duration-300">
        <p className="text-lg font-medium text-foreground">
          Loading your joined events...
        </p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background px-5 py-12 text-foreground transition-colors duration-300 md:py-16">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10">
          <span className="text-sm font-bold uppercase tracking-[2px] text-primary">
            Your Activities
          </span>

          <h1 className="mt-3 text-3xl font-bold text-foreground md:text-4xl">
            My Joined Events
          </h1>

          <p className="mt-3 max-w-xl leading-7 text-muted-foreground">
            Keep track of all the events you have joined and be part of
            something meaningful.
          </p>

          <div className="mt-6 flex items-center gap-2 text-sm font-medium text-primary">
            <Users size={18} />
            {events.length} Events Joined
          </div>
        </div>

        {/* Empty State */}
        {events.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card px-5 py-16 text-center shadow-sm transition-colors duration-300">
            <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
              <CalendarDays size={30} />
            </div>

            <h2 className="mt-6 text-2xl font-bold text-card-foreground">
              No Joined Events Yet!
            </h2>

            <p className="mx-auto mt-3 max-w-md leading-7 text-muted-foreground">
              You haven&apos;t joined any events yet. Explore upcoming events and
              become part of a positive change.
            </p>

            <Link
              href="/upcoming-events"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:bg-primary/90"
            >
              Explore Events
              <ArrowRight size={18} />
            </Link>
          </div>
        ) : (
          /* Events Grid */
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <div
                key={event._id}
                className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <span className="absolute left-4 top-4 rounded-full border border-border bg-background/95 px-4 py-2 text-xs font-bold text-primary shadow-sm">
                    {event.eventType}
                  </span>
                </div>

                <div className="p-5">
                  <h2 className="line-clamp-1 text-xl font-bold text-card-foreground">
                    {event.title}
                  </h2>

                  <div className="mt-4 space-y-3 text-sm text-muted-foreground">
                    <p className="flex items-center gap-2">
                      <MapPin size={17} className="shrink-0 text-primary" />
                      {event.location}
                    </p>

                    <p className="flex items-center gap-2">
                      <CalendarDays
                        size={17}
                        className="shrink-0 text-primary"
                      />
                      {event.eventDate}
                    </p>
                  </div>

                  <Link
                    href={`/event/${event._id}`}
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-3 font-semibold text-primary-foreground transition hover:bg-primary/90"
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
    </main>
  );
};

export default JoinedEventsPage;
