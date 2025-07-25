"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Star,
  MapPin,
  Shield,
  Coffee,
  Snowflake,
  Bed,
  Car,
  Zap,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Navigation,
  Phone,
  Award,
  Users,
  Clock,
  Heart,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [mapLoaded, setMapLoaded] = useState(false)

  const heroImages = [
    {
      src: "/images/hero-2.jpg",
      title: "Welcome to Jokran Hotel",
      subtitle: "Experience Luxury Redefined",
    },
    {
      src: "/images/hero-3.jpg",
      title: "Modern Comfort",
      subtitle: "Where Elegance Meets Innovation",
    },
    {
      src: "/images/hero-4.jpg",
      title: "Premium Location",
      subtitle: "In the Heart of the City",
    },
    {
      src: "/images/hero-1.jpg",
      title: "Fine Dining",
      subtitle: "Culinary Excellence Awaits",
    },
    {
      src: "/images/hero-5.jpg",
      title: "Relax in Style",
      subtitle: "Unwind in our serene spaces",
    },
    {
      src: "/images/hero-6.jpg",
      title: "Exceptional Service",
      subtitle: "Hospitality at its finest",
    },
  ]

  const featuredRooms = [
    {
      id: 1,
      name: "Deluxe Rooms",
      price: 500,
      image: "/images/room-1.jpg",
      rating: 4.8,
      amenities: ["Ocean View", "King Bed", "Balcony"],
      isPopular: true,
    },
    {
      id: 2,
      name: "Executive Suite",
      price: 600,
      image: "/images/room-3.jpg",
      rating: 4.9,
      amenities: ["City View", "Living Area", "Premium"],
      isNew: true,
    },
    {
      id: 3,
      name: "Standard Rooms",
      price: 300,
      image: "/images/room-2.jpg",
      rating: 4.6,
      amenities: ["Queen Bed", "Modern", "Comfortable"],
      isPopular: false,
    },
  ]

  // Auto-slide functionality
  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, heroImages.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length)
  }

  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation - Clean Minimal */}
      <nav className="absolute top-6 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <Link href="/" className="text-3xl font-bold">
                <span className="text-green-500 drop-shadow-lg">JOKRAN</span> <span className="text-red-500 drop-shadow-lg">HOTEL</span>
              </Link>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/rooms" className="text-white hover:text-green-400 transition-all duration-300 font-medium drop-shadow-lg">
                Rooms
              </Link>
              <Link href="/about" className="text-white hover:text-green-400 transition-all duration-300 font-medium drop-shadow-lg">
                About
              </Link>
              <Link href="/contact" className="text-white hover:text-green-400 transition-all duration-300 font-medium drop-shadow-lg">
                Contact
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/booking">
                <Button className="bg-gradient-to-r from-chocolate-700 to-chocolate-900 hover:from-chocolate-800 hover:to-chocolate-950 text-white border-0 shadow-xl px-6 py-2 rounded-xl font-semibold transform hover:scale-105 transition-all duration-300">
                  Book Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section with Image Slider */}
      <section className="relative h-screen bg-white overflow-hidden">
        {/* Image Slider */}
        <div className="absolute inset-0">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={image.src || "/placeholder.svg"}
                alt={image.title}
                fill
                className="object-cover"
                priority={index === 0}
              />
              {/* Dark overlay for better text readability */}
              <div className="absolute inset-0 bg-chocolate-900/40"></div>
            </div>
          ))}
        </div>

        {/* Content Overlay - Enhanced Mobile */}
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
              {/* Left Content - Mobile Optimized */}
              <div className="text-white space-y-6 md:space-y-8 lg:pr-8 pt-8 md:pt-0">
                <div className="space-y-4 md:space-y-6">
                  <div className="inline-flex items-center px-3 py-1.5 md:px-4 md:py-2 bg-error-100 rounded-full border border-error-200">
                    <span className="text-success-700 font-bold mr-1 text-sm md:text-base">JOKRAN</span>
                    <span className="text-error-700 font-bold text-sm md:text-base">HOTEL</span>
                  </div>

                  <div className="space-y-3 md:space-y-4">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold leading-tight">
                      <span className="text-white block">{heroImages[currentSlide].title}</span>
                    </h1>
                    <p className="text-base sm:text-lg md:text-xl text-white/90 leading-relaxed">{heroImages[currentSlide].subtitle}</p>
                    <p className="text-sm sm:text-base md:text-lg text-white/80 max-w-lg leading-relaxed">
                      Where cutting-edge technology meets timeless elegance. Immerse yourself in an unparalleled luxury
                      experience at Jokran Hotel.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                  <Link href="/rooms">
                    <Button
                      size="lg"
                      className="bg-chocolate-800 hover:bg-chocolate-900 text-white border-0 shadow-xl transform hover:scale-105 transition-all duration-300 w-full sm:w-auto text-sm md:text-base"
                    >
                      <span className="mr-2">🏨</span>
                      Explore Rooms
                    </Button>
                  </Link>
                  <Link href="/booking">
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-2 border-white text-white hover:bg-white/10 hover:border-white bg-transparent backdrop-blur-sm transform hover:scale-105 transition-all duration-300 w-full sm:w-auto text-sm md:text-base"
                    >
                      <span className="mr-2">📅</span>
                      Book Now
                    </Button>
                  </Link>
                </div>

                {/* Stats - Mobile Optimized */}
                <div className="grid grid-cols-3 gap-3 md:gap-6 pt-4 md:pt-6 border-t border-white/20">
                  <div className="text-center">
                    <div className="text-lg sm:text-xl md:text-2xl font-bold text-white">500+</div>
                    <div className="text-xs sm:text-sm text-white/80">Happy Guests</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg sm:text-xl md:text-2xl font-bold text-white">4.9★</div>
                    <div className="text-xs sm:text-sm text-white/80">Rating</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg sm:text-xl md:text-2xl font-bold text-white">24/7</div>
                    <div className="text-xs sm:text-sm text-white/80">Service</div>
                  </div>
                </div>
              </div>

              {/* Right side - More space for visual elements */}
              <div className="hidden lg:block">{/* This space is now primarily for the background images */}</div>
            </div>
          </div>
        </div>

        {/* Search Rooms Container - Desktop Only */}
        <div className="hidden lg:block absolute bottom-4 left-1/2 transform -translate-x-1/2 z-30 w-full max-w-6xl px-4">
          <div className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl rounded-xl p-4">
            <div className="grid grid-cols-4 gap-3">
              <div className="w-full">
                <label className="block text-xs font-medium text-white mb-1 drop-shadow-sm">Check-in</label>
                <input
                  type="date"
                  className="w-full p-2 text-sm bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg text-white placeholder-white/70 focus:ring-2 focus:ring-white/50 focus:border-white/60 focus:bg-white/30 transition-all duration-300"
                />
              </div>
              <div className="w-full">
                <label className="block text-xs font-medium text-white mb-1 drop-shadow-sm">Check-out</label>
                <input
                  type="date"
                  className="w-full p-2 text-sm bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg text-white placeholder-white/70 focus:ring-2 focus:ring-white/50 focus:border-white/60 focus:bg-white/30 transition-all duration-300"
                />
              </div>
              <div className="w-full">
                <label className="block text-xs font-medium text-white mb-1 drop-shadow-sm">Guests</label>
                <select className="w-full p-2 text-sm bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg text-white focus:ring-2 focus:ring-white/50 focus:border-white/60 focus:bg-white/30 transition-all duration-300">
                  <option className="text-gray-800">1 Guest</option>
                  <option className="text-gray-800">2 Guests</option>
                  <option className="text-gray-800">3 Guests</option>
                  <option className="text-gray-800">4 Guests</option>
                </select>
              </div>
              <div className="w-full">
                <label className="block text-xs font-medium text-white mb-1 drop-shadow-sm">Search</label>
                <Link href="/booking">
                  <Button className="bg-gradient-to-r from-chocolate-700 to-chocolate-900 hover:from-chocolate-800 hover:to-chocolate-950 text-white h-10 text-sm rounded-lg w-full shadow-xl transform hover:scale-105 transition-all duration-300 font-semibold">
                    Search Rooms
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Slider Controls - Adjusted positioning for mobile without search container */}
        <div className="absolute bottom-8 lg:bottom-48 left-1/2 transform -translate-x-1/2 z-20">
          <div className="flex items-center space-x-4">
            {/* Slide Indicators */}
            <div className="flex space-x-2">
              {heroImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide ? "bg-white scale-125" : "bg-white/50 hover:bg-white/75"
                  }`}
                />
              ))}
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center space-x-2 ml-4">
              <button
                onClick={prevSlide}
                className="w-8 h-8 md:w-10 md:h-10 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-300"
              >
                <ChevronLeft className="h-4 w-4 md:h-5 md:w-5 text-white" />
              </button>

              <button
                onClick={toggleAutoPlay}
                className="w-8 h-8 md:w-10 md:h-10 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-300"
              >
                {isAutoPlaying ? <Pause className="h-3 w-3 md:h-4 md:w-4 text-white" /> : <Play className="h-3 w-3 md:h-4 md:w-4 text-white" />}
              </button>

              <button
                onClick={nextSlide}
                className="w-8 h-8 md:w-10 md:h-10 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-300"
              >
                <ChevronRight className="h-4 w-4 md:h-5 md:w-5 text-white" />
              </button>
            </div>
          </div>
        </div>
      </section>



      {/* Featured Rooms */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-chocolate-900 mb-4">Featured Rooms</h2>
            <p className="text-lg text-neutral-600">Discover our most popular accommodations</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredRooms.map((room) => (
              <Card
                key={room.id}
                className="overflow-hidden hover:shadow-xl transition-all duration-300 border-0 bg-white"
              >
                <div className="relative h-56">
                  <Image src={room.image || "/placeholder.svg"} alt={room.name} fill className="object-cover" />
                  {room.isPopular && (
                    <Badge className="absolute top-4 right-4 bg-success-600 text-white border-0">Popular</Badge>
                  )}
                  {room.isNew && (
                    <Badge className="absolute top-4 right-4 bg-chocolate-800 text-white border-0">New</Badge>
                  )}
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-semibold text-chocolate-900">{room.name}</h3>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="ml-1 text-sm text-neutral-600">{room.rating}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {room.amenities.map((amenity) => (
                      <Badge key={amenity} variant="secondary" className="text-xs bg-neutral-100 text-neutral-700">
                        {amenity}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-bold text-chocolate-900">₵{room.price}</span>
                      <span className="text-neutral-600">/night</span>
                    </div>
                    <Link href={`/rooms/${room.id}`}>
                      <Button className="bg-chocolate-800 hover:bg-chocolate-900 text-white">View Details</Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Content - About Text */}
            <div className="space-y-8">
              <div>
                <div className="inline-flex items-center px-4 py-2 bg-chocolate-100 rounded-lg mb-6">
                  <Heart className="h-5 w-5 text-chocolate-600 mr-2" />
                  <span className="text-chocolate-800 font-medium">About Jokran Hotel</span>
                </div>
                <h2 className="text-4xl lg:text-5xl font-bold text-chocolate-900 mb-6">
                  Where Hospitality Meets Excellence
                </h2>
                <div className="space-y-6 text-lg text-neutral-600 leading-relaxed text-justify">
                  <p>
                    Welcome to Jokran Hotel, where luxury and comfort converge to create an unforgettable hospitality
                    experience. Located in the heart of Bibiani - Lineso Barrier, our hotel stands as a beacon of modern
                    elegance and traditional warmth.
                  </p>
                  <p>
                    Since our establishment, we have been committed to providing exceptional service that exceeds our
                    guests' expectations. Our dedicated team of hospitality professionals ensures that every moment of
                    your stay is crafted with care and attention to detail.
                  </p>
                  <p>
                    From our elegantly appointed rooms to our world-class amenities, every aspect of Jokran Hotel
                    reflects our commitment to excellence. We believe that true hospitality lies in the perfect balance
                    of luxury, comfort, and genuine care for our guests.
                  </p>
                </div>
              </div>

              {/* Key Features */}
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-chocolate-100 rounded-lg flex items-center justify-center">
                    <Award className="h-6 w-6 text-chocolate-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-chocolate-900">Premium Quality</h4>
                    <p className="text-sm text-neutral-600">Award-winning service</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-chocolate-100 rounded-lg flex items-center justify-center">
                    <Users className="h-6 w-6 text-chocolate-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-chocolate-900">Expert Staff</h4>
                    <p className="text-sm text-neutral-600">Professional team</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-chocolate-100 rounded-lg flex items-center justify-center">
                    <Clock className="h-6 w-6 text-chocolate-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-chocolate-900">24/7 Service</h4>
                    <p className="text-sm text-neutral-600">Round-the-clock care</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-chocolate-100 rounded-lg flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-chocolate-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-chocolate-900">Prime Location</h4>
                    <p className="text-sm text-neutral-600">Strategic positioning</p>
                  </div>
                </div>
              </div>

              {/* Call to Action */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/about">
                  <Button size="lg" className="bg-chocolate-800 hover:bg-chocolate-900 text-white">
                    Learn More About Us
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-chocolate-300 text-chocolate-800 hover:bg-chocolate-50 bg-transparent"
                  >
                    Get In Touch
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right Content - Video */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-neutral-100">
                <video
                  className="w-full h-96 lg:h-[500px] object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster="/images/hero-1.jpg"
                >
                  <source src="/videos/hotel-video.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>

                {/* Video Overlay */}
                <div className="absolute inset-0 bg-chocolate-900/20"></div>

                {/* Video Info */}
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">Experience Jokran Hotel</h3>
                  <p className="text-white/90">Take a virtual tour of our facilities</p>
                </div>

                {/* Play Indicator */}
                <div className="absolute top-6 right-6 bg-white/20 backdrop-blur-sm rounded-full p-3">
                  <Play className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hotel Facilities Section */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-chocolate-100 rounded-lg mb-6">
              <Shield className="h-5 w-5 text-chocolate-600 mr-2" />
              <span className="text-chocolate-800 font-medium">Hotel Facilities</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-chocolate-900 mb-6">World-Class Hotel Facilities</h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Experience exceptional facilities designed to provide you with comfort, security, and convenience throughout your stay
            </p>
          </div>

          {/* Facilities Grid - Single Row */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              {
                icon: Shield,
                name: "24 Hour CCTV Camera",
                desc: "Advanced surveillance system",
              },
              {
                icon: Coffee,
                name: "Mini Bar & Restaurant",
                desc: "In-room mini bar and dining",
              },
              {
                icon: Snowflake,
                name: "Fully Air Conditioned",
                desc: "Complete climate control",
              },
              {
                icon: Bed,
                name: "Spacious Bedrooms",
                desc: "Generously sized rooms",
              },
              {
                icon: Car,
                name: "Spacious Car Park",
                desc: "Secure parking facility",
              },
              {
                icon: Zap,
                name: "Standby Generator",
                desc: "Uninterrupted power supply",
              },
            ].map((facility) => (
              <Card key={facility.name} className="text-center p-4 border-0 shadow-sm bg-white hover:shadow-md transition-all duration-300">
                <div className="bg-chocolate-100 w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <facility.icon className="h-5 w-5 text-chocolate-800" />
                  </div>
                <h3 className="text-sm font-semibold text-chocolate-900 mb-2">{facility.name}</h3>
                <p className="text-neutral-600 text-xs leading-relaxed">{facility.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-chocolate-900 mb-4">Hotel Gallery</h2>
            <p className="text-lg text-neutral-600">Explore our beautiful spaces and amenities</p>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Large Featured Image */}
            <div className="lg:col-span-2 lg:row-span-2">
              <div className="relative h-96 lg:h-full rounded-2xl overflow-hidden group cursor-pointer">
                <Image
                  src="/images/hero-1.jpg"
                  alt="Hotel Lobby"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-chocolate-900/20 group-hover:bg-chocolate-900/40 transition-all duration-300"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">Elegant Lobby</h3>
                  <p className="text-white/90">Welcome to luxury and comfort</p>
                </div>
              </div>
            </div>

            {/* Room Gallery */}
            <div className="relative h-48 rounded-2xl overflow-hidden group cursor-pointer">
              <Image
                src="/images/room-1.jpg"
                alt="Deluxe Room"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-chocolate-900/20 group-hover:bg-chocolate-900/40 transition-all duration-300"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h4 className="text-lg font-semibold">Deluxe Rooms</h4>
              </div>
            </div>

            <div className="relative h-48 rounded-2xl overflow-hidden group cursor-pointer">
              <Image
                src="/images/room-2.jpg"
                alt="Executive Suite"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-chocolate-900/20 group-hover:bg-chocolate-900/40 transition-all duration-300"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h4 className="text-lg font-semibold">Executive Suite</h4>
              </div>
            </div>

            {/* Restaurant & Dining */}
            <div className="relative h-48 rounded-2xl overflow-hidden group cursor-pointer">
              <Image
                src="/images/hero-2.jpg"
                alt="Restaurant"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-chocolate-900/20 group-hover:bg-chocolate-900/40 transition-all duration-300"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h4 className="text-lg font-semibold">Fine Dining</h4>
              </div>
            </div>

            {/* Hotel Exterior */}
            <div className="relative h-48 rounded-2xl overflow-hidden group cursor-pointer">
              <Image
                src="/images/hero-3.jpg"
                alt="Hotel Exterior"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-chocolate-900/20 group-hover:bg-chocolate-900/40 transition-all duration-300"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h4 className="text-lg font-semibold">Hotel Exterior</h4>
              </div>
            </div>

            {/* Premium Room */}
            <div className="relative h-48 rounded-2xl overflow-hidden group cursor-pointer">
              <Image
                src="/images/room-3.jpg"
                alt="Premium Room"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-chocolate-900/20 group-hover:bg-chocolate-900/40 transition-all duration-300"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h4 className="text-lg font-semibold">Premium Rooms</h4>
              </div>
            </div>
          </div>

          {/* View More Button */}
          <div className="text-center mt-12">
            <Button
              size="lg"
              className="bg-chocolate-800 hover:bg-chocolate-900 text-white px-8 py-3 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              View All Photos
            </Button>
          </div>
        </div>
      </section>

      {/* Prime Location Section */}
      <section className="py-12 bg-gradient-to-br from-neutral-50 to-chocolate-50/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center px-4 py-2 bg-chocolate-100 rounded-lg mb-4">
              <MapPin className="h-5 w-5 text-chocolate-600 mr-2" />
              <span className="text-chocolate-800 font-medium">Prime Location</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-chocolate-900 mb-4">Find Us Here</h2>
            <p className="text-base text-neutral-600 max-w-xl mx-auto">
              Visit us at our convenient location in Bibiani - Lineso Barrier, behind Engen Filling Station
            </p>
          </div>

          {/* Map Container - Compact Design */}
            <div className="relative">
            <div className="bg-white rounded-xl overflow-hidden border border-chocolate-200 shadow-lg">
                {/* Map Loading State */}
                {!mapLoaded && (
                  <div className="absolute inset-0 bg-neutral-100 flex items-center justify-center z-10">
                    <div className="text-center">
                      <div className="w-8 h-8 border-2 border-chocolate-600 border-t-transparent rounded-full animate-spin mb-2 mx-auto"></div>
                      <p className="text-neutral-600 text-sm">Loading Map...</p>
                    </div>
                  </div>
                )}

              {/* Google Map with Hybrid View - Reduced Height */}
              <div className="relative h-[400px]">
                  <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.8267842159!2d-2.2872296!3d6.460804799999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMjcnMzguOSJOIDLCsDE3JzA2LjEiVw!5e1!3m2!1sen!2us!4v1234567890123"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    onLoad={() => setMapLoaded(true)}
                  />
                </div>

                {/* Map Info Overlay */}
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg px-3 py-2 shadow-lg border border-chocolate-200">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-success-500 rounded-full"></div>
                    <span className="text-sm font-medium text-neutral-800">Jokran Hotel</span>
                  </div>
                </div>
              </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-chocolate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Footer Content */}
          <div className="py-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Brand Section */}
              <div className="lg:col-span-2">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-2xl font-bold">
                      <span className="text-success-400">JOKRAN</span> <span className="text-error-400">HOTEL</span>
                    </h3>
                    <p className="text-neutral-300 mt-1 text-base">Experience luxury redefined</p>
                  </div>
                  <p className="text-neutral-300 leading-relaxed max-w-md text-sm">
                    Where cutting-edge technology meets timeless elegance. Immerse yourself in an unparalleled luxury
                    experience in the heart of the city.
                  </p>

                  {/* Social Links */}
                  <div className="flex space-x-4">
                    {[
                      { name: "Facebook", icon: Facebook },
                      { name: "Instagram", icon: Instagram },
                      { name: "Twitter", icon: Twitter },
                      { name: "LinkedIn", icon: Linkedin },
                    ].map((social) => (
                      <button
                        key={social.name}
                        className="w-10 h-10 bg-chocolate-800 hover:bg-chocolate-700 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
                      >
                        <social.icon className="h-5 w-5 text-white" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="text-lg font-semibold mb-4 text-white">Quick Links</h4>
                <ul className="space-y-3">
                  {[
                    { name: "Rooms & Suites", href: "/rooms" },
                    { name: "About Us", href: "/about" },
                    { name: "Contact", href: "/contact" },
                    { name: "Booking", href: "/booking" },
                    { name: "Admin", href: "/admin" },
                  ].map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-neutral-300 hover:text-white transition-colors duration-300 flex items-center group text-sm"
                      >
                        <span className="w-2 h-2 bg-chocolate-600 rounded-full mr-3 group-hover:bg-chocolate-500 transition-colors duration-300"></span>
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact Info */}
              <div>
                <h4 className="text-lg font-semibold mb-4 text-white">Contact</h4>
                <div className="space-y-2">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-chocolate-800 rounded-lg flex items-center justify-center">
                      <span className="text-chocolate-300">📍</span>
                    </div>
                    <div>
                      <p className="text-neutral-300 text-sm">Bibiani - Lineso Barrier, Behind Engen Filling Station</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-chocolate-800 rounded-lg flex items-center justify-center">
                      <span className="text-chocolate-300 text-sm">📞</span>
                    </div>
                    <div>
                      <p className="text-neutral-300 text-sm">0207687679</p>
                      <p className="text-neutral-300 text-sm">0500079786</p>
                      <p className="text-neutral-300 text-sm">0500079785</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-chocolate-800 rounded-lg flex items-center justify-center">
                      <span className="text-chocolate-300 text-sm">✉️</span>
                    </div>
                    <div>
                      <p className="text-neutral-300 text-sm">info@jokranhotel.com</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-chocolate-800 py-4">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
              <div className="text-neutral-400 text-sm">© 2025 Jokran Hotel. All rights reserved.</div>
              <div className="text-sm">
                <a 
                  href="https://wa.me/233542855399" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-neutral-400 hover:text-white transition-colors duration-300"
                >
                  Developed by Ecstasy Geospatial Service
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
