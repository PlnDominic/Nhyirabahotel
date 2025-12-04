"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Star,
  Users,
  Bed,
  Maximize,
  Wifi,
  Car,
  Coffee,
  Utensils,
  Phone,
  Mail,
  ArrowLeft,
  Heart,
  Share2,
  CheckCircle,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import React from "react"
import { useParams } from "next/navigation"
import { TopNav } from "@/components/TopNav"

export default function RoomDetailsPage() {
  const params = useParams();
  const id = params?.id as string;
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [guests, setGuests] = useState("2")
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [showMobileBooking, setShowMobileBooking] = useState(false)

  // Mock room data - in real app, fetch based on id
  const parsedId = Number.parseInt(id ?? "0", 10) || 0

  const roomsData = {
    "4": {
      id: 4,
      name: "Family Terrace Room",
      type: "family",
      price: 250,
      originalPrice: 300,
      rating: 4.7,
      reviews: 156,
      capacity: 2,
      bedType: "Queen Bed",
      size: "40 sqm",
      description:
        "Designed for relaxed family stays, the Family Terrace Room offers generous space, a serene private terrace, and thoughtful comforts that make every stay feel effortless.",
      images: [
        "/images/250a.jpg",
        "/images/250b.jpg",
        "/images/250c.jpg",
        "/images/250c.jpg",
        "/images/250-wash.jpg",
      ],
      amenities: [
        { icon: Wifi, name: "Free WiFi", description: "High-speed internet for all devices" },
        { icon: Bed, name: "Queen Bed", description: "Plush bedding with premium linens" },
        { icon: Coffee, name: "Mini Fridge", description: "Chilled refreshments at your convenience" },
        { icon: Utensils, name: "In-Room Dining", description: "Family-friendly dining available all day" },
      ],
      features: [
        "Family Friendly Layout",
        "Private Terrace Lounge",
        "Kids Welcome Amenities",
        "Spacious Living Area",
      ],
      policies: {
        checkIn: "3:00 PM",
        checkOut: "11:00 AM",
        cancellation: "Free cancellation up to 24 hours before check-in",
        pets: "Pets not allowed",
        smoking: "Non-smoking room",
      },
    },
    "5": {
      id: 5,
      name: "Presidential Suite",
      type: "suite",
      price: 1500,
      originalPrice: 1600,
      rating: 5.0,
      reviews: 23,
      capacity: 2,
      bedType: "King Bed",
      size: "85 sqm",
      description:
        "Indulge in the ultimate luxury experience with our Presidential Suite. Featuring panoramic views, a private terrace, and the finest amenities, this expansive suite offers unparalleled elegance and comfort for the most discerning guests.",
      images: [
        "/images/1500a.jpg",
        "/images/1500b.jpg",
        "/images/1500c.jpg",
        "/images/1500d.jpg",
        "/images/1500-wash.jpg",
      ],
      amenities: [
        { icon: Wifi, name: "Free WiFi", description: "Ultra-high-speed internet throughout the suite" },
        { icon: Bed, name: "King Bed", description: "Luxurious king-sized bed with premium Italian linens" },
        { icon: Coffee, name: "Private Bar", description: "Fully stocked private bar with premium selections" },
        { icon: Utensils, name: "Butler Service", description: "24/7 dedicated butler and concierge service" },
      ],
      features: [
        "Panoramic City Views",
        "Private Terrace",
        "Luxury Marble Bathroom",
        "Separate Living Area",
        "Premium Sound System",
        "Executive Work Space",
      ],
      policies: {
        checkIn: "2:00 PM",
        checkOut: "12:00 PM",
        cancellation: "Free cancellation up to 48 hours before check-in",
        pets: "Pets allowed with prior arrangement",
        smoking: "Non-smoking suite",
      },
    },
    "6": {
      id: 6,
      name: "Business Room",
      type: "business",
      price: 150,
      originalPrice: 180,
      rating: 4.5,
      reviews: 98,
      capacity: 2,
      bedType: "King Bed",
      size: "30 sqm",
      description:
        "Purpose-built for corporate travelers, the Business Room offers an ergonomic workspace, fast WiFi, and calming décor so you can stay productive and relaxed during your stay in Wassa Nkonya.",
      images: [
        "/images/150a.jpg",
        "/images/150b.jpg",
        "/images/150-wash.jpg",
      ],
      amenities: [
        { icon: Wifi, name: "Free WiFi", description: "Reliable high-speed internet for work and streaming" },
        { icon: Bed, name: "King Bed", description: "Signature bedding designed for deep, restorative sleep" },
        { icon: Coffee, name: "Work Desk", description: "Dedicated workspace with charging ports and task lighting" },
        { icon: Utensils, name: "Room Service", description: "24/7 light dining options ideal for late-night projects" },
      ],
      features: [
        "Ergonomic Work Area",
        "Express Laundry Service",
        "Soundproofed Walls for Calls",
        "Complimentary Breakfast Voucher",
      ],
      policies: {
        checkIn: "3:00 PM",
        checkOut: "11:00 AM",
        cancellation: "Free cancellation up to 24 hours before check-in",
        pets: "Pets not allowed",
        smoking: "Non-smoking room",
      },
    },
  } satisfies Record<string, {
    id: number
    name: string
    type: string
    price: number
    originalPrice: number
    rating: number
    reviews: number
    capacity: number
    bedType: string
    size: string
    description: string
    images: string[]
    amenities: { icon: typeof Wifi; name: string; description: string }[]
    features: string[]
    policies: { checkIn: string; checkOut: string; cancellation: string; pets: string; smoking: string }
  }>

  const defaultRoom = {
    id: parsedId,
    name: "Deluxe Rooms",
    type: "deluxe",
    price: 300,
    originalPrice: 340,
    rating: 4.8,
    reviews: 89,
    capacity: 2,
    bedType: "King Bed",
    size: "35 sqm",
    description:
      "Experience breathtaking views from this elegantly appointed deluxe room. Featuring a private balcony, premium amenities, and sophisticated décor, it offers the perfect blend of comfort and luxury.",
    images: [
      "/images/300a.jpg",
      "/images/300b.jpg",
      "/images/300c.jpg",
      "/images/300d.jpg",
      "/images/300e.jpg",
      "/images/300-wash.jpg",
    ],
    amenities: [
      { icon: Wifi, name: "Free WiFi", description: "High-speed internet access" },
      { icon: Coffee, name: "Mini Fridge", description: "Complimentary refreshments" },
      { icon: Utensils, name: "Room Service", description: "24/7 dining service" },
      { icon: Car, name: "Valet Parking", description: "Complimentary parking service" },
    ],
    features: [
      "Private Balcony",
      "King Size Bed",
      "Premium Linens",
      "Blackout Curtains",
      "Bathrobe & Slippers",
    ],
    policies: {
      checkIn: "3:00 PM",
      checkOut: "11:00 AM",
      cancellation: "Free cancellation up to 24 hours before check-in",
      pets: "Pets not allowed",
      smoking: "Non-smoking room",
    },
  }

  const room = roomsData[id] ?? defaultRoom

  const reviews = [
    {
      id: 1,
      name: "Sarah Johnson",
      rating: 5,
      date: "2024-01-15",
      comment:
        "Absolutely stunning room with incredible ocean views. The balcony was perfect for morning coffee. Staff was exceptional!",
    },
    {
      id: 2,
      name: "Michael Chen",
      rating: 4,
      date: "2024-01-10",
      comment:
        "Beautiful room and great amenities. The bed was very comfortable. Only minor issue was the WiFi speed could be better.",
    },
    {
      id: 3,
      name: "Emily Davis",
      rating: 5,
      date: "2024-01-05",
      comment:
        "Perfect for our anniversary! The room was spotless and the ocean view was breathtaking. Will definitely return.",
    },
  ]

  const BookingPanel = ({ className = "" }: { className?: string }) => (
    <Card className={`p-6 rounded-xl border border-gray-100 shadow-lg lg:sticky lg:top-4 ${className}`}>
      <div className="mb-6">
        <div className="flex items-baseline justify-between mb-2">
          <div>
            {room.originalPrice > room.price && (
              <span className="text-lg text-gray-500 line-through mr-2">₵{room.originalPrice}</span>
            )}
            <span className="text-3xl font-bold text-chocolate-800">₵{room.price}</span>
            <span className="text-gray-600">/night</span>
          </div>
          {room.originalPrice > room.price && (
            <Badge className="bg-red-500">Save ₵{room.originalPrice - room.price}</Badge>
          )}
        </div>
        <p className="text-sm text-gray-600">Taxes and fees included</p>
      </div>

      <div className="space-y-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Check-in Date</label>
          <input
            type="date"
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-chocolate-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Check-out Date</label>
          <input
            type="date"
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-chocolate-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Guests</label>
          <Select value={guests} onValueChange={setGuests}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1 Guest</SelectItem>
              <SelectItem value="2">2 Guests</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-3 mb-6">
        <Link href={`/booking?room=${room.id}`}>
          <Button className="w-full bg-chocolate-600 hover:bg-chocolate-700 text-white h-12">Book Now</Button>
        </Link>
        <Button variant="outline" className="w-full bg-transparent">
          Check Availability
        </Button>
      </div>

      <div className="text-center text-sm text-gray-600 mb-4">
        <p>Free cancellation up to 24 hours</p>
        <p>No booking fees</p>
      </div>

      <div className="border-t pt-4">
        <h4 className="font-medium mb-3">Need Help?</h4>
        <div className="space-y-2 text-sm">
          <div className="flex items-center">
            <Phone className="h-4 w-4 mr-2 text-chocolate-900" />
            <span>0598569016</span>
          </div>
          <div className="flex items-center">
            <Phone className="h-4 w-4 mr-2 text-chocolate-900" />
            <span>0500079786</span>
          </div>
          <div className="flex items-center">
            <Phone className="h-4 w-4 mr-2 text-chocolate-900" />
            <span>0500079785</span>
          </div>
          <div className="flex items-center">
            <Mail className="h-4 w-4 mr-2 text-chocolate-900" />
            <span>Nhyirabahotel@gmail.com</span>
          </div>
        </div>
      </div>
    </Card>
  )

  const desktopBackAction = (
    <Link href="/rooms">
      <Button variant="outline" size="sm" className="flex items-center gap-2">
        <ArrowLeft className="h-4 w-4" />
        Back to Rooms
      </Button>
    </Link>
  )

  const mobileBackAction = (
    <Link href="/rooms" className="w-full">
      <Button variant="outline" size="sm" className="w-full flex items-center justify-center gap-2">
        <ArrowLeft className="h-4 w-4" />
        Rooms
      </Button>
    </Link>
  )

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <TopNav active="rooms" desktopExtra={desktopBackAction} mobileExtra={mobileBackAction} />
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <div className="mb-8">
              <div className="relative h-96 rounded-lg overflow-hidden mb-4">
                <Image
                  src={room.images[currentImageIndex] || "/placeholder.svg"}
                  alt={room.name}
                  fill
                  className="object-cover"
                  {...((room.images[currentImageIndex]?.includes("bath-1.jpg") ||
                    room.images[currentImageIndex]?.includes("bath-2.jpg") ||
                    room.images[currentImageIndex]?.includes("wash"))
                    ? { unoptimized: true }
                    : {})}
                />
                <div className="absolute top-4 right-4 flex gap-2">
                  <Button size="sm" variant="secondary" className="bg-white/90 backdrop-blur-sm">
                    <Heart className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="secondary" className="bg-white/90 backdrop-blur-sm">
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {room.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`relative h-20 rounded-md overflow-hidden border-2 ${
                      currentImageIndex === index ? "border-chocolate-500" : "border-transparent"
                    }`}
                  >
                    <Image
                      src={image || "/placeholder.svg"}
                      alt={`${room.name} ${index + 1}`}
                      fill
                      className="object-cover"
                      {...((image.includes("bath-1.jpg") || image.includes("bath-2.jpg") || image.includes("wash"))
                        ? { unoptimized: true }
                        : {})}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Room Info */}
            <div className="mb-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{room.name}</h1>
                  <div className="flex items-center gap-4 text-gray-600">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 fill-amber-400 text-amber-400 mr-1" />
                      <span className="font-medium">{room.rating}</span>
                      <span className="ml-1">({room.reviews} reviews)</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      <span>Up to {room.capacity} guests</span>
                    </div>
                    <div className="flex items-center">
                      <Bed className="h-4 w-4 mr-1" />
                      <span>{room.bedType}</span>
                    </div>
                    <div className="flex items-center">
                      <Maximize className="h-4 w-4 mr-1" />
                      <span>{room.size}</span>
                    </div>
                  </div>
                </div>
                <Badge variant="secondary" className="capitalize">
                  {room.type}
                </Badge>
              </div>
              <p className="text-gray-700 leading-relaxed">{room.description}</p>
            </div>

            {/* Tabs */}
            <Tabs defaultValue="amenities" className="mb-8">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="amenities">Amenities</TabsTrigger>
                <TabsTrigger value="policies">Policies</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
              </TabsList>

              <TabsContent value="amenities" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold mb-4">Room Amenities</h3>
                    <div className="space-y-3">
                      {room.amenities.map((amenity) => (
                        <div key={amenity.name} className="flex items-start">
                          <amenity.icon className="h-5 w-5 text-chocolate-900 mt-0.5 mr-3" />
                          <div>
                            <p className="font-medium">{amenity.name}</p>
                            <p className="text-sm text-gray-600">{amenity.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-4">Room Features</h3>
                    <div className="grid grid-cols-2 gap-2">
                      {room.features.map((feature) => (
                        <div key={feature} className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="policies" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold mb-4">Check-in/Check-out</h3>
                    <div className="space-y-2 text-sm">
                      <p>
                        <span className="font-medium">Check-in:</span> {room.policies.checkIn}
                      </p>
                      <p>
                        <span className="font-medium">Check-out:</span> {room.policies.checkOut}
                      </p>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-4">Policies</h3>
                    <div className="space-y-2 text-sm">
                      <p>
                        <span className="font-medium">Cancellation:</span> {room.policies.cancellation}
                      </p>
                      <p>
                        <span className="font-medium">Pets:</span> {room.policies.pets}
                      </p>
                      <p>
                        <span className="font-medium">Smoking:</span> {room.policies.smoking}
                      </p>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="reviews" className="mt-6">
                <div className="space-y-6">
                  {reviews.map((review) => (
                    <div key={review.id} className="border-b pb-6 last:border-b-0">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-chocolate-100 rounded-full flex items-center justify-center mr-3">
                            <span className="font-medium text-chocolate-900">{review.name.charAt(0)}</span>
                          </div>
                          <div>
                            <p className="font-medium">{review.name}</p>
                            <p className="text-sm text-gray-600">{review.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < review.rating ? "fill-amber-400 text-amber-400" : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-gray-700">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <div className="lg:hidden">
              <Button
                variant="outline"
                className="w-full"
                onClick={() => setShowMobileBooking((prev) => !prev)}
                aria-expanded={showMobileBooking}
              >
                {showMobileBooking ? "Hide Availability" : "Check Availability"}
              </Button>
              {showMobileBooking && <div className="mt-4"><BookingPanel /></div>}
            </div>
            <div className="hidden lg:block">
              <BookingPanel />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
