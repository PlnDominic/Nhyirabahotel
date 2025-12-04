"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import {
  Star,
  MapPin,
  Phone,
  Mail,
  ChevronRight,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  ArrowRight,
  Menu,
  X,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import ImageComparisonSlider from "@/components/ImageComparisonSlider"
import FramedHeroSection from "@/components/FramedHeroSection"

export default function LuxuryHomePage() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const welcomeVideoRef = useRef<HTMLVideoElement | null>(null)

  // Handle scroll behavior for header
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const videoElement = welcomeVideoRef.current
    if (!videoElement) return

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        const target = entry.target as HTMLVideoElement
        if (entry.isIntersecting) {
          target.play().catch(() => null)
        } else {
          target.pause()
        }
      })
    }

    const observer = new IntersectionObserver(handleIntersection, {
      threshold: 0.5,
    })

    observer.observe(videoElement)

    return () => {
      observer.unobserve(videoElement)
      videoElement.pause()
      observer.disconnect()
    }
  }, [])

  const featuredRooms = [
    {
      id: 1,
      name: "Presidential Suite",
      category: "Suites",
      image: "/images/1500a.jpg",
      size: "85 sqm",
      occupancy: "2 guests",
      price: 1500,
      amenities: ["King Bed", "Panoramic View", "Private Terrace", "Luxury Amenities"],
    },
    {
      id: 2,
      name: "Deluxe King Room",
      category: "Deluxe",
      image: "/images/500.jpg",
      size: "450 sq ft",
      occupancy: "2 guests",
      price: 500,
      amenities: ["King Bed", "City View", "Rain Shower", "Smart TV"],
    },
    {
      id: 3,
      name: "Executive Suite",
      category: "Executive",
      image: "/images/300e.jpg",
      size: "700 sq ft",
      occupancy: "2-3 guests",
      price: 300,
      amenities: ["King Bed", "Work Area", "Soaking Tub", "Premium"],
    },
    {
      id: 7,
      name: "Premier King Room",
      category: "Premier",
      image: "/images/270b.jpg",
      size: "500 sq ft",
      occupancy: "2 guests",
      price: 270,
      amenities: ["King Bed", "Private Lounge Access", "Rain Shower", "Smart TV"],
    },
    {
      id: 4,
      name: "Family Terrace Room",
      category: "Family",
      image: "/images/250a.jpg",
      size: "620 sq ft",
      occupancy: "4-5 guests",
      price: 250,
      amenities: ["Two Queen Beds", "Private Terrace", "Kids Welcome", "Complimentary Breakfast"],
    },
    {
      id: 5,
      name: "Garden View Room",
      category: "Standard",
      image: "/images/170a.jpg",
      size: "380 sq ft",
      occupancy: "2 guests",
      price: 170,
      amenities: ["Queen Bed", "Garden View", "Rain Shower", "Smart TV"],
    },
    {
      id: 6,
      name: "Business Studio",
      category: "Business",
      image: "/images/1.jpeg",
      size: "340 sq ft",
      occupancy: "1-2 guests",
      price: 150,
      amenities: ["King Bed", "Workspace", "High-Speed WiFi", "In-Room Coffee"],
    },
  ]

  const testimonials = [
    {
      id: 1,
      quote:
        "An absolutely unforgettable experience. Every detail was thoughtfully curated, from the welcome amenities to the personalized service. This is luxury hospitality at its finest.",
      author: "Adwoa Mensah",
      title: "Travel Journalist",
      rating: 5,
    },
    {
      id: 2,
      quote:
        "The hotel's atmosphere and design are breathtaking. Floor-to-ceiling windows, impeccable finishes, and a level of comfort that exceeds expectations.",
      author: "Kwame Boateng",
      title: "Hospitality Consultant",
      rating: 5,
    },
    {
      id: 3,
      quote:
        "From the moment we arrived, we felt welcomed and cared for. The staff anticipated our needs, the dining was exceptional, and our suite was a sanctuary.",
      author: "Akosua Ofori",
      title: "Event Planner",
      rating: 5,
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Framed Hero Section */}
      <FramedHeroSection />

      {/* Fixed Header - Hidden (Navigation moved to hero) */}
      <header className="hidden">
        <div className="max-w-[1600px] mx-auto px-5 md:px-10 lg:px-20">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">
              <div className="relative h-10 w-10 flex-shrink-0">
                <Image
                  src="/images/logo.jpg"
                  alt="Nhyiraba Hotel"
                  fill
                  className="object-contain"
                />
              </div>
              <span
                className={`text-xl font-semibold tracking-wider transition-colors ${
                  scrolled ? "text-luxury-primary" : "text-white"
                }`}
              >
                NHYIRABA HOTEL
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              <Link href="/rooms" className={`text-sm font-medium transition-colors hover:text-luxury-accent ${scrolled ? "text-luxury-primary" : "text-white"}`}>
                Rooms
              </Link>
              <Link href="/about" className={`text-sm font-medium transition-colors hover:text-luxury-accent ${scrolled ? "text-luxury-primary" : "text-white"}`}>
                About
              </Link>
              <Link href="/contact" className={`text-sm font-medium transition-colors hover:text-luxury-accent ${scrolled ? "text-luxury-primary" : "text-white"}`}>
                Contact
              </Link>
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <Link href="/booking">
                <Button className="bg-luxury-accent hover:bg-luxury-accent-hover text-white px-8 py-6 rounded shadow-lg transition-all hover:-translate-y-0.5">
                  Book Now
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className={scrolled ? "text-luxury-primary" : "text-white"} />
              ) : (
                <Menu className={scrolled ? "text-luxury-primary" : "text-white"} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t">
            <div className="px-5 py-6 space-y-4">
              <Link href="/rooms" className="block text-luxury-primary hover:text-luxury-accent transition-colors" onClick={() => setMobileMenuOpen(false)}>
                Rooms
              </Link>
              <Link href="/about" className="block text-luxury-primary hover:text-luxury-accent transition-colors" onClick={() => setMobileMenuOpen(false)}>
                About
              </Link>
              <Link href="/contact" className="block text-luxury-primary hover:text-luxury-accent transition-colors" onClick={() => setMobileMenuOpen(false)}>
                Contact
              </Link>
              <Link href="/booking">
                <Button className="w-full bg-luxury-accent hover:bg-luxury-accent-hover text-white">
                  Book Now
                </Button>
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Old Hero Sections - Removed (Merged into Framed Design) */}
      <section className="hidden">
        {/* Background Image with Orange Overlay */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero-4.jpg"
            alt="Nhyiraba Hotel - Luxury hospitality"
            fill
            className="object-cover"
            priority
          />
          {/* Orange Tinted Overlay */}
          <div 
            className="absolute inset-0" 
            style={{
              background: 'rgba(255, 140, 0, 0.2)'
            }}
          ></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col min-h-screen px-5 md:px-10 lg:px-20 py-10">
          {/* Integrated Navigation - Top of Hero */}
          <nav className="flex flex-wrap items-center justify-between mb-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">
              <div className="relative h-[54px] w-[54px] flex-shrink-0">
                <Image
                  src="/images/logo.jpg"
                  alt="Nhyiraba Hotel"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="text-xl font-bold text-white hidden md:block">
                NHYIRABA HOTEL
              </span>
            </Link>

            {/* Nav Links - Desktop */}
            <div className="hidden lg:flex items-center gap-8">
              <Link href="/" className="text-white font-medium text-base hover:text-luxury-accent transition-colors" style={{ color: '#FF8C00' }}>
                Home
              </Link>
              <Link href="/rooms" className="text-white font-medium text-base hover:text-luxury-accent transition-colors">
                Rooms
              </Link>
              <Link href="/about" className="text-white font-medium text-base hover:text-luxury-accent transition-colors">
                About
              </Link>
              <Link href="/contact" className="text-white font-medium text-base hover:text-luxury-accent transition-colors">
                Contact
              </Link>
            </div>

            {/* Book Now Button */}
            <Link href="/booking">
              <Button 
                className="bg-luxury-accent hover:bg-luxury-accent-hover text-white px-8 py-4 rounded-full font-bold transition-all hover:scale-105"
                style={{
                  background: '#FF8C00',
                  borderRadius: '38px'
                }}
              >
                Book Now
              </Button>
            </Link>
          </nav>

          {/* Main Hero Content - Centered */}
          <div className="flex-1 flex flex-col items-center justify-center text-center px-5">
            {/* Main Heading - White with Orange Shadow */}
            <h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight animate-fade-in-up"
              style={{
                textShadow: '0 4px 18px #FF8C00, 0 2px 2px #000',
                maxWidth: '900px'
              }}
            >
              WELCOME TO THE FUTURE OF HOSPITALITY
            </h1>

            {/* Subheading - Orange */}
            <p 
              className="text-lg md:text-2xl font-openSans mb-12 tracking-wider animate-fade-in delay-200"
              style={{
                color: '#FF8C00',
                letterSpacing: '2px',
                maxWidth: '700px'
              }}
            >
              Experience luxury stays, seamless booking, and modern comfort.
            </p>

            {/* Features Card */}
            <div 
              className="bg-white rounded-2xl p-6 md:p-8 shadow-2xl animate-fade-in-up delay-400"
              style={{
                boxShadow: '0 2px 18px rgba(0,0,0,0.09)',
                marginTop: '45px'
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
                {/* Feature 1 */}
                <div className="flex flex-col items-center gap-3">
                  <span className="text-5xl">🛏️</span>
                  <p className="text-base font-semibold font-montserrat text-gray-800">
                    Luxury Suites
                  </p>
                </div>

                {/* Feature 2 */}
                <div className="flex flex-col items-center gap-3">
                  <span className="text-5xl">🍹</span>
                  <p className="text-base font-semibold font-montserrat text-gray-800">
                    24/7 Services
                  </p>
                </div>

                {/* Feature 3 */}
                <div className="flex flex-col items-center gap-3">
                  <span className="text-5xl">🏝️</span>
                  <p className="text-base font-semibold font-montserrat text-gray-800">
                    Exotic Locations
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Scroll Indicator - Bottom */}
          <div className="flex justify-center pb-8 animate-bounce">
            <div className="flex flex-col items-center gap-2">
              <span className="text-luxury-accent text-sm font-medium">Scroll Down</span>
              <svg 
                width="24" 
                height="24" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="#FF8C00" 
                strokeWidth="2"
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <path d="M12 5v14M19 12l-7 7-7-7"/>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Featured In Section */}
      <section className="py-16 bg-white border-b">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 md:px-10">
          <p className="text-center text-sm tracking-[2px] uppercase text-luxury-text-secondary mb-10 font-medium">
            Featured 
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-10 items-center opacity-60">
            {["Swimming Pool", "VIP Bar", "Spacious Car Park", "Events Center", "Supermarket", "Restaurant"].map((amenity) => (
              <div key={amenity} className="text-center text-sm text-luxury-text-secondary hover:opacity-100 transition-opacity">
                {amenity}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 md:px-10 lg:px-16">
          {/* Centered Heading */}
          <div className="mx-auto mb-12 flex flex-col items-center text-center max-w-4xl">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-playfair text-luxury-primary leading-tight mb-6">
              Welcome to a new standard of luxury and comfort
            </h2>
            <div className="w-20 h-0.5 bg-luxury-primary"></div>
          </div>

          {/* Content Grid */}
          <div className="grid items-center gap-12 md:grid-cols-2 lg:gap-16">
            {/* Left - Text Content */}
            <div className="md:pr-8 lg:pr-12">
              <p className="text-base md:text-lg text-luxury-text-secondary leading-relaxed mb-10 text-center md:text-left">
                Nhyiraba Hotel offers superior accommodations designed for comfortable and relaxed living. Experience unparalleled hospitality with our elegantly designed bedrooms and spa-inspired washrooms. Each suite features king-sized beds with premium linens, marble bathrooms with rain showers, and designer fixtures that create an atmosphere of refined elegance. We provide exceptional service and world-class amenities to ensure your stay is truly unforgettable.
              </p>
              <div className="flex justify-center md:justify-start">
                <Link href="/about">
                  <Button className="bg-luxury-accent hover:bg-luxury-accent-hover text-white px-8 py-3 font-semibold rounded-none">
                    Learn More <ChevronRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right - Video */}
            <div className="relative flex w-full justify-center">
              <video
                ref={welcomeVideoRef}
                className="h-[260px] w-full max-w-3xl object-cover shadow-lg sm:h-[320px] md:h-[420px] lg:h-[480px]"
                controls
                muted
                playsInline
                preload="metadata"
                poster="/images/hero-4.jpg"
              >
                <source src="/images/video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* Rooms Showcase */}
      <section id="rooms" className="py-20 md:py-32 bg-white">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 md:px-10 lg:px-20">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-playfair text-luxury-primary leading-tight mb-6 text-center">
            Experience a new height in Luxury.
          </h2>
          <p className="text-center text-lg text-luxury-text-secondary mb-12 max-w-2xl mx-auto">
            Indulge in meticulously curated spaces where every detail whispers elegance and sophistication.
          </p>

          {/* Rooms Grid */}
          <div className="overflow-x-auto overflow-y-hidden no-scrollbar md:overflow-visible">
            <div className="flex gap-4 scroll-smooth snap-x snap-mandatory py-2 px-4 md:px-0 md:justify-center md:flex-wrap md:snap-none">
              {featuredRooms.map((room) => (
                <div
                  key={room.id}
                  className="group relative h-[260px] w-[240px] flex-shrink-0 overflow-hidden shadow-xl transition-all duration-500 hover:shadow-2xl cursor-pointer snap-start sm:h-[280px] sm:w-[280px]"
                >
                  <Image
                    src={room.image}
                    alt={room.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>

                  {/* Content Overlay */}
                  <div className="absolute inset-0 flex flex-col justify-between p-5">
                    {/* Room Name - Top */}
                    <h3 className="text-lg font-playfair font-bold text-white tracking-tight">
                      {room.name}
                    </h3>

                    {/* Price and Button - Bottom */}
                    <div className="flex flex-col gap-3">
                      <div>
                        <p className="text-[10px] text-white/80 uppercase tracking-wider mb-1">From</p>
                        <div>
                          <span className="text-2xl font-playfair font-bold text-white">
                            ₵{room.price}
                          </span>
                          <span className="text-xs text-white/90 ml-1">/night</span>
                        </div>
                      </div>
                      <Link href="/rooms" className="w-full">
                        <Button className="w-full rounded-none bg-white px-4 py-2 text-sm font-semibold text-luxury-primary transition-all hover:bg-gray-100">
                          Book Now <ArrowRight className="ml-1 h-3 w-3" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Intro Statement with Interactive Comparison Slider */}
      <section id="experience" className="py-20 md:py-32 bg-luxury-background">
        <div className="mx-auto max-w-[1800px] px-4 sm:px-6 md:px-10 lg:px-20">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-playfair text-luxury-primary leading-tight mb-6 text-center">
            Designed to welcome, naturally stands out.
          </h2>

          {/* Interactive Image Comparison Slider */}
          <div className="w-full">
            <ImageComparisonSlider
              beforeImage="/images/hero-2.jpg"
              afterImage="/images/hero-3.jpg"
              beforeLabel="Signature Boutique Hotel Experience"
              afterLabel="Timeless Elegance"
              className="aspect-[21/9]"
            />
          </div>

          {/* Optional: Add descriptive text below slider */}
          <div className="max-w-3xl mx-auto mt-12 text-center">
            <p className="text-lg text-luxury-text-secondary leading-relaxed">
              Experience the perfect blend of modern design and classic sophistication. 
              Drag the slider to explore our signature hotel vision.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery & Testimonials Combined */}
      <section className="py-24 md:py-32 bg-gradient-to-b from-luxury-background to-white">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 md:px-10 lg:px-20">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-playfair text-luxury-primary leading-tight mb-6 text-center">
            Experiences that speak for themselves.
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Gallery - Left Side */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              <div>
                <div className="relative h-40 overflow-hidden">
                  <Image
                    src="/images/hero-1.jpg"
                    alt="Luxury Exterior"
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="text-xs text-luxury-text-secondary mt-2 text-center">Luxury Exterior</p>
              </div>
              <div>
                <div className="relative h-40 overflow-hidden">
                  <Image
                    src="/images/bar.jpg"
                    alt="Elegant Lounge"
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="text-xs text-luxury-text-secondary mt-2 text-center">Elegant Lounge</p>
              </div>
              <div>
                <div className="relative h-40 overflow-hidden">
                  <Image
                    src="/images/hero-3.jpg"
                    alt="Outdoor Lounge"
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="text-xs text-luxury-text-secondary mt-2 text-center">Outdoor Lounge</p>
              </div>
              <div>
                <div className="relative h-40 overflow-hidden">
                  <Image
                    src="/images/hero-4.jpg"
                    alt="Premium Suite"
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="text-xs text-luxury-text-secondary mt-2 text-center">Premium Suite</p>
              </div>
              <div>
                <div className="relative h-40 overflow-hidden">
                  <Image
                    src="/images/hero-5.jpg"
                    alt="Spacious Car Park"
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="text-xs text-luxury-text-secondary mt-2 text-center">Spacious Car Park</p>
              </div>
              <div>
                <div className="relative h-40 overflow-hidden">
                  <Image
                    src="/images/hero-6.jpg"
                    alt="Nighttime View"
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="text-xs text-luxury-text-secondary mt-2 text-center">Nighttime View</p>
              </div>
            </div>

            {/* Testimonial - Right Side */}
            <div className="bg-white border border-gray-200 shadow-lg p-8 md:p-10">
              <div className="mb-8">
                <div className="flex mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                <blockquote className="text-xl md:text-2xl font-playfair italic text-luxury-primary leading-relaxed mb-8">
                  "{testimonials[currentTestimonial].quote}"
                </blockquote>

                <div>
                  <p className="font-inter font-semibold text-luxury-primary mb-1">
                    {testimonials[currentTestimonial].author}
                  </p>
                  <p className="text-sm text-luxury-text-secondary">
                    {testimonials[currentTestimonial].title}
                  </p>
                </div>
              </div>

              {/* Dots Navigation */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentTestimonial
                        ? "w-8 bg-luxury-accent"
                        : "bg-gray-300"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative h-[500px] overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-1.jpg"
            alt="Hotel at night"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        <div className="relative z-10 mx-auto max-w-3xl px-4 text-center text-white sm:px-6">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-playfair font-semibold mb-6">
            Your exceptional stay awaits.
          </h2>
          <p className="text-xl font-light mb-10 opacity-95">
            Book now and experience hospitality redefined.
          </p>
          <Link href="/booking">
            <Button className="bg-luxury-accent hover:bg-luxury-accent-hover text-white px-12 py-6 text-base rounded shadow-lg hover:-translate-y-1 transition-all">
              Reserve Your Stay
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-luxury-primary text-white">
        <div className="mx-auto max-w-[1400px] px-4 py-20 text-white sm:px-6 md:px-10 lg:px-20">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Brand Column */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-5">
                <div className="relative h-12 w-12 flex-shrink-0">
                  <Image
                    src="/images/logo.jpg"
                    alt="Nhyiraba Hotel"
                    fill
                    className="object-contain"
                  />
                </div>
                <h3 className="text-2xl font-playfair font-bold tracking-wider">
                  NHYIRABA HOTEL
                </h3>
              </div>
              <p className="text-sm text-white/80 leading-relaxed max-w-md mb-6">
                Redefining luxury hospitality with spaces designed for unforgettable experiences.
              </p>
              <div className="flex gap-3">
                {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                  <button
                    key={i}
                    className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded flex items-center justify-center transition-all"
                  >
                    <Icon className="h-4 w-4" />
                  </button>
                ))}
              </div>
            </div>

            {/* Explore Column */}
            <div>
              <h4 className="text-sm font-semibold tracking-[2px] uppercase mb-6">
                Explore
              </h4>
              <ul className="space-y-3 text-sm text-white/80">
                {["Rooms & Suites", "Amenities", "Gallery"].map((link) => (
                  <li key={link}>
                    <Link href="#" className="hover:text-luxury-accent transition-colors">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Column */}
            <div>
              <h4 className="text-sm font-semibold tracking-[2px] uppercase mb-6">
                Contact
              </h4>
              <ul className="space-y-3 text-sm text-white/80">
                <li className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                  <span>Wassa Nkonya</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 flex-shrink-0" />
                  <span>+233 59 856 9016</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 flex-shrink-0" />
                  <span>Nhyirabahotel@gmail.com</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60">
            <p>© 2025 Nhyiraba Hotel. All rights reserved.</p>
            <div>
              <a 
                href="https://wa.me/233542855399" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Developed by Ecstasy Geospatial Services
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
