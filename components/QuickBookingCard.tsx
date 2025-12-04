"use client"

import { Calendar, Users, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function QuickBookingCard() {
  return (
    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 w-full max-w-[90%] lg:max-w-fit animate-slide-up">
      <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl p-6 md:p-8">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-end gap-4 lg:gap-6">
          {/* Check-in */}
          <div className="flex flex-col gap-2 min-w-[180px]">
            <label className="flex items-center gap-2 text-luxury-primary text-sm font-semibold font-montserrat">
              <Calendar className="h-4 w-4 text-luxury-accent" />
              Check-in
            </label>
            <input
              type="date"
              className="px-4 py-3 border-2 border-gray-200 rounded-xl text-base font-openSans focus:border-luxury-accent focus:outline-none transition-colors"
              aria-label="Check-in date"
            />
          </div>

          {/* Check-out */}
          <div className="flex flex-col gap-2 min-w-[180px]">
            <label className="flex items-center gap-2 text-luxury-primary text-sm font-semibold font-montserrat">
              <Calendar className="h-4 w-4 text-luxury-accent" />
              Check-out
            </label>
            <input
              type="date"
              className="px-4 py-3 border-2 border-gray-200 rounded-xl text-base font-openSans focus:border-luxury-accent focus:outline-none transition-colors"
              aria-label="Check-out date"
            />
          </div>

          {/* Guests */}
          <div className="flex flex-col gap-2 min-w-[180px]">
            <label className="flex items-center gap-2 text-luxury-primary text-sm font-semibold font-montserrat">
              <Users className="h-4 w-4 text-luxury-accent" />
              Guests
            </label>
            <select
              className="px-4 py-3 border-2 border-gray-200 rounded-xl text-base font-openSans focus:border-luxury-accent focus:outline-none transition-colors appearance-none bg-white cursor-pointer"
              aria-label="Number of guests"
            >
              <option>1 Guest</option>
              <option>2 Guests</option>
              <option>3 Guests</option>
              <option>4+ Guests</option>
            </select>
          </div>

          {/* Search Button */}
          <Link href="/booking">
            <Button
              className="bg-luxury-accent hover:bg-luxury-accent-hover text-white px-8 py-3 rounded-xl text-base font-semibold font-montserrat transition-all hover:scale-105 h-[50px] flex items-center gap-2 shadow-lg"
              aria-label="Search available rooms"
            >
              <Search className="h-5 w-5" />
              Check Availability
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
