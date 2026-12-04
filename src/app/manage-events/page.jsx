"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Pencil,
  Trash2,
  MapPin,
  CalendarDays,
  Plus,
  CalendarX,
} from "lucide-react";
import useAuth from "@/hooks/useAuth";
import EditEventForm from "@/components/event/EditEventForm";
import DeleteEventButton from "@/components/event/DeleteEventButton";
import { getTokenFromClient } from "@/lib/getTokenFromClient";

const ManageEvents = () => {
  const { user, isPending, isAuthenticated } = useAuth();
  const router = useRouter();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isPending) return;

    if (!isAuthenticated || !user?.email) {
      router.push("/login");
      return;
    }

    const fetchMyEvents = async () => {
      try {
        const token = await getTokenFromClient();
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/my-events?email=${user.email}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        const data = await res.json();

        if (res.ok) {
          setEvents(data.events || []);
        } else {
          console.error(data.message);
        }
      } catch (error) {
        console.error("Failed to fetch events:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMyEvents();
  }, [isPending, isAuthenticated, user, router]);

  if (isPending || loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background transition-colors duration-300">
        <p className="font-medium text-foreground">Loading your events...</p>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-background px-5 py-12 text-foreground transition-colors duration-300 md:px-8 md:py-16">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">
              Your Dashboard
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Manage Events
            </h1>

            <p className="mt-3 text-muted-foreground">
              View, edit and manage the events you have created.
            </p>
          </div>

          <Link
            href="/create-event"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            <Plus size={19} />
            Create New Event
          </Link>
        </div>

        {/* Event Count */}
        <div className="mb-7 flex items-center justify-between rounded-xl border border-border bg-card px-5 py-4">
          <p className="font-semibold text-card-foreground">Your Events</p>

          <span className="rounded-full bg-primary/10 px-4 py-1.5 text-sm font-bold text-primary">
            {events.length} Events
          </span>
        </div>

        {/* Empty State */}
        {events.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card px-6 py-20 text-center shadow-sm">
            <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-full bg-primary/10">
              <CalendarX size={30} className="text-primary" />
            </div>

            <h2 className="text-xl font-bold text-card-foreground">
              No Events Created Yet
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted-foreground">
              You haven&apos;t created any events yet. Start creating an event
              and make a positive difference in your community.
            </p>

            <Link
              href="/create-event"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:bg-primary/90"
            >
              <Plus size={18} />
              Create Your First Event
            </Link>
          </div>
        ) : (
          /* Events Grid */
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <div
                key={event._id}
                className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Thumbnail */}
                <div className="relative overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <span className="absolute left-4 top-4 rounded-full border border-border bg-background/95 px-3 py-1.5 text-xs font-bold text-primary shadow-sm">
                    {event.eventType}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h2 className="line-clamp-1 text-xl font-bold text-card-foreground">
                    {event.title}
                  </h2>

                  <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin size={16} className="shrink-0 text-primary" />
                    <span className="line-clamp-1">{event.location}</span>
                  </p>

                  <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                    <CalendarDays size={16} className="shrink-0 text-primary" />
                    {new Date(event.eventDate).toLocaleDateString("en-GB")}
                  </p>

                  {/* Edit and Delete Buttons */}
                  <div className="mt-6 grid grid-cols-2 gap-3 border-t border-border pt-5">
                    <div className="w-full min-w-0">
                      <EditEventForm event={event} />
                    </div>

                    <div className="w-full min-w-0">
                      <DeleteEventButton eventId={event._id} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ManageEvents;
