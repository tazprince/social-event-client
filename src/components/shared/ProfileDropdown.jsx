"use client";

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
          className="flex items-center gap-2 rounded-full border border-gray-200 p-1.5 transition hover:border-green-600"
        >
          <img
            src={user?.image || "/default-avatar.png"}
            alt="Profile"
            className="size-9 rounded-full object-cover"
          />

          <ChevronDown size={16} />
        </button>

        {/* Hover Name */}
        <span className="pointer-events-none absolute right-0 top-12 z-50 hidden whitespace-nowrap rounded-md bg-[#193D32] px-3 py-2 text-xs text-white shadow-md group-hover:block">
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

          <div className="absolute right-0 top-14 z-50 w-64 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl">
            {/* User Information */}
            <div className="border-b border-gray-100 px-4 py-4">
              <p className="font-semibold text-gray-800">{user?.name}</p>

              <p className="truncate text-xs text-gray-500">{user?.email}</p>
            </div>

            {/* Menu Items */}
            <div className="p-2">
              {menuItems.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-gray-700 transition hover:bg-green-50 hover:text-green-700"
                  >
                    <Icon size={18} />
                    {item.name}
                  </Link>
                );
              })}
            </div>

            {/* Logout */}
            <div className="border-t border-gray-100 p-2">
              <button
                onClick={handleLogout}
                disabled={loading}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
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
