import Link from "next/link";
import { ArrowUpRight, Mail, Sparkles, Sprout } from "lucide-react";

import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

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
    <footer className="relative overflow-hidden bg-[#10271c] text-white">
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-emerald-500/10 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 size-96 rounded-full bg-green-500/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        {/* Main Footer */}
        <div className="grid gap-14 py-20 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="group inline-flex items-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-xl bg-[#176b45] shadow-lg shadow-emerald-900/30 transition duration-300 group-hover:rotate-6">
                <Sprout size={27} strokeWidth={2.2} />
              </div>

              <div>
                <h2 className="font-serif text-3xl font-semibold tracking-tight">
                  Survive<span className="text-[#24945f]">.</span>
                </h2>
                <p className="mt-1 text-[9px] font-extrabold tracking-[2px] text-[#b2c9b8]">
                  TOGETHER WE CARE
                </p>
              </div>
            </Link>

            <p className="mt-7 max-w-md text-sm leading-8 text-white/60">
              Together, we can create a stronger and more caring community.
              Discover meaningful events, connect with passionate people, and
              make a positive difference in the world.
            </p>

            {/* Social Links */}
            <div className="mt-8">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-white/40">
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
                    className="flex size-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/70 transition-all duration-300 hover:-translate-y-1 hover:border-[#24945f] hover:bg-[#176b45] hover:text-white hover:shadow-lg hover:shadow-emerald-900/30"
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
                    className="group inline-flex items-center gap-2 text-sm text-white/60 transition hover:translate-x-1 hover:text-[#55c58b]"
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
                    className="group inline-flex items-center gap-2 text-sm text-white/60 transition hover:translate-x-1 hover:text-[#55c58b]"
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
        <div className="mb-12 flex flex-col gap-6 rounded-2xl border border-[#24945f]/20 bg-gradient-to-r from-[#176b45]/30 to-transparent p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
          <div>
            <h3 className="text-xl font-bold">
              Together, we can make a difference.
            </h3>

            <p className="mt-2 text-sm text-white/55">
              Be part of a community that cares and takes action.
            </p>
          </div>

          <Link
            href="/upcoming-events"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#176b45] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#24945f] hover:shadow-lg hover:shadow-emerald-900/30"
          >
            Explore Events
            <ArrowUpRight size={17} />
          </Link>
        </div>

        {/* Contact */}
        <div className="flex flex-col gap-4 border-t border-white/10 py-7 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <a
            href="mailto:hello@survive.org"
            className="flex items-center gap-2 transition hover:text-[#55c58b]"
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
