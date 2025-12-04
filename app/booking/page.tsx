"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { format } from "date-fns"
import { Calendar as CalendarIcon, Users, Mail, Phone, MapPin, Check, ArrowRight, Menu, X } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function BookingPage() {
  const [checkIn, setCheckIn] = useState<Date>()
  const [checkOut, setCheckOut] = useState<Date>()
  const [guests, setGuests] = useState("2")
  const [selectedRoom, setSelectedRoom] = useState("")
  const [bookingStep, setBookingStep] = useState(1) // 1: Room Selection, 2: Guest Info, 3: Confirmation
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Guest Information
  const [guestInfo, setGuestInfo] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    specialRequests: ""
  })

  const rooms = [
    {
      id: "1",
      name: "Grand Suite",
      price: 1500,
      image: "/images/1500a.jpg",
      description: "850 sq ft luxury suite with king bed and city view"
    },
    {
      id: "2",
      name: "Deluxe King Room",
      price: 500,
      image: "/images/500.jpg",
      description: "450 sq ft deluxe room with premium amenities"
    },
    {
      id: "3",
      name: "Executive Suite",
      price: 300,
      image: "/images/300a.jpg",
      description: "700 sq ft suite with work area and soaking tub"
    },
    {
      id: "4",
      name: "Family Terrace Room",
      price: 250,
      image: "/images/250a.jpg",
      description: "620 sq ft family room with private terrace"
    },
    {
      id: "5",
      name: "Garden View Room",
      price: 170,
      image: "/images/170a.jpg",
      description: "380 sq ft room with beautiful garden view"
    },
    {
      id: "6",
      name: "Business Studio",
      price: 150,
      image: "/images/150a.jpg",
      description: "340 sq ft studio perfect for business travelers"
    }
  ]

  const selectedRoomDetails = rooms.find(room => room.id === selectedRoom)

  const calculateNights = () => {
    if (checkIn && checkOut) {
      const diffTime = Math.abs(checkOut.getTime() - checkIn.getTime())
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
      return diffDays
    }
    return 0
  }

  const calculateTotal = () => {
    if (selectedRoomDetails && checkIn && checkOut) {
      const nights = calculateNights()
      return selectedRoomDetails.price * nights
    }
    return 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Generate confirmation number
    const confirmationNumber = `NH${Date.now().toString().slice(-8)}`
    
    // Prepare booking data
    const bookingData = {
      room: selectedRoomDetails,
      checkIn,
      checkOut,
      guests,
      guestInfo,
      total: calculateTotal(),
      confirmationNumber
    }

    console.log("Booking Data:", bookingData)
    
    try {
      // Send confirmation email
      if (selectedRoomDetails && checkIn && checkOut) {
        const emailFormData = new FormData()
        emailFormData.append('confirmationNumber', confirmationNumber)
        emailFormData.append('firstName', guestInfo.firstName)
        emailFormData.append('lastName', guestInfo.lastName)
        emailFormData.append('email', guestInfo.email)
        emailFormData.append('phone', guestInfo.phone)
        emailFormData.append('checkIn', checkIn.toLocaleDateString())
        emailFormData.append('checkOut', checkOut.toLocaleDateString())
        emailFormData.append('roomName', selectedRoomDetails.name)
        emailFormData.append('guests', guests)
        emailFormData.append('rooms', '1')
        emailFormData.append('totalAmount', calculateTotal().toString())
        emailFormData.append('paymentMethod', 'Pay on Arrival')
        emailFormData.append('specialRequests', guestInfo.specialRequests || '')

        // Send email (non-blocking, log errors but don't stop booking)
        fetch('/api/send-booking-email', {
          method: 'POST',
          body: emailFormData
        }).then(res => res.json()).then(data => {
          console.log('Email API response:', data)
        }).catch(err => {
          console.error('Email sending failed:', err)
        })

        // Send welcome SMS (non-blocking)
        fetch('/api/send-booking-sms', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            phone: guestInfo.phone,
            firstName: guestInfo.firstName,
            confirmationNumber: confirmationNumber,
            checkIn: checkIn.toLocaleDateString(),
            roomName: selectedRoomDetails.name,
          })
        }).then(res => res.json()).then(data => {
          console.log('SMS API response:', data)
        }).catch(err => {
          console.error('SMS sending failed:', err)
        })
      }
    } catch (error) {
      console.error('Error sending notifications:', error)
    }
    
    // Move to confirmation step
    setBookingStep(3)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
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
              <span className="text-xl font-semibold tracking-wider text-luxury-primary">
                NHYIRABA HOTEL
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              <Link href="/rooms" className="text-sm font-medium transition-colors hover:text-luxury-accent text-luxury-primary">
                Rooms
              </Link>
              <Link href="/about" className="text-sm font-medium transition-colors hover:text-luxury-accent text-luxury-primary">
                About
              </Link>
              <Link href="/contact" className="text-sm font-medium transition-colors hover:text-luxury-accent text-luxury-primary">
                Contact
              </Link>
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <Link href="/booking">
                <Button className="bg-luxury-accent hover:bg-luxury-accent-hover text-white px-8 py-3 rounded shadow-lg">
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
                <X className="text-luxury-primary" />
              ) : (
                <Menu className="text-luxury-primary" />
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
            </div>
          </div>
        )}
      </header>

      {/* Header */}
      <div className="bg-luxury-primary text-white py-12">
        <div className="max-w-[1400px] mx-auto px-8">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold mb-4">Book Your Stay</h1>
          <p className="text-lg text-white/90">Experience luxury and comfort at Nhyiraba Hotel</p>
        </div>
      </div>

      {/* Progress Indicator */}
      <div className="bg-white border-b">
        <div className="max-w-[1400px] mx-auto px-8 py-6">
          <div className="flex items-center justify-center gap-4">
            <div className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${bookingStep >= 1 ? 'bg-luxury-accent text-white' : 'bg-gray-200'}`}>
                {bookingStep > 1 ? <Check className="h-5 w-5" /> : "1"}
              </div>
              <span className="ml-2 text-sm font-medium">Select Room</span>
            </div>
            <div className="w-16 h-0.5 bg-gray-300"></div>
            <div className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${bookingStep >= 2 ? 'bg-luxury-accent text-white' : 'bg-gray-200'}`}>
                {bookingStep > 2 ? <Check className="h-5 w-5" /> : "2"}
              </div>
              <span className="ml-2 text-sm font-medium">Guest Details</span>
            </div>
            <div className="w-16 h-0.5 bg-gray-300"></div>
            <div className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${bookingStep >= 3 ? 'bg-luxury-accent text-white' : 'bg-gray-200'}`}>
                3
              </div>
              <span className="ml-2 text-sm font-medium">Confirmation</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {bookingStep === 1 && (
              <div>
                <h2 className="text-3xl font-playfair font-bold text-luxury-primary mb-6">Select Your Room & Dates</h2>
                
                {/* Date Selection */}
                <Card className="mb-8">
                  <CardContent className="p-6">
                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <Label>Check-in Date</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button variant="outline" className="w-full justify-start text-left font-normal mt-2">
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {checkIn ? format(checkIn, "PPP") : "Select date"}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0">
                            <Calendar mode="single" selected={checkIn} onSelect={setCheckIn} initialFocus />
                          </PopoverContent>
                        </Popover>
                      </div>
                      <div>
                        <Label>Check-out Date</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button variant="outline" className="w-full justify-start text-left font-normal mt-2">
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {checkOut ? format(checkOut, "PPP") : "Select date"}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0">
                            <Calendar mode="single" selected={checkOut} onSelect={setCheckOut} initialFocus />
                          </PopoverContent>
                        </Popover>
                      </div>
                      <div>
                        <Label>Guests</Label>
                        <Select value={guests} onValueChange={setGuests}>
                          <SelectTrigger className="mt-2">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">1 Guest</SelectItem>
                            <SelectItem value="2">2 Guests</SelectItem>
                            <SelectItem value="3">3 Guests</SelectItem>
                            <SelectItem value="4">4 Guests</SelectItem>
                            <SelectItem value="5">5+ Guests</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Room Selection */}
                <div className="space-y-4">
                  {rooms.map((room) => (
                    <Card
                      key={room.id}
                      className={`cursor-pointer transition-all ${selectedRoom === room.id ? 'ring-2 ring-luxury-accent' : ''}`}
                      onClick={() => setSelectedRoom(room.id)}
                    >
                      <CardContent className="p-0 flex gap-4">
                        <div className="relative w-48 h-32">
                          <Image src={room.image} alt={room.name} fill className="object-cover" />
                        </div>
                        <div className="flex-1 p-4 flex justify-between items-center">
                          <div>
                            <h3 className="text-xl font-playfair font-bold text-luxury-primary">{room.name}</h3>
                            <p className="text-sm text-gray-600 mt-1">{room.description}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-playfair font-bold text-luxury-accent">₵{room.price}</p>
                            <p className="text-sm text-gray-600">/night</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <Button 
                  className="w-full mt-8 bg-luxury-accent hover:bg-luxury-accent-hover text-white py-6"
                  onClick={() => setBookingStep(2)}
                  disabled={!selectedRoom || !checkIn || !checkOut}
                >
                  Continue to Guest Details <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            )}

            {bookingStep === 2 && (
              <div>
                <h2 className="text-3xl font-playfair font-bold text-luxury-primary mb-6">Guest Information</h2>
                
                <Card>
                  <CardContent className="p-6">
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="firstName">First Name *</Label>
                          <Input
                            id="firstName"
                            required
                            value={guestInfo.firstName}
                            onChange={(e) => setGuestInfo({...guestInfo, firstName: e.target.value})}
                            className="mt-2"
                          />
                        </div>
                        <div>
                          <Label htmlFor="lastName">Last Name *</Label>
                          <Input
                            id="lastName"
                            required
                            value={guestInfo.lastName}
                            onChange={(e) => setGuestInfo({...guestInfo, lastName: e.target.value})}
                            className="mt-2"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="email">Email Address *</Label>
                        <div className="relative mt-2">
                          <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                          <Input
                            id="email"
                            type="email"
                            required
                            value={guestInfo.email}
                            onChange={(e) => setGuestInfo({...guestInfo, email: e.target.value})}
                            className="pl-10"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="phone">Phone Number *</Label>
                        <div className="relative mt-2">
                          <Phone className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                          <Input
                            id="phone"
                            type="tel"
                            required
                            value={guestInfo.phone}
                            onChange={(e) => setGuestInfo({...guestInfo, phone: e.target.value})}
                            className="pl-10"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="address">Address</Label>
                        <div className="relative mt-2">
                          <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                          <Input
                            id="address"
                            value={guestInfo.address}
                            onChange={(e) => setGuestInfo({...guestInfo, address: e.target.value})}
                            className="pl-10"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="requests">Special Requests</Label>
                        <Textarea
                          id="requests"
                          value={guestInfo.specialRequests}
                          onChange={(e) => setGuestInfo({...guestInfo, specialRequests: e.target.value})}
                          className="mt-2"
                          rows={4}
                          placeholder="Any special requests or requirements?"
                        />
                      </div>

                      <div className="flex gap-4 pt-4">
                        <Button
                          type="button"
                          variant="outline"
                          className="flex-1"
                          onClick={() => setBookingStep(1)}
                        >
                          Back
                        </Button>
                        <Button type="submit" className="flex-1 bg-luxury-accent hover:bg-luxury-accent-hover text-white">
                          Complete Booking <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                      </div>
                    </form>
                  </CardContent>
                </Card>
              </div>
            )}

            {bookingStep === 3 && (
              <div>
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check className="h-10 w-10 text-green-600" />
                  </div>
                  <h2 className="text-3xl font-playfair font-bold text-luxury-primary mb-4">Booking Confirmed!</h2>
                  <p className="text-lg text-gray-600 mb-8">Thank you for choosing Nhyiraba Hotel. We've sent a confirmation email to {guestInfo.email}</p>
                  
                  <Card className="text-left mb-8">
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold mb-4">Booking Details</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Booking Reference:</span>
                          <span className="font-semibold">NH{Date.now().toString().slice(-8)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Guest Name:</span>
                          <span className="font-semibold">{guestInfo.firstName} {guestInfo.lastName}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Room:</span>
                          <span className="font-semibold">{selectedRoomDetails?.name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Check-in:</span>
                          <span className="font-semibold">{checkIn && format(checkIn, "PPP")}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Check-out:</span>
                          <span className="font-semibold">{checkOut && format(checkOut, "PPP")}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Guests:</span>
                          <span className="font-semibold">{guests} {parseInt(guests) > 1 ? 'Guests' : 'Guest'}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <div className="flex justify-center">
                    <Link href="/">
                      <Button variant="outline">Return Home</Button>
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar - Booking Summary */}
          {bookingStep < 3 && (
            <div className="lg:col-span-1">
              <Card className="sticky top-8">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">Booking Summary</h3>
                  
                  {selectedRoomDetails && (
                    <div className="space-y-4">
                      <div className="relative h-40 rounded overflow-hidden">
                        <Image src={selectedRoomDetails.image} alt={selectedRoomDetails.name} fill className="object-cover" />
                      </div>
                      
                      <div>
                        <h4 className="font-bold text-lg">{selectedRoomDetails.name}</h4>
                        <p className="text-sm text-gray-600 mt-1">{selectedRoomDetails.description}</p>
                      </div>

                      <div className="border-t pt-4 space-y-2">
                        {checkIn && checkOut && (
                          <>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Check-in:</span>
                              <span className="font-medium">{format(checkIn, "MMM dd, yyyy")}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Check-out:</span>
                              <span className="font-medium">{format(checkOut, "MMM dd, yyyy")}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Guests:</span>
                              <span className="font-medium">{guests}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Nights:</span>
                              <span className="font-medium">{calculateNights()}</span>
                            </div>
                          </>
                        )}
                      </div>

                      {checkIn && checkOut && (
                        <div className="border-t pt-4">
                          <div className="flex justify-between mb-2">
                            <span>₵{selectedRoomDetails.price} × {calculateNights()} nights</span>
                            <span>₵{calculateTotal()}</span>
                          </div>
                          <div className="flex justify-between text-xl font-bold text-luxury-accent border-t pt-2 mt-2">
                            <span>Total</span>
                            <span>₵{calculateTotal()}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {!selectedRoomDetails && (
                    <div className="text-center py-8 text-gray-500">
                      <p>Select a room to see booking summary</p>
                    </div>
                  )}

                  <div className="mt-6 p-4 bg-blue-50 rounded">
                    <p className="text-sm text-blue-900">
                      <strong>Free Cancellation</strong> up to 24 hours before check-in
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
