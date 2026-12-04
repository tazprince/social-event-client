"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";

import { Menu, X, Sprout, LogIn, Sun, Moon } from "lucide-react";

import { Button } from "@/components/ui/button";
import useAuth from "@/hooks/useAuth";
import ProfileDropdown from "@/components/shared/ProfileDropdown";

import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const { user, isPending, isAuthenticated } = useAuth();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Upcoming Events", href: "/upcoming-events" },
  ];

  // const toggleTheme = () => {
  //   const nextTheme = !isDark;
  //   setIsDark(nextTheme);

  //   document.documentElement.classList.toggle("dark", nextTheme);
  //   localStorage.setItem("theme", nextTheme ? "dark" : "light");
  // };

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur-md">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        {/* Logo */}

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex size-11 items-center justify-center rounded-xl bg-[#176b45] text-white shadow-sm">
            <Sprout size={26} strokeWidth={2.2} />
          </div>

          <div className="flex flex-col">
            <h1 className="font-serif text-[27px] font-semibold tracking-tight leading-none text-[var(--foreground)] mt-1">
              Survive<span className="text-[#24945f]">.</span>
            </h1>

            <p className="mt-1. text-[9px] font-extrabold tracking-[2px] text-[#425b4b] dark:text-[#b2c9b8]">
              TOGETHER WE CARE
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[14px] font-semibold tracking-[1.5px] text-[#425b4b] transition-colors hover:text-[#24945f]"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="rounded-full"
            aria-label="Toggle theme"
          >
            {mounted &&
              (theme === "dark" ? <Sun size={19} /> : <Moon size={19} />)}
          </Button>

          {!isPending &&
            (isAuthenticated ? (
              <ProfileDropdown user={user} />
            ) : (
              <Link href="/login">
                <Button className="tracking-[1px] rounded-full bg-[#176b45] px-6 text-white hover:bg-[#125536]">
                  <LogIn size={17} />
                  Login
                </Button>
              </Link>
            ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-lg p-2 md:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="border-t border-[var(--border)] bg-[var(--background)] px-5 py-5 md:hidden">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="tracking-[1.5px] font-semibold text-[var(--foreground)] transition hover:text-[#24945f]"
              >
                {link.name}
              </Link>
            ))}

            <button
              onClick={toggleTheme}
              className="flex items-center gap-2 text-left font-semibold text-[var(--foreground)]"
            >
              {mounted &&
                (theme === "dark" ? <Sun size={18} /> : <Moon size={18} />)}
              Toggle Theme
            </button>

            {/* Mobile Authentication */}
            {!isPending &&
              (isAuthenticated ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={user?.image || "/default-avatar.png"}
                      alt="Profile"
                      className="size-10 rounded-full object-cover"
                    />

                    <div>
                      <p className="font-semibold text-[var(--foreground)]">
                        {user?.name}
                      </p>

                      <p className="text-xs text-gray-500">{user?.email}</p>
                    </div>
                  </div>

                  <Link
                    href="/create-event"
                    onClick={() => setIsOpen(false)}
                    className="block font-medium text-[var(--foreground)]"
                  >
                    Create Event
                  </Link>

                  <Link
                    href="/manage-events"
                    onClick={() => setIsOpen(false)}
                    className="block font-medium text-[var(--foreground)]"
                  >
                    Manage Events
                  </Link>

                  <Link
                    href="/joined-events"
                    onClick={() => setIsOpen(false)}
                    className="block font-medium text-[var(--foreground)]"
                  >
                    Joined Events
                  </Link>

                  <button
                    onClick={async () => {
                      const { error } = await authClient.signOut();

                      if (error) {
                        toast.error("Logout failed!");
                        return;
                      }

                      toast.success("Logged out successfully!");
                      setIsOpen(false);
                    }}
                    className="font-semibold text-red-600"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <Link href="/login" onClick={() => setIsOpen(false)}>
                  <Button className="w-full rounded-full bg-[#176b45] text-white hover:bg-[#125536]">
                    <LogIn size={17} />
                    Login
                  </Button>
                </Link>
              ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
