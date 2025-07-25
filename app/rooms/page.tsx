"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Star, Users, Bed, Filter } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import Head from "next/head"

export default function RoomsPage() {
  const [priceRange, setPriceRange] = useState([300, 750])
  const [selectedType, setSelectedType] = useState("all")
  const [sortBy, setSortBy] = useState("price-low")

  const rooms = [
    {
      id: 1,
      name: "Standard Rooms",
      type: "standard",
      price: 300,
      originalPrice: 350,
      image: "/images/room-2.jpg",
      rating: 4.6,
      reviews: 124,
      capacity: 2,
      bedType: "Queen Bed",
      size: "25 sqm",
      amenities: ["Free WiFi", "Air Conditioning", "Room Service", "TV"],
      features: ["City View", "Non-smoking", "Modern Bathroom"],
      gallery: ["/images/room-2.jpg", "/images/1.jpeg"],
      // For gallery images, see detail page
    },
    {
      id: 2,
      name: "Deluxe Rooms",
      type: "deluxe",
      price: 500,
      originalPrice: 550,
      image: "/images/room-1.jpg",
      rating: 4.8,
      reviews: 89,
      capacity: 2,
      bedType: "King Bed",
      size: "35 sqm",
      amenities: ["Free WiFi", "Ocean View", "Balcony", "Mini fridges"],
      features: ["Private Balcony", "King Size Bed", "Premium Linens", "Blackout Curtains", "Bathrobe & Slippers"],
      gallery: ["/images/room-1.jpg", "/images/2.jpeg"],
      // For gallery images, see detail page
    },
    {
      id: 3,
      name: "Executive Suite",
      type: "suite",
      price: 600,
      originalPrice: 750,
      image: "/images/room-3.jpg",
      rating: 4.9,
      reviews: 67,
      capacity: 4,
      bedType: "King + Sofa Bed",
      size: "55 sqm",
      amenities: ["Free WiFi", "Living Area", "Kitchenette", "Premium View"],
      features: ["Separate Living Area", "City View", "Executive Lounge Access"],
      gallery: ["/images/room-3.jpg", "/images/1.jpeg", "/images/2.jpeg", "/images/3.jpeg"],
      // For gallery images, see detail page
    },
    {
      id: 4,
      name: "Family Room",
      type: "family",
      price: 349,
      originalPrice: 399,
      image: "/images/room-1.jpg",
      rating: 4.7,
      reviews: 156,
      capacity: 4,
      bedType: "2 Queen Beds",
      size: "40 sqm",
      amenities: ["Free WiFi", "Connecting Rooms", "Kids Amenities", "Extra Space"],
      features: ["Family Friendly", "Extra Space", "Kids Welcome"],
      gallery: ["/images/room-1.jpg", "/images/3.jpeg"],
    },
    {
      id: 5,
      name: "Presidential Suite",
      type: "suite",
      price: 799,
      originalPrice: 899,
      image: "/images/room-2.jpg",
      rating: 5.0,
      reviews: 23,
      capacity: 6,
      bedType: "King + 2 Queens",
      size: "85 sqm",
      amenities: ["Free WiFi", "Butler Service", "Private Terrace", "Luxury Amenities"],
      features: ["Panoramic View", "Private Terrace", "Butler Service"],
      gallery: ["/images/room-2.jpg", "/images/2.jpeg", "/images/1.jpeg"],
    },
    {
      id: 6,
      name: "Business Room",
      type: "business",
      price: 259,
      originalPrice: 299,
      image: "/images/room-3.jpg",
      rating: 4.5,
      reviews: 98,
      capacity: 2,
      bedType: "King Bed",
      size: "30 sqm",
      amenities: ["Free WiFi", "Work Desk", "Business Center Access", "Express Check-in"],
      features: ["Business Center Access", "Work Desk", "Express Services"],
      gallery: ["/images/room-3.jpg", "/images/3.jpeg"],
    },
  ]

  const filteredRooms = rooms.filter((room) => {
    const matchesType = selectedType === "all" || room.type === selectedType
    const matchesPrice = room.price >= priceRange[0] && room.price <= priceRange[1]
    return matchesType && matchesPrice
  })

  const sortedRooms = [...filteredRooms].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      case "rating":
        return b.rating - a.rating
      case "name":
        return a.name.localeCompare(b.name)
      default:
        return 0
    }
  })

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
              <Link href="/profile">
                <Button variant="outline">My Account</Button>
              </Link>
              <Link href="/admin">
                <Button className="bg-chocolate-600 hover:bg-chocolate-700 text-white">Admin</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Our Rooms</h1>
          <p className="text-gray-600">Find the perfect accommodation for your stay</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-4">
              <div className="flex items-center mb-4">
                <Filter className="h-5 w-5 mr-2" />
                <h3 className="font-semibold">Filters</h3>
              </div>

              {/* Room Type Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Room Type</label>
                <Select value={selectedType} onValueChange={setSelectedType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select room type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Rooms</SelectItem>
                    <SelectItem value="standard">Standard</SelectItem>
                    <SelectItem value="deluxe">Deluxe</SelectItem>
                    <SelectItem value="suite">Suite</SelectItem>
                    <SelectItem value="family">Family</SelectItem>
                    <SelectItem value="business">Business</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Price Range Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
                <div className="px-2">
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    max={1000}
                    min={200}
                    step={50}
                    className="mb-2"
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>₵{priceRange[0]}</span>
                    <span>₵{priceRange[1]}</span>
                  </div>
                </div>
              </div>

              {/* Sort By */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                    <SelectItem value="name">Name A-Z</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Quick Booking */}
              <div className="border-t pt-6">
                <h4 className="font-medium mb-4">Quick Booking</h4>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">Check-in</label>
                    <Input type="date" className="text-sm focus:ring-chocolate-500" />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">Check-out</label>
                    <Input type="date" className="text-sm focus:ring-chocolate-500" />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">Guests</label>
                    <Select>
                      <SelectTrigger className="text-sm">
                        <SelectValue placeholder="1 Guest" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 Guest</SelectItem>
                        <SelectItem value="2">2 Guests</SelectItem>
                        <SelectItem value="3">3 Guests</SelectItem>
                        <SelectItem value="4">4 Guests</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Rooms Grid */}
          <div className="lg:col-span-3">
            <div className="flex justify-between items-center mb-6">
              <p className="text-gray-600">
                Showing {sortedRooms.length} of {rooms.length} rooms
              </p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  Grid View
                </Button>
                <Button variant="outline" size="sm">
                  List View
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {sortedRooms.map((room) => (
                <Card key={room.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative h-48">
                    <Image src={room.image || "/placeholder.svg"} alt={room.name} fill className="object-cover" />
                    {room.originalPrice > room.price && (
                      <Badge className="absolute top-4 left-4 bg-red-500">
                        Save ₵{room.originalPrice - room.price}
                      </Badge>
                    )}
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400 mr-1" />
                      <span className="text-xs font-medium">{room.rating}</span>
                    </div>
                  </div>

                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-semibold">{room.name}</h3>
                      <Badge variant="secondary" className="text-xs capitalize">
                        {room.type}
                      </Badge>
                    </div>

                    <div className="flex items-center text-sm text-gray-600 mb-3">
                      <Users className="h-4 w-4 mr-1" />
                      <span className="mr-4">Up to {room.capacity} guests</span>
                      <Bed className="h-4 w-4 mr-1" />
                      <span className="mr-4">{room.bedType}</span>
                      <span>{room.size}</span>
                    </div>

                    <div className="flex flex-wrap gap-1 mb-4">
                      {room.features.slice(0, 3).map((feature) => (
                        <Badge key={feature} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 gap-2 mb-4 text-xs text-gray-600">
                      {room.amenities.slice(0, 4).map((amenity) => (
                        <div key={amenity} className="flex items-center">
                          <div className="w-1 h-1 bg-chocolate-900 rounded-full mr-2"></div>
                          {amenity}
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        {room.originalPrice > room.price && (
                                              <span className="text-sm text-gray-500 line-through mr-2">₵{room.originalPrice}</span>
                        )}
                  <span className="text-2xl font-bold text-chocolate-900">₵{room.price}</span>
                        <span className="text-gray-600">/night</span>
                      </div>
                      <div className="flex gap-2">
                        <Link href={`/rooms/${room.id}`}>
                          <Button variant="outline" size="sm">
                            View Details
                          </Button>
                        </Link>
                        <Link href={`/booking?room=${room.id}`}>
                          <Button size="sm" className="bg-chocolate-600 hover:bg-chocolate-700 text-white">
                            Book Now
                          </Button>
                        </Link>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-3 pt-3 border-t text-xs text-gray-500">
                      <span>{room.reviews} reviews</span>
                      <span>Free cancellation</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {sortedRooms.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 mb-4">No rooms match your current filters.</p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSelectedType("all")
                    setPriceRange([100, 500])
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
