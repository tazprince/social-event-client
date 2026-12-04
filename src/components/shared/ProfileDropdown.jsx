"use client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import {
  ChevronDown,
  PlusCircle,
  CalendarDays,
  Users,
  LogOut,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";

const ProfileDropdown = ({ user }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogout = async () => {
  try {
    setLoading(true);

    const { error } = await authClient.signOut();

    if (error) {
      toast.error("Logout failed!");
      return;
    }

    toast.success("Logged out successfully!");
    setIsOpen(false);

    router.push("/login");
    router.refresh();

  } catch (error) {
    toast.error("Something went wrong!");
    console.log(error);
  } finally {
    setLoading(false);
  }
};
  const menuItems = [
    {
      name: "Create Event",
      href: "/create-event",
      icon: PlusCircle,
    },
    {
      name: "Manage Events",
      href: "/manage-events",
      icon: CalendarDays,
    },
    {
      name: "Joined Events",
      href: "/joined-events",
      icon: Users,
    },
  ];

  return (
    <div className="relative">
      {/* Profile Button */}
      <div className="group relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 rounded-full border border-border bg-card p-1.5 text-foreground shadow-sm transition-all duration-200 hover:border-primary"
        >
          <img
            src={user?.image || "/default-avatar.png"}
            alt="Profile"
            className="size-9 rounded-full object-cover"
          />

          <ChevronDown
            size={16}
            className={`mr-1 transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* Hover Name */}
        <span className="pointer-events-none absolute right-0 top-12 z-50 hidden whitespace-nowrap rounded-lg border border-border bg-popover px-3 py-2 text-xs font-medium text-popover-foreground shadow-lg group-hover:block">
          {user?.name}
        </span>
      </div>

      {/* Dropdown */}
      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />

          <div className="absolute right-0 top-14 z-50 w-64 overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-xl shadow-black/10 animate-in fade-in-0 zoom-in-95 duration-150">

            {/* User Information */}
            <div className="border-b border-border px-4 py-4">
              <p className="truncate font-semibold text-foreground">
                {user?.name}
              </p>

              <p className="truncate text-xs text-muted-foreground">
                {user?.email}
              </p>
            </div>

            {/* Menu Items */}
            <div className="space-y-1 p-2">
              {menuItems.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-foreground transition-all duration-200 hover:bg-accent hover:text-accent-foreground"
                  >
                    <Icon
                      size={18}
                      className="text-muted-foreground transition-colors group-hover:text-primary"
                    />
                    {item.name}
                  </Link>
                );
              })}
            </div>

            {/* Logout */}
            <div className="border-t border-border p-2">
              <button
                onClick={handleLogout}
                disabled={loading}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold text-destructive transition-all duration-200 hover:bg-destructive/10 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <LogOut size={18} />
                {loading ? "Logging out..." : "Logout"}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ProfileDropdown;