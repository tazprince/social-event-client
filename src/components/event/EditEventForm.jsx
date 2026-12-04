"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Pencil, PackageCheck } from "lucide-react";
import { toast } from "react-hot-toast";

const eventTypes = [
  "Cleanup",
  "Plantation",
  "Donation",
  "Blood Donation",
  "Community Service",
  "Education",
  "Other",
];

const EditEventForm = ({ event }) => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    title: event.title || "",
    location: event.location || "",
    eventType: event.eventType || "",
    eventDate: event.eventDate
      ? new Date(event.eventDate).toLocaleDateString("en-CA")
      : "",
    image: event.image || "",
    description: event.description || "",
  });

  const update = (field, value) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`http://localhost:8000/events/${event._id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const responseText = await res.text();

      let data = {};

      try {
        data = JSON.parse(responseText);
      } catch {
        console.error("Backend response is not JSON:", responseText);
        throw new Error("Backend returned HTML instead of JSON");
      }

      if (!res.ok) {
        toast.error(data.message || "Failed to update event");
        return;
      }

      toast.success("Event updated successfully!");
      setOpen(false);
      window.location.reload();
    } catch (error) {
      console.error("Update Error:", error);
      toast.error(error.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      
        <Button
          variant="outline"
          className="w-full border-[#245C45] py-2.5 text-sm font-semibold text-[#245C45] hover:bg-[#245C45] hover:text-white"
           onClick={() => setOpen(true)}
        >
          <Pencil size={17} />
          Edit
        </Button>


      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-[#193D32]">
            Edit Event
          </DialogTitle>

          <DialogDescription>
            Update your event information below.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="mt-4 space-y-5">
          <div className="grid gap-2">
            <Label htmlFor="title">Event Title</Label>
            <Input
              id="title"
              value={form.title}
              onChange={(e) => update("title", e.target.value)}
              required
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              value={form.location}
              onChange={(e) => update("location", e.target.value)}
              required
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="eventType">Event Type</Label>
            <Select
              value={form.eventType}
              onValueChange={(value) => update("eventType", value)}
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

          <div className="grid gap-2">
            <Label htmlFor="eventDate">Event Date</Label>
            <Input
              id="eventDate"
              type="date"
              min={new Date().toISOString().split("T")[0]}
              value={form.eventDate}
              onChange={(e) => update("eventDate", e.target.value)}
              required
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="image">Thumbnail URL</Label>
            <Input
              id="image"
              type="url"
              value={form.image}
              onChange={(e) => update("image", e.target.value)}
              required
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              className="min-h-32"
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
              required
            />
          </div>

          <div className="flex justify-end gap-3 pt-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={loading}
              className="bg-[#245C45] text-white hover:bg-[#193D32]"
            >
              <PackageCheck size={17} />
              {loading ? "Updating..." : "Update Event"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditEventForm;
