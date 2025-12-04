"use client"

import { useEffect, useState } from "react"
import { format } from "date-fns"
import { CalendarIcon, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import Link from "next/link"
import Image from "next/image"

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Rooms", href: "/rooms" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
]

export default function FramedHeroSection() {
  const [checkInDate, setCheckInDate] = useState<Date | undefined>()
  const [checkOutDate, setCheckOutDate] = useState<Date | undefined>()
  const [guestCount, setGuestCount] = useState("2 Guests")
  const [roomCategory, setRoomCategory] = useState("Suite")
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [showBookingPanel, setShowBookingPanel] = useState(false)

  const heroImages = [
    "/images/hero-2.jpg",
    "/images/hero-3.jpg",
    "/images/hero-4.jpg",
    "/images/hero-6.jpg",
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroIndex((prev) => (prev + 1) % heroImages.length)
    }, 7000)

    return () => clearInterval(interval)
  }, [heroImages.length])

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen || showBookingPanel ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [mobileMenuOpen, showBookingPanel])

  const formatDisplayDate = (date?: Date) => (date ? format(date, "MMM dd, yyyy") : "Select date")

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#0a1725] text-white">
      <div className="absolute inset-0">
        {heroImages.map((image, index) => (
          <div
            key={image}
            className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${
              index === currentHeroIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={image}
              alt="Nhyiraba Hotel luxury backdrop"
              fill
              priority={index === currentHeroIndex}
              className="object-cover"
            />
          </div>
        ))}
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-[#031225]/85 via-[#0d1f32]/70 to-[#0a1725]/92" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#031225]/60 via-transparent to-[#041020]/70" />

      <div className="relative z-10 flex min-h-screen flex-col">
        <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 pt-8 md:px-10 lg:pt-10">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative h-12 w-12 overflow-hidden rounded-xl border border-white/30 bg-white/10 backdrop-blur">
              <Image src="/images/logo.jpg" alt="Nhyiraba Hotel" fill className="object-cover" priority />
            </div>
            <div className="flex flex-col">
              <span className="text-xs uppercase tracking-[0.4em] text-sky-200">Luxury stays</span>
              <span className="text-lg font-semibold tracking-widest">Nhyiraba Hotel</span>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-medium uppercase tracking-[0.2em] text-sky-100/80 lg:flex">
            {navigationLinks.map((link) => (
              <Link key={link.label} href={link.href} className="transition-colors hover:text-white">
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 p-2 text-white transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </header>

        {mobileMenuOpen && (
          <div className="mx-auto mt-6 w-full max-w-7xl px-6 md:px-10">
            <div className="rounded-2xl border border-white/20 bg-white/10 p-6 text-center text-sm font-medium uppercase tracking-[0.3em] text-white shadow-[0_25px_65px_rgba(5,16,32,0.55)] backdrop-blur-xl">
              <div className="flex flex-col gap-4">
                {navigationLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="transition-colors hover:text-sky-200"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/booking"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-full border border-white/30 bg-white/90 px-6 py-3 text-xs font-semibold tracking-[0.35em] text-[#0a1725] shadow-lg transition hover:bg-white"
                >
                  Book Now
                </Link>
              </div>
            </div>
          </div>
        )}

        <div className="relative mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-6 pb-44 pt-12 text-center md:px-10">
          <div className="space-y-8">
            <h1 className="font-playfair text-[clamp(2.8rem,5vw,5rem)] leading-tight text-white">
              Experience a serene stay at Nhyiraba Hotel.
            </h1>

            <p className="text-base leading-relaxed text-sky-100/80 md:text-lg italic">
              Your Comfort Is Our Priority
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <Link href="/rooms">
                <Button className="rounded-full border border-white/20 bg-white px-8 py-5 text-sm font-semibold uppercase tracking-[0.35em] text-[#0a1725] shadow-lg shadow-black/10 transition hover:shadow-xl">
                  Explore Suites
                </Button>
              </Link>
              <Link href="#experience">
                <Button variant="ghost" className="rounded-full border border-white/30 bg-transparent px-8 py-5 text-sm font-semibold uppercase tracking-[0.35em] text-white transition hover:bg-white/10">
                  View Experiences
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Floating Booking Button - Mobile Only */}
        <button
          onClick={() => setShowBookingPanel(true)}
          className="md:hidden pointer-events-auto fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-luxury-accent shadow-2xl transition-transform hover:scale-110 active:scale-95"
          aria-label="Check availability"
        >
          <CalendarIcon className="h-6 w-6 text-white" />
        </button>

        {/* Booking Panel - Desktop Fixed Position */}
        <div className="pointer-events-none absolute inset-x-0 bottom-4 px-6 pb-2 md:px-10 md:pb-0 hidden md:block">
          <div className="pointer-events-auto mx-auto w-full max-w-6xl rounded-2xl border border-white/15 bg-white/12 p-6 shadow-[0_35px_80px_rgba(5,16,32,0.45)] backdrop-blur-xl md:p-7">
            <div className="grid w-full gap-4 items-end sm:grid-cols-2 lg:grid-cols-[repeat(4,minmax(0,1fr))_auto]">
              <div className="flex flex-col gap-2 text-left text-[11px] font-semibold uppercase tracking-[0.32em] text-sky-100/80">
                <span>Check-in</span>
                <Popover>
                  <PopoverTrigger asChild>
                    <button className="flex h-12 w-full items-center justify-between gap-3 rounded-xl border border-white/30 bg-white/10 px-4 text-left text-sm text-white shadow-[0_12px_30px_rgba(2,12,24,0.35)] backdrop-blur-2xl transition hover:border-white/60 focus:outline-none focus-visible:border-white focus-visible:ring-2 focus-visible:ring-white/40">
                      <span className="flex items-center gap-3 text-sky-50">
                        <CalendarIcon className="h-4 w-4" />
                        {formatDisplayDate(checkInDate)}
                      </span>
                    </button>
                  </PopoverTrigger>
                  <PopoverContent align="start" side="top" sideOffset={0} collisionPadding={4} className="w-auto rounded-2xl border border-white/15 bg-white/10 p-4 text-white shadow-[0_30px_80px_rgba(5,16,32,0.55)] backdrop-blur-2xl ring-1 ring-white/20">
                    <Calendar
                      mode="single"
                      selected={checkInDate}
                      onSelect={setCheckInDate}
                      initialFocus
                      className="rounded-xl bg-white/10 p-3 text-white"
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <div className="flex flex-col gap-2 text-left text-[11px] font-semibold uppercase tracking-[0.32em] text-sky-100/80">
                <span>Check-out</span>
                <Popover>
                  <PopoverTrigger asChild>
                    <button className="flex h-12 w-full items-center justify-between gap-3 rounded-xl border border-white/30 bg-white/10 px-4 text-left text-sm text-white shadow-[0_12px_30px_rgba(2,12,24,0.35)] backdrop-blur-2xl transition hover:border-white/60 focus:outline-none focus-visible:border-white focus-visible:ring-2 focus-visible:ring-white/40">
                      <span className="flex items-center gap-3 text-sky-50">
                        <CalendarIcon className="h-4 w-4" />
                        {formatDisplayDate(checkOutDate)}
                      </span>
                    </button>
                  </PopoverTrigger>
                  <PopoverContent align="start" side="top" sideOffset={0} collisionPadding={4} className="w-auto rounded-2xl border border-white/15 bg-white/10 p-4 text-white shadow-[0_30px_80px_rgba(5,16,32,0.55)] backdrop-blur-2xl ring-1 ring-white/20">
                    <Calendar
                      mode="single"
                      selected={checkOutDate}
                      onSelect={setCheckOutDate}
                      initialFocus
                      className="rounded-xl bg-white/10 p-3 text-white"
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <div className="flex flex-col gap-2 text-left text-[11px] font-semibold uppercase tracking-[0.32em] text-sky-100/80">
                <span>Guests</span>
                <Select value={guestCount} onValueChange={setGuestCount}>
                  <SelectTrigger className="h-12 w-full rounded-xl border border-white/30 bg-white/10 px-4 text-sm text-white shadow-[0_12px_30px_rgba(2,12,24,0.35)] backdrop-blur-2xl transition hover:border-white/60 focus:outline-none focus:ring-2 focus:ring-white/40">
                    <SelectValue placeholder="Select guests" />
                  </SelectTrigger>
                  <SelectContent align="start" side="top" sideOffset={0} collisionPadding={4} className="rounded-2xl border border-white/15 bg-white/15 backdrop-blur-2xl text-white shadow-[0_30px_80px_rgba(5,16,32,0.55)] ring-1 ring-white/20">
                    {[
                      "1 Guest",
                      "2 Guests",
                      "3 Guests",
                      "4 Guests",
                      "5+ Guests",
                    ].map((option) => (
                      <SelectItem
                        key={option}
                        value={option}
                        className="text-white/90 data-[state=checked]:bg-white/20 data-[state=checked]:text-white focus:bg-white/20 focus:text-white"
                      >
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2 text-left text-[11px] font-semibold uppercase tracking-[0.32em] text-sky-100/80">
                <span>Room style</span>
                <Select value={roomCategory} onValueChange={setRoomCategory}>
                  <SelectTrigger className="h-12 w-full rounded-xl border border-white/30 bg-white/10 px-4 text-sm text-white shadow-[0_12px_30px_rgba(2,12,24,0.35)] backdrop-blur-2xl transition hover:border-white/60 focus:outline-none focus:ring-2 focus:ring-white/40">
                    <SelectValue placeholder="Select room" />
                  </SelectTrigger>
                  <SelectContent align="start" side="top" sideOffset={0} collisionPadding={4} className="rounded-2xl border border-white/15 bg-white/15 backdrop-blur-2xl text-white shadow-[0_30px_80px_rgba(5,16,32,0.55)] ring-1 ring-white/20">
                    {["Suite", "Deluxe", "Executive", "Standard", "Family", "Business"].map((type) => (
                      <SelectItem
                        key={type}
                        value={type}
                        className="text-white/90 data-[state=checked]:bg-white/20 data-[state=checked]:text-white focus:bg-white/20 focus:text-white"
                      >
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex justify-center lg:justify-end lg:pl-2">
                <Button className="h-12 w-full rounded-full border border-white/20 bg-white/95 px-6 text-sm font-semibold uppercase tracking-[0.16em] text-[#0a1725] shadow-lg shadow-black/20 transition hover:bg-white lg:w-auto">
                  Check availability
                </Button>
              </div>
            </div>
          </div>
        </div>

        <footer className="mx-auto w-full max-w-7xl px-6 pb-12 md:px-10">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </footer>
      </div>

      {/* Mobile Booking Panel Overlay */}
      {showBookingPanel && (
        <div className="md:hidden fixed inset-0 z-[100] flex items-end justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-h-[85vh] overflow-y-auto rounded-t-3xl border-t border-white/20 bg-[#0a1725] p-6 shadow-2xl animate-in slide-in-from-bottom duration-300">
            {/* Close Button */}
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-lg font-semibold uppercase tracking-[0.2em] text-white">Check Availability</h3>
              <button
                onClick={() => setShowBookingPanel(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Booking Form */}
            <div className="space-y-4">
              <div className="flex flex-col gap-2 text-left text-[11px] font-semibold uppercase tracking-[0.32em] text-sky-100/80">
                <span>Check-in</span>
                <Popover>
                  <PopoverTrigger asChild>
                    <button className="flex h-12 w-full items-center justify-between gap-3 rounded-xl border border-white/30 bg-white/10 px-4 text-left text-sm text-white shadow-[0_12px_30px_rgba(2,12,24,0.35)] backdrop-blur-2xl transition hover:border-white/60 focus:outline-none focus-visible:border-white focus-visible:ring-2 focus-visible:ring-white/40">
                      <span className="flex items-center gap-3 text-sky-50">
                        <CalendarIcon className="h-4 w-4" />
                        {formatDisplayDate(checkInDate)}
                      </span>
                    </button>
                  </PopoverTrigger>
                  <PopoverContent align="center" side="top" className="w-auto rounded-2xl border border-white/15 bg-white/10 p-4 text-white shadow-[0_30px_80px_rgba(5,16,32,0.55)] backdrop-blur-2xl ring-1 ring-white/20">
                    <Calendar
                      mode="single"
                      selected={checkInDate}
                      onSelect={setCheckInDate}
                      initialFocus
                      className="rounded-xl bg-white/10 p-3 text-white"
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="flex flex-col gap-2 text-left text-[11px] font-semibold uppercase tracking-[0.32em] text-sky-100/80">
                <span>Check-out</span>
                <Popover>
                  <PopoverTrigger asChild>
                    <button className="flex h-12 w-full items-center justify-between gap-3 rounded-xl border border-white/30 bg-white/10 px-4 text-left text-sm text-white shadow-[0_12px_30px_rgba(2,12,24,0.35)] backdrop-blur-2xl transition hover:border-white/60 focus:outline-none focus-visible:border-white focus-visible:ring-2 focus-visible:ring-white/40">
                      <span className="flex items-center gap-3 text-sky-50">
                        <CalendarIcon className="h-4 w-4" />
                        {formatDisplayDate(checkOutDate)}
                      </span>
                    </button>
                  </PopoverTrigger>
                  <PopoverContent align="center" side="top" className="w-auto rounded-2xl border border-white/15 bg-white/10 p-4 text-white shadow-[0_30px_80px_rgba(5,16,32,0.55)] backdrop-blur-2xl ring-1 ring-white/20">
                    <Calendar
                      mode="single"
                      selected={checkOutDate}
                      onSelect={setCheckOutDate}
                      initialFocus
                      className="rounded-xl bg-white/10 p-3 text-white"
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="flex flex-col gap-2 text-left text-[11px] font-semibold uppercase tracking-[0.32em] text-sky-100/80">
                <span>Guests</span>
                <Select value={guestCount} onValueChange={setGuestCount}>
                  <SelectTrigger className="h-12 w-full rounded-xl border border-white/30 bg-white/10 px-4 text-sm text-white shadow-[0_12px_30px_rgba(2,12,24,0.35)] backdrop-blur-2xl transition hover:border-white/60 focus:outline-none focus:ring-2 focus:ring-white/40">
                    <SelectValue placeholder="Select guests" />
                  </SelectTrigger>
                  <SelectContent className="rounded-2xl border border-white/15 bg-white/15 backdrop-blur-2xl text-white shadow-[0_30px_80px_rgba(5,16,32,0.55)] ring-1 ring-white/20">
                    {[
                      "1 Guest",
                      "2 Guests",
                      "3 Guests",
                      "4 Guests",
                      "5+ Guests",
                    ].map((option) => (
                      <SelectItem
                        key={option}
                        value={option}
                        className="text-white/90 data-[state=checked]:bg-white/20 data-[state=checked]:text-white focus:bg-white/20 focus:text-white"
                      >
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col gap-2 text-left text-[11px] font-semibold uppercase tracking-[0.32em] text-sky-100/80">
                <span>Room style</span>
                <Select value={roomCategory} onValueChange={setRoomCategory}>
                  <SelectTrigger className="h-12 w-full rounded-xl border border-white/30 bg-white/10 px-4 text-sm text-white shadow-[0_12px_30px_rgba(2,12,24,0.35)] backdrop-blur-2xl transition hover:border-white/60 focus:outline-none focus:ring-2 focus:ring-white/40">
                    <SelectValue placeholder="Select room" />
                  </SelectTrigger>
                  <SelectContent className="rounded-2xl border border-white/15 bg-white/15 backdrop-blur-2xl text-white shadow-[0_30px_80px_rgba(5,16,32,0.55)] ring-1 ring-white/20">
                    {["Suite", "Deluxe", "Executive", "Standard", "Family", "Business"].map((type) => (
                      <SelectItem
                        key={type}
                        value={type}
                        className="text-white/90 data-[state=checked]:bg-white/20 data-[state=checked]:text-white focus:bg-white/20 focus:text-white"
                      >
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button className="h-12 w-full rounded-full border border-white/20 bg-white/95 px-6 text-sm font-semibold uppercase tracking-[0.16em] text-[#0a1725] shadow-lg shadow-black/20 transition hover:bg-white">
                Check availability
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
