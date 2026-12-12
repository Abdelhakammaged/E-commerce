"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

// Only items with a real route are links; the rest stay plain text
// until those pages exist.
type FooterItem = { label: string; href?: string };

const COLUMNS: { heading: string; items: FooterItem[] }[] = [
  {
    heading: "Categories",
    items: [
      { label: "Laptops & Computers" },
      { label: "Cameras & Photography" },
      { label: "Smart Phones & Tablets" },
      { label: "Video Games & Consoles" },
      { label: "Waterproof Headphones" },
    ],
  },
  {
    heading: "Customer Care",
    items: [
      { label: "My Account", href: "/login" },
      { label: "Discount" },
      { label: "Returns" },
      { label: "Orders History" },
      { label: "Order Tracking" },
    ],
  },
  {
    heading: "Pages",
    items: [
      { label: "Blog" },
      { label: "Browse the Shop", href: "/products" },
      { label: "Category" },
      { label: "Pre-Built Pages" },
      { label: "Visual Composer Elements" },
      { label: "WooCommerce Pages" },
    ],
  },
];

function SocialIcons() {
  const circle =
    "flex h-[19px] w-[19px] items-center justify-center rounded-full bg-[#151875] text-white";
  return (
    <div className="flex items-center gap-2.5" aria-hidden>
      <span className={circle}>
        <svg viewBox="0 0 24 24" className="h-3 w-3" fill="currentColor">
          <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5V11H8.5v3H11v7h2.5Z" />
        </svg>
      </span>
      <span className={circle}>
        <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
          <circle cx="12" cy="12" r="3.8" />
          <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
        </svg>
      </span>
      <span className={circle}>
        <svg viewBox="0 0 24 24" className="h-3 w-3" fill="currentColor">
          <path d="M21 6.2c-.7.3-1.4.5-2.1.6.8-.5 1.3-1.2 1.6-2-.7.4-1.5.7-2.3.9A3.6 3.6 0 0 0 12 8.6 10.2 10.2 0 0 1 4.6 5a3.6 3.6 0 0 0 1.1 4.8c-.6 0-1.2-.2-1.7-.5v.1c0 1.7 1.2 3.2 2.9 3.5-.5.2-1.1.2-1.6.1.5 1.4 1.8 2.4 3.3 2.4A7.2 7.2 0 0 1 3 17.1a10.2 10.2 0 0 0 5.5 1.6c6.6 0 10.2-5.5 10.2-10.2v-.5c.7-.5 1.3-1.1 1.8-1.8h.5Z" />
        </svg>
      </span>
    </div>
  );
}

export default function Footer() {
  const [note, setNote] = useState<string | null>(null);

  // There is no newsletter endpoint yet, so say so instead of faking success.
  function onNewsletter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNote("Newsletter signup is not available yet.");
  }

  return (
    <footer className="w-full">
      <div className="bg-[#EEEFFB]">
        <div className="mx-auto grid w-full max-w-[1300px] gap-12 px-4 py-14 sm:grid-cols-2 lg:grid-cols-[422px_1fr_1fr_1fr] lg:gap-8 lg:pb-[100px] lg:pt-[94px]">
          <div>
            <Link href="/" className="font-sans text-[38px] font-bold leading-none text-black">
              Hekto
            </Link>
            <form
              onSubmit={onNewsletter}
              className="mt-8 flex h-[44px] w-full max-w-[377px] items-center rounded-[3px] bg-white p-[3px]"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="Enter Email Address"
                className="min-w-0 flex-1 bg-transparent px-4 font-body text-[16px] text-[#151875] outline-none placeholder:text-[#8A8FB9]"
              />
              <button
                type="submit"
                className="h-full shrink-0 rounded-[3px] bg-[#FB2E86] px-6 font-body text-[16px] text-white transition-colors hover:bg-[#e02172] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7E33E0] sm:px-9"
              >
                Sign Up
              </button>
            </form>
            {note ? (
              <p className="mt-2 font-body text-sm text-[#8A8FB9]" role="status">
                {note}
              </p>
            ) : null}
            <p className="mt-8 font-body text-[16px] text-[#8A8FB9]">Contact Info</p>
            <p className="mt-2 font-body text-[16px] text-[#8A8FB9]">
              17 Princess Road, London, Greater London NW1 8JR, UK
            </p>
          </div>

          {COLUMNS.map((column) => (
            <div key={column.heading}>
              <h2 className="font-sans text-[22px] font-semibold text-black">
                {column.heading}
              </h2>
              <ul className="mt-10 flex flex-col gap-[21px] font-body text-[16px] text-[#8A8FB9]">
                {column.items.map((item) => (
                  <li key={item.label}>
                    {item.href ? (
                      <Link href={item.href} className="hover:text-[#FB2E86]">
                        {item.label}
                      </Link>
                    ) : (
                      item.label
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#E7E4F8]">
        <div className="mx-auto flex min-h-[53px] w-full max-w-[1170px] flex-wrap items-center justify-between gap-3 px-4 py-3">
          <p className="font-body text-[16px] font-semibold text-[#9DA0AE]">
            ©Webecy - All Rights Reserved
          </p>
          <SocialIcons />
        </div>
      </div>
    </footer>
  );
}
