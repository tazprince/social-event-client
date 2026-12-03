"use client";

import { useEffect, useState } from "react";
import useAuth from "@/hooks/useAuth";
import {
  CalendarDays,
  MapPin,
  ImagePlus,
  HeartHandshake,
  ArrowLeft,
  Send,
} from "lucide-react";

import Link from "next/link";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const eventTypes = [
  "Cleanup",
  "Plantation",
  "Donation",
  "Blood Donation",
  "Community Service",
  "Education",
  "Other",
];

const initialForm = {
  title: "",
  description: "",
  eventType: "",
  image: "",
  location: "",
  eventDate: "",
};

export default function CreateEventPage() {
  const [form, setForm] = useState(initialForm);
  const [today, setToday] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  // Get logged-in user
  const { user, isPending, isAuthenticated } = useAuth();

  const update = (field, value) =>
    setForm((current) => ({
      ...current,
      [field]: value,
    }));

  useEffect(() => {
    const tomorrow = new Date();

    tomorrow.setDate(tomorrow.getDate() + 1);

    const formattedDate = [
      tomorrow.getFullYear(),
      String(tomorrow.getMonth() + 1).padStart(2, "0"),
      String(tomorrow.getDate()).padStart(2, "0"),
    ].join("-");

    setToday(formattedDate);
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Wait until session loading finishes
    if (isPending) return;

    // Check user authentication
    if (!isAuthenticated || !user?.email) {
      toast.error("Please login first!");
      router.push("/login");
      return;
    }

    // Check event type
    if (!form.eventType) {
      toast.error("Please select an event type!");
      return;
    }

    // Check event date
    if (!form.eventDate || form.eventDate <= today) {
      toast.error("Please select a future date!");
      return;
    }

    if (loading) return;

    setLoading(true);

    try {
      // Add creator email with event information
      const eventData = {
        ...form,
        createdBy: user.email,
      };

      const res = await fetch("http://localhost:8000/create-event", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(eventData),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Failed to create event!");
        return;
      }

      toast.success("Event created successfully!");

      setForm(initialForm);

      router.push("/upcoming-events");
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F7F8F4] px-5 py-12 md:px-8 md:py-20">
      <div className="mx-auto max-w-4xl">
        {/* Back Button */}
        <Link
          href="/upcoming-events"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-green-700"
        >
          <ArrowLeft size={17} />
          Back to Upcoming Events
        </Link>

        {/* Heading */}
        <div className="mb-10">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
            <HeartHandshake size={17} />
            Make a Difference
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-[#193D32] md:text-5xl">
            Create an Event
          </h1>

          <p className="mt-4 max-w-2xl leading-7 text-gray-500">
            Bring people together for a meaningful cause. Create an event,
            inspire your community, and make a positive impact on the world.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-10"
        >
          <div className="mb-8 border-b border-gray-100 pb-6">
            <h2 className="text-xl font-bold text-[#193D32]">
              Event Information
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Fill in the details below to publish your event.
            </p>
          </div>

          <div className="grid gap-6">
            {/* Event Title */}
            <div className="grid gap-2">
              <Label htmlFor="title">Event Title</Label>

              <Input
                id="title"
                placeholder="e.g. Winter Clothes Distribution"
                value={form.title}
                onChange={(event) => update("title", event.target.value)}
                required
                minLength={5}
              />
            </div>

            {/* Event Type */}
            <div className="grid gap-2">
              <Label>Event Type</Label>

              <Select
                value={form.eventType}
                onValueChange={(value) => update("eventType", value ?? "")}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select event type" />
                </SelectTrigger>

                <SelectContent>
                  {eventTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Location */}
            <div className="grid gap-2">
              <Label htmlFor="location">Event Location</Label>

              <div className="relative">
                <MapPin
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <Input
                  id="location"
                  placeholder="e.g. Mirpur 10, Dhaka"
                  className="pl-10"
                  value={form.location}
                  onChange={(event) => update("location", event.target.value)}
                  required
                />
              </div>
            </div>

            {/* Event Date */}
            <div className="grid gap-2">
              <Label htmlFor="eventDate">Event Date</Label>

              <div className="relative">
                <CalendarDays
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <Input
                  id="eventDate"
                  type="date"
                  min={today}
                  className="pl-10"
                  value={form.eventDate}
                  onChange={(event) => update("eventDate", event.target.value)}
                  required
                />
              </div>

              <p className="text-xs text-gray-400">
                Select a future date for your event.
              </p>
            </div>

            {/* Image URL */}
            <div className="grid gap-2">
              <Label htmlFor="image">Event Thumbnail Image URL</Label>

              <div className="relative">
                <ImagePlus
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <Input
                  id="image"
                  type="url"
                  placeholder="https://example.com/event-image.jpg"
                  className="pl-10"
                  value={form.image}
                  onChange={(event) => update("image", event.target.value)}
                  required
                />
              </div>
            </div>

            {/* Description */}
            <div className="grid gap-2">
              <Label htmlFor="description">Event Description</Label>

              <Textarea
                id="description"
                placeholder="Tell people what this event is about, what you plan to do, and how they can contribute..."
                className="min-h-36 resize-y"
                value={form.description}
                onChange={(event) => update("description", event.target.value)}
                required
                minLength={20}
              />
            </div>
          </div>

          {/* Actions */}
          <div className="mt-10 flex flex-col-reverse justify-end gap-3 border-t border-gray-100 pt-6 sm:flex-row">
            <Button
              type="button"
              variant="outline"
              className="h-12 rounded-lg px-6"
              onClick={() => setForm(initialForm)}
            >
              Clear Form
            </Button>

            <Button
              type="submit"
              disabled={loading || isPending}
              className="h-12 rounded-lg bg-[#245C45] px-7 text-white hover:bg-[#193D32]"
            >
              <Send size={17} />
              {loading ? "Creating Event..." : "Create Event"}
            </Button>
          </div>
        </form>

        {/* Bottom Message */}
        <p className="mt-6 text-center text-sm text-gray-400">
          Every small action can create a big change. Thank you for making a
          difference!
        </p>
      </div>
    </main>
  );
}
