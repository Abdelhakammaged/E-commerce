"use client";

import { FormEvent, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { NAV_LINKS } from "@/config/navigation";
import { useCart } from "@/components/cart/cart-provider";
import { getAccessToken, getRefreshToken } from "@/lib/cookies";
import { logout } from "@/services/auth";

// Tokens live in cookies, which the server render cannot see here. Reading
// them this way keeps the first client render matching the server, then
// swaps Login for Logout once hydrated.
const subscribeToNothing = () => () => {};
const hasToken = () => Boolean(getAccessToken() || getRefreshToken());
const hasNoTokenOnServer = () => false;

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
      <rect
        x="3"
        y="5"
        width="18"
        height="14"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
      <path
        d="M7 3h3l1.5 4-2 1.5a12 12 0 0 0 6 6L17 13l4 1.5V18a2 2 0 0 1-2 2A16 16 0 0 1 4 7a2 2 0 0 1 3-2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
      <circle cx="12" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M5 19c1.4-3 4-4.5 7-4.5S17.6 16 19 19"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
      <path
        d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
      <path
        d="M4 5h2l1.2 9.2a2 2 0 0 0 2 1.8h7.6a2 2 0 0 0 2-1.6L20 8H7"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="20" r="1.3" fill="currentColor" />
      <circle cx="17" cy="20" r="1.3" fill="currentColor" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="2" />
      <path
        d="M16 16l5 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-3 w-3" fill="none" aria-hidden>
      <path
        d="M5 7.5 10 12.5 15 7.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname() ?? "";
  const router = useRouter();
  const { itemCount } = useCart();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);
  // Bumped after logout so the cookie is read again even if the route
  // does not change.
  const [, setAuthVersion] = useState(0);
  const loggedIn = useSyncExternalStore(
    subscribeToNothing,
    hasToken,
    hasNoTokenOnServer,
  );

  function isActive(href: string, label: string) {
    if (label === "Home") return pathname === "/";
    if (label === "Products") {
      return pathname.startsWith("/products");
    }
    return false;
  }

  async function onLogout() {
    setLoggingOut(true);
    await logout();
    setAuthVersion((version) => version + 1);
    setLoggingOut(false);
    router.push("/login");
    router.refresh();
  }

  function onSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = query.trim();
    router.push(
      value ? `/products?search=${encodeURIComponent(value)}` : "/products",
    );
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 font-sans">
      <div className="bg-[#7E33E0] text-[13px] text-white">
        <div className="mx-auto flex max-w-[1170px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-2.5">
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="mailto:mhhasanul@gmail.com"
              className="inline-flex items-center gap-2 hover:text-pink-100"
            >
              <MailIcon />
              mhhasanul@gmail.com
            </a>
            <a
              href="tel:+1234567890"
              className="inline-flex items-center gap-2 hover:text-pink-100"
            >
              <PhoneIcon />
              (12345)67890
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <button type="button" className="inline-flex items-center gap-1">
              English
              <ChevronIcon />
            </button>
            <button type="button" className="inline-flex items-center gap-1">
              USD
              <ChevronIcon />
            </button>
            {loggedIn ? (
              <button
                type="button"
                onClick={onLogout}
                disabled={loggingOut}
                className="inline-flex items-center gap-1.5 disabled:opacity-60"
              >
                {loggingOut ? "Logging out…" : "Logout"}
                <UserIcon />
              </button>
            ) : (
              <Link href="/login" className="inline-flex items-center gap-1.5">
                Login
                <UserIcon />
              </Link>
            )}
            <Link href="/products" className="inline-flex items-center gap-1.5">
              Wishlist
              <HeartIcon />
            </Link>
            <Link
              href="/cart"
              className="relative inline-flex items-center"
              aria-label="Cart"
            >
              <CartIcon />
              {itemCount > 0 ? (
                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#FB2E86] px-1 text-[10px] leading-none">
                  {itemCount}
                </span>
              ) : null}
            </Link>
          </div>
        </div>
      </div>

      <div className="border-b border-[#F0F0F0] bg-white">
        <div className="mx-auto flex max-w-[1170px] items-center gap-6 px-4 py-4 lg:gap-10">
          <Link
            href="/"
            className="shrink-0 text-[34px] font-bold leading-none text-[#0D0E43]"
          >
            Hekto
          </Link>

          <nav
            className="hidden flex-1 items-center gap-7 text-[16px] lg:flex"
            aria-label="Main"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href, link.label);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`inline-flex items-center gap-1 transition-colors ${
                    active
                      ? "text-[#FB2E86]"
                      : "text-[#0D0E43] hover:text-[#FB2E86]"
                  }`}
                >
                  {link.label}
                  {link.label === "Home" ? <ChevronIcon /> : null}
                </Link>
              );
            })}
          </nav>

          <form
            onSubmit={onSearch}
            className="ml-auto hidden h-10 w-[270px] items-stretch overflow-hidden border border-[#E7E6EF] sm:flex"
          >
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="min-w-0 flex-1 px-3 text-sm text-[#0D0E43] outline-none"
              aria-label="Search products"
            />
            <button
              type="submit"
              className="flex w-12 items-center justify-center bg-[#FB2E86] text-white"
              aria-label="Search"
            >
              <SearchIcon />
            </button>
          </form>

          <button
            type="button"
            className="ml-auto rounded border border-[#E7E6EF] px-3 py-1.5 text-sm text-[#0D0E43] lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            Menu
          </button>
        </div>

        {open ? (
          <div
            id="mobile-nav"
            className="space-y-3 border-t border-[#F0F0F0] px-4 py-4 lg:hidden"
          >
            <nav className="flex flex-col gap-2" aria-label="Mobile">
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href, link.label);
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`py-1 ${active ? "text-[#FB2E86]" : "text-[#0D0E43]"}`}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
            <form
              onSubmit={onSearch}
              className="flex h-10 overflow-hidden border border-[#E7E6EF] sm:hidden"
            >
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="min-w-0 flex-1 px-3 text-sm outline-none"
                aria-label="Search products"
              />
              <button
                type="submit"
                className="flex w-12 items-center justify-center bg-[#FB2E86] text-white"
                aria-label="Search"
              >
                <SearchIcon />
              </button>
            </form>
          </div>
        ) : null}
      </div>
    </header>
  );
}
