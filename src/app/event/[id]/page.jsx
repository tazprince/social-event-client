
"use client";

import useAuth from "@/hooks/useAuth";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { CalendarDays, MapPin, ArrowLeft, Users } from "lucide-react";
import { getTokenFromClient } from "@/lib/getTokenFromClient";

const EventDetailsContent = () => {
  const { id } = useParams();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  const { user, isPending, isAuthenticated } = useAuth();
  const [joining, setJoining] = useState(false);

  const router = useRouter();

  // Check if the logged-in user created this event
  const isOwnEvent =
    event?.createdBy?.toLowerCase() === user?.email?.toLowerCase();

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const token = await getTokenFromClient();
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/event/${id}`,{
          headers: {
          Authorization: `Bearer ${token}`,
        },
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Failed to fetch event!");
        }

        setEvent(data.event);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchEvent();
    }
  }, [id]);

  const handleJoinEvent = async () => {
    if (isPending) return;

    // Check authentication
    if (!isAuthenticated || !user?.email) {
      toast.error("Please login first!");
      router.push("/login");
      return;
    }

    // Prevent joining own event
    if (isOwnEvent) {
      toast.error("You cannot join your own event!");
      return;
    }

    if (joining) return;

    setJoining(true);

    try {
        // Get JWT token
    const token = await getTokenFromClient();
    if (!token) {
      throw new Error("Authentication token not found!");
    }
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/join-event`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          eventId: event._id,
          userEmail: user.email,
          userName: user.name,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Failed to join event!");
        return;
      }

      toast.success("Successfully joined the event!");
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong!");
    } finally {
      setJoining(false);
    }
  };

  if (loading) {
    return (
      <p className="bg-background py-20 text-center text-foreground">
        Loading event details...
      </p>
    );
  }

  if (!event) {
    return (
      <div className="bg-background py-20 text-center">
        <h2 className="text-2xl font-bold text-foreground">
          Event Not Found!
        </h2>

        <Link
          href="/upcoming-events"
          className="mt-5 inline-block text-primary underline"
        >
          Back to Upcoming Events
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background px-5 py-12 text-foreground transition-colors duration-300 md:py-16">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/upcoming-events"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary"
        >
          <ArrowLeft size={17} />
          Back to Upcoming Events
        </Link>

        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <img
            src={event.image}
            alt={event.title}
            className="h-64 w-full object-cover md:h-96"
          />

          <div className="p-6 md:p-10">
            <span className="rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
              {event.eventType}
            </span>

            <h1 className="mt-5 text-3xl font-bold text-card-foreground md:text-4xl">
              {event.title}
            </h1>

            <div className="mt-6 flex flex-col gap-4 text-muted-foreground sm:flex-row sm:gap-8">
              <p className="flex items-center gap-2">
                <MapPin size={19} className="text-primary" />
                {event.location}
              </p>

              <p className="flex items-center gap-2">
                <CalendarDays size={19} className="text-primary" />
                {event.eventDate}
              </p>
            </div>

            <div className="my-8 border-t border-border" />

            <h2 className="text-xl font-bold text-card-foreground">
              About This Event
            </h2>

            <p className="mt-4 whitespace-pre-line leading-8 text-muted-foreground">
              {event.description}
            </p>

            <div className="mt-10 border-t border-border pt-7">
              <button
                onClick={handleJoinEvent}
                disabled={joining || isPending || isOwnEvent}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-3.5 font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Users size={19} />

                {joining
                  ? "Joining..."
                  : isOwnEvent
                    ? "Your Own Event"
                    : "Join Event"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

const EventDetailsPage = () => {
  return (
    <Suspense
      fallback={
        <p className="bg-background py-20 text-center text-foreground">
          Loading event...
        </p>
      }
    >
      <EventDetailsContent />
    </Suspense>
  );
};

export default EventDetailsPage;
