
import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  Sparkles,
  Sprout,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  const socialLinks = [
    { Icon: FaFacebookF, href: "https://facebook.com" },
    { Icon: FaInstagram, href: "https://instagram.com" },
    { Icon: FaXTwitter, href: "https://x.com" },
    { Icon: FaLinkedinIn, href: "https://linkedin.com" },
  ];

  const exploreLinks = [
    { name: "Home", href: "/" },
    { name: "Upcoming Events", href: "/upcoming-events" },
  ];

  const communityLinks = [
    { name: "Login", href: "/login" },
    { name: "Create Event", href: "/create-event" },
    { name: "Contact Us", href: "mailto:hello@survive.org" },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-[#dcebe0] bg-[#f7faf7] text-[#193d32] transition-colors duration-300 dark:border-[#293a30] dark:bg-[#090f0b] dark:text-white">
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-emerald-500/10 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 size-96 rounded-full bg-green-500/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        {/* Main Footer */}
        <div className="grid gap-14 py-16 md:grid-cols-2 lg:grid-cols-4 lg:gap-10 lg:py-20">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="group inline-flex items-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-xl bg-[#176b45] text-white shadow-lg shadow-emerald-900/20 transition duration-300 group-hover:rotate-6 group-hover:scale-105 dark:bg-[#24945f]">
                <Sprout size={27} strokeWidth={2.2} />
              </div>

              <div>
                <h2 className="font-serif text-3xl font-semibold tracking-tight">
                  Survive<span className="text-[#24945f]">.</span>
                </h2>

                <p className="mt-1 text-[9px] font-extrabold tracking-[2px] text-[#718779] dark:text-[#b2c9b8]">
                  TOGETHER WE CARE
                </p>
              </div>
            </Link>

            <p className="mt-7 max-w-md text-sm leading-8 text-[#64746a] dark:text-white/60">
              Together, we can create a stronger and more caring community.
              Discover meaningful events, connect with passionate people, and
              make a positive difference in the world.
            </p>

            {/* Social Links */}
            <div className="mt-8">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#849389] dark:text-white/40">
                Connect With Us
              </p>

              <div className="flex gap-3">
                {socialLinks.map(({ Icon, href }, index) => (
                  <a
                    key={index}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Social media"
                    className="flex size-11 items-center justify-center rounded-xl border border-[#dce8de] bg-white text-[#64746a] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#24945f] hover:bg-[#176b45] hover:text-white hover:shadow-lg hover:shadow-emerald-900/20 dark:border-white/10 dark:bg-white/5 dark:text-white/70 dark:hover:border-[#24945f] dark:hover:bg-[#176b45]"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-7 flex items-center gap-2 text-base font-bold">
              <Sparkles size={17} className="text-[#24945f]" />
              Explore
            </h3>

            <ul className="space-y-5">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-[#64746a] transition hover:translate-x-1 hover:text-[#176b45] dark:text-white/60 dark:hover:text-[#55c58b]"
                  >
                    {link.name}

                    <ArrowUpRight
                      size={14}
                      className="opacity-0 transition group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="mb-7 text-base font-bold">Get Involved</h3>

            <ul className="space-y-5">
              {communityLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-[#64746a] transition hover:translate-x-1 hover:text-[#176b45] dark:text-white/60 dark:hover:text-[#55c58b]"
                  >
                    {link.name}

                    <ArrowUpRight
                      size={14}
                      className="opacity-0 transition group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* CTA */}
        <div className="relative mb-12 flex flex-col gap-6 overflow-hidden rounded-2xl border border-[#24945f]/20 bg-gradient-to-r from-[#e8f5ec] to-white p-7 shadow-sm transition-colors duration-300 dark:from-[#176b45]/30 dark:to-[#142019] sm:flex-row sm:items-center sm:justify-between sm:p-9">
          <div className="pointer-events-none absolute -right-10 -top-16 size-48 rounded-full bg-[#24945f]/10 blur-3xl" />

          <div className="relative">
            <h3 className="text-xl font-bold text-[#193d32] dark:text-white">
              Together, we can make a difference.
            </h3>

            <p className="mt-2 text-sm text-[#64746a] dark:text-white/55">
              Be part of a community that cares and takes action.
            </p>
          </div>

          <Link
            href="/upcoming-events"
            className="relative inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#176b45] px-6 py-3 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#24945f] hover:shadow-lg hover:shadow-emerald-900/20 dark:bg-[#24945f] dark:hover:bg-[#48a878] dark:hover:text-[#10271c]"
          >
            Explore Events
            <ArrowUpRight size={17} />
          </Link>
        </div>

        {/* Contact & Copyright */}
        <div className="flex flex-col gap-4 border-t border-[#dce8de] py-7 text-sm text-[#849389] transition-colors duration-300 dark:border-white/10 dark:text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <a
            href="mailto:hello@survive.org"
            className="flex items-center gap-2 transition hover:text-[#176b45] dark:hover:text-[#55c58b]"
          >
            <Mail size={16} className="text-[#24945f]" />
            your@survive.org
          </a>

          <div className="flex items-center gap-2">
            © 2026 Survive. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
