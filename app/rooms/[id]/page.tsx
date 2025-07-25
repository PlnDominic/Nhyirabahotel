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

export default function RoomDetailsPage() {
  const params = useParams();
  const id = params?.id as string;
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [guests, setGuests] = useState("2")
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  // Mock room data - in real app, fetch based on id
  const room = {
    id: Number.parseInt(id),
    name: "Deluxe Rooms",
    type: "deluxe",
    price: 500,
    originalPrice: 550,
    rating: 4.8,
    reviews: 89,
    capacity: 2,
    bedType: "King Bed",
    size: "35 sqm",
    description:
      "Experience breathtaking ocean views from this elegantly appointed deluxe room. Featuring a private balcony, premium amenities, and sophisticated décor, this room offers the perfect blend of comfort and luxury for your seaside getaway.",
    images: [
      "/images/room-1.jpg",
      "/images/room-2.jpg",
      "/images/room-3.jpg",
      "/images/1.jpeg",
      "/images/2.jpeg",
      "/images/3.jpeg",
    ],
    amenities: [
      { icon: Wifi, name: "Free WiFi", description: "High-speed internet access" },
      { icon: Coffee, name: "Mini fridges", description: "Complimentary refreshments" },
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

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="text-2xl font-bold text-chocolate-800">
              Jokran Hotel
            </Link>
            <div className="flex items-center space-x-4">
              <Link href="/rooms">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Rooms
                </Button>
              </Link>
            </div>
          </div>
        </div>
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
                  {...((room.images[currentImageIndex]?.includes('bath-1.jpg') || room.images[currentImageIndex]?.includes('bath-2.jpg')) ? { unoptimized: true } : {})}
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
                      {...((image.includes('bath-1.jpg') || image.includes('bath-2.jpg')) ? { unoptimized: true } : {})}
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
            <Card className="p-6 sticky top-4">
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
                    <span>0207687679</span>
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
                    <span>reservations@jokranhotel.com</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
