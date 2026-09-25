"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-gray-200 bg-white shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="text-xl font-bold tracking-tight text-gray-900"
        >
          ARK
          <span className="bg-gradient-to-r from-emerald-500 to-sky-400 bg-clip-text text-transparent">
            NOVA
          </span>
        </Link>

        {/* Navigation */}
        <div className="hidden h-full items-center gap-8 md:flex">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative flex h-full items-center text-sm font-medium transition-colors duration-300 ${
                  isActive
                    ? "text-emerald-500"
                    : "text-gray-500 hover:text-emerald-500"
                }`}
              >
                <span>{item.label}</span>

                {/* Active / Hover Indicator */}
                <span
                  className={`absolute bottom-[18px] left-0 h-[2px] rounded-full bg-emerald-500 transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}