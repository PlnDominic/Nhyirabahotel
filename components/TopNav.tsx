"use client"

import { useEffect, useState, type ReactNode } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

type NavKey = "rooms" | "about" | "contact"

interface TopNavProps {
  active?: NavKey
  desktopExtra?: ReactNode
  mobileExtra?: ReactNode
}

const navLinks: { label: string; href: string; key: NavKey }[] = [
  { label: "Rooms", href: "/rooms", key: "rooms" },
  { label: "About", href: "/about", key: "about" },
  { label: "Contact", href: "/contact", key: "contact" },
]

export function TopNav({ active, desktopExtra, mobileExtra }: TopNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false)
      }
    }

    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden"
      document.addEventListener("keydown", handleKeyDown)
    } else {
      document.body.style.overflow = ""
      document.removeEventListener("keydown", handleKeyDown)
    }

    return () => {
      document.body.style.overflow = ""
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [mobileMenuOpen])

  const closeMenu = () => setMobileMenuOpen(false)

  return (
    <div className="relative">
      <div className="mx-auto flex h-20 w-full max-w-[1600px] items-center justify-between px-5 md:px-10 lg:px-20">
        <Link href="/" className="flex items-center gap-3">
        <div className="relative h-10 w-10 flex-shrink-0">
          <Image src="/images/logo.jpg" alt="Nhyiraba Hotel" fill className="object-contain" />
        </div>
        <span className="text-xl font-semibold tracking-wider text-luxury-primary">
          NHYIRABA HOTEL
        </span>
      </Link>

        <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <Link
            key={link.key}
            href={link.href}
            className={`text-sm font-medium transition-colors hover:text-luxury-accent ${
              active === link.key ? "text-luxury-accent" : "text-luxury-primary"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </div>

        <div className="hidden md:flex items-center gap-3">
        {desktopExtra}
        <Link href="/booking">
          <Button className="bg-luxury-accent hover:bg-luxury-accent-hover text-white px-6 py-3 rounded shadow-lg">
            Book Now
          </Button>
        </Link>
      </div>

        <button
        type="button"
        className="inline-flex items-center justify-center rounded-full border border-luxury-primary/20 bg-white/20 p-2 text-luxury-primary transition hover:bg-luxury-primary/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-luxury-accent md:hidden"
        aria-label="Toggle navigation menu"
        aria-expanded={mobileMenuOpen}
        onClick={() => setMobileMenuOpen((prev) => !prev)}
      >
        {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>
      </div>

      {mobileMenuOpen && (
        <div className="absolute left-0 top-20 z-50 w-full bg-white/95 px-5 py-6 shadow-2xl backdrop-blur md:hidden">
          <div className="mx-auto flex w-full max-w-md flex-col gap-4 text-center">
            {navLinks.map((link) => (
              <Link
                key={link.key}
                href={link.href}
                className={`text-sm font-semibold uppercase tracking-[0.3em] transition-colors ${
                  active === link.key ? "text-luxury-accent" : "text-luxury-primary"
                }`}
                onClick={closeMenu}
              >
                {link.label}
              </Link>
            ))}
            {mobileExtra}
            <Link href="/booking" onClick={closeMenu} className="w-full">
              <Button className="w-full bg-luxury-accent hover:bg-luxury-accent-hover text-white">
                Book Now
              </Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
