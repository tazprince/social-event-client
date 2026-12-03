"use client";

import useAuth from "@/hooks/useAuth";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { CalendarDays, MapPin, ArrowLeft, Users } from "lucide-react";

const EventDetailsContent = () => {
  const { id } = useParams();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  const { user, isPending, isAuthenticated } = useAuth();
  const [joining, setJoining] = useState(false);

  const router = useRouter();

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await fetch(`http://localhost:8000/event/${id}`);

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

    if (joining) return;

    setJoining(true);

    try {
      const res = await fetch("http://localhost:8000/join-event", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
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
    return <p className="py-20 text-center">Loading event details...</p>;
  }

  if (!event) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-2xl font-bold text-[#193D32]">Event Not Found!</h2>

        <Link
          href="/upcoming-events"
          className="mt-5 inline-block text-green-700 underline"
        >
          Back to Upcoming Events
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#F7F8F4] px-5 py-12 md:py-16">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/upcoming-events"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-green-700"
        >
          <ArrowLeft size={17} />
          Back to Upcoming Events
        </Link>

        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <img
            src={event.image}
            alt={event.title}
            className="h-64 w-full object-cover md:h-96"
          />

          <div className="p-6 md:p-10">
            <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
              {event.eventType}
            </span>

            <h1 className="mt-5 text-3xl font-bold text-[#193D32] md:text-4xl">
              {event.title}
            </h1>

            <div className="mt-6 flex flex-col gap-4 text-gray-500 sm:flex-row sm:gap-8">
              <p className="flex items-center gap-2">
                <MapPin size={19} className="text-green-700" />
                {event.location}
              </p>

              <p className="flex items-center gap-2">
                <CalendarDays size={19} className="text-green-700" />
                {event.eventDate}
              </p>
            </div>

            <div className="my-8 border-t border-gray-100" />

            <h2 className="text-xl font-bold text-[#193D32]">
              About This Event
            </h2>

            <p className="mt-4 whitespace-pre-line leading-8 text-gray-600">
              {event.description}
            </p>

            <div className="mt-10 border-t border-gray-100 pt-7">
              <button
                onClick={handleJoinEvent}
                disabled={joining || isPending}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#245C45] py-3.5 font-semibold text-white transition hover:bg-[#193D32] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Users size={19} />

                {joining ? "Joining..." : "Join Event"}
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
    <Suspense fallback={<p className="py-20 text-center">Loading event...</p>}>
      <EventDetailsContent />
    </Suspense>
  );
};

export default EventDetailsPage;
