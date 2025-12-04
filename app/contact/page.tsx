"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, Facebook, Instagram, Twitter, Linkedin } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { TopNav } from "@/components/TopNav"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    inquiryType: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSubmitting(false)
    setIsSubmitted(true)

    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
        inquiryType: "",
      })
    }, 3000)
  }

  const contactInfo = [
    {
      icon: MapPin,
      title: "Address",
      details: ["Wassa Nkonya, Central Region, Ghana", "GPS: 5.93644, -1.91930"],
    },
    {
      icon: Phone,
      title: "Phone",
      details: ["+233 59 856 9016"],
    },
    {
      icon: Mail,
      title: "Email",
      details: ["Nhyirabahotel@gmail.com"],
    },
    {
      icon: Clock,
      title: "Hours",
      details: ["24/7 Front Desk", "Concierge: 6 AM - 11 PM"],
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <TopNav active="contact" />
      </nav>

      {/* Hero Section */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-chocolate-900 mb-4">Contact Us</h1>
          <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
            We're here to help make your stay exceptional. Get in touch with our friendly team.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info) => (
              <Card key={info.title} className="text-center p-6 border-0 shadow-lg bg-white">
                <div className="bg-chocolate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <info.icon className="h-8 w-8 text-chocolate-800" />
                </div>
                <h3 className="text-xl font-semibold text-chocolate-900 mb-3">{info.title}</h3>
                <div className="space-y-1">
                  {info.details.map((detail, index) => (
                    <p key={index} className="text-neutral-600 text-sm">
                      {detail}
                    </p>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="border-0 shadow-xl bg-white">
              <CardHeader>
                <CardTitle className="text-2xl text-chocolate-900 flex items-center">
                  <MessageCircle className="h-6 w-6 mr-2" />
                  Send us a Message
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isSubmitted ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Send className="h-8 w-8 text-success-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-success-600 mb-2">Message Sent!</h3>
                    <p className="text-neutral-600">Thank you for contacting us. We'll get back to you soon.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                          className="focus:ring-chocolate-600"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                          className="focus:ring-chocolate-600"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                          className="focus:ring-chocolate-600"
                        />
                      </div>
                      <div>
                        <Label htmlFor="inquiryType">Inquiry Type</Label>
                        <Select
                          value={formData.inquiryType}
                          onValueChange={(value) => setFormData((prev) => ({ ...prev, inquiryType: value }))}
                        >
                          <SelectTrigger className="focus:ring-chocolate-600">
                            <SelectValue placeholder="Select inquiry type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="reservation">Reservation</SelectItem>
                            <SelectItem value="event">Event Planning</SelectItem>
                            <SelectItem value="complaint">Complaint</SelectItem>
                            <SelectItem value="compliment">Compliment</SelectItem>
                            <SelectItem value="general">General Inquiry</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="subject">Subject *</Label>
                      <Input
                        id="subject"
                        value={formData.subject}
                        onChange={(e) => setFormData((prev) => ({ ...prev, subject: e.target.value }))}
                        className="focus:ring-chocolate-600"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                        className="focus:ring-chocolate-600"
                        placeholder="Tell us how we can help you..."
                        required
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-chocolate-800 hover:bg-chocolate-900 text-white"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4 mr-2" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>

            {/* Map */}
            <div className="relative h-96 lg:h-full overflow-hidden shadow-xl">
              <Card className="h-full border-0 shadow-none">
                <CardContent className="p-0 h-full">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3927.5713546935183!2d-1.9193011116415262!3d5.936443753859656!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNS45MzY0NDM3NTM4NTk2NTYgLTIuMDE5MzAxMTExNjQxNTI2Mg!5e0!3m2!1sen!2sgh!4v1730236800000"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Nhyiraba Hotel Location"
                  ></iframe>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-[2fr_1fr] items-center">
          <div>
            <span className="text-sm font-semibold tracking-[3px] uppercase text-luxury-accent">Visit Wassa Nkonya</span>
            <h2 className="text-4xl font-bold text-chocolate-900 mt-3 mb-4">Your gateway to Central Region landmarks</h2>
            <p className="text-neutral-600 leading-relaxed mb-6">
              Nhyiraba Hotel is nestled in Wassa Nkonya, Central Region, a short drive from Perseus Mining in Ayamfuri and
              the western corridor connecting Tarkwa, Bogoso, and Prestea. Our location makes it effortless to explore the
              broader mining belt while enjoying luxury hospitality.
            </p>
            <div className="grid gap-4 sm:grid-cols-2 text-neutral-700">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-luxury-accent mt-1" />
                <div>
                  <p className="font-semibold">Physical Address</p>
                  <p>Wassa Nkonya, Central Region, near Perseus Mining Ayamfuri operations</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-luxury-accent mt-1" />
                <div>
                  <p className="font-semibold">Front Desk</p>
                  <p>Call +233 59 856 9016 or WhatsApp +233 54 285 5399</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-luxury-accent mt-1" />
                <div>
                  <p className="font-semibold">Reservations</p>
                  <p>nhyirabahotel@gmail.com</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-luxury-accent mt-1" />
                <div>
                  <p className="font-semibold">Check-in / Check-out</p>
                  <p>Check-in 3:00 PM · Check-out 11:00 AM</p>
                </div>
              </div>
            </div>
          </div>
          <div className="p-8 bg-neutral-50 rounded-2xl shadow-lg border border-neutral-100">
            <h3 className="text-lg font-semibold text-chocolate-900 mb-2">Driving Directions</h3>
            <p className="text-sm text-neutral-600 mb-4">
              Navigate with Google Maps to reach Nhyiraba Hotel in Wassa Nkonya with ease.
            </p>
            <Button asChild className="w-full bg-luxury-accent hover:bg-luxury-accent-hover text-white">
              <Link
                href="https://www.google.com/maps/dir/?api=1&destination=5.936443753859656,-1.9193011116415262"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Google Maps
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-chocolate-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-neutral-600">Quick answers to common questions</p>
          </div>
          <div className="space-y-6">
            {[
              {
                question: "What are your check-in and check-out times?",
                answer:
                  "Check-in is at 3:00 PM and check-out is at 11:00 AM. Early check-in and late check-out may be available upon request.",
              },
              {
                question: "Do you offer airport transportation?",
                answer:
                  "Yes, we provide complimentary airport shuttle service. Please contact us 24 hours in advance to arrange pickup.",
              },
              {
                question: "Is parking available?",
                answer: "We offer complimentary valet parking for all hotel guests. Self-parking is also available.",
              },
              {
                question: "Do you allow pets?",
                answer:
                  "We welcome well-behaved pets with advance notice. A pet fee may apply. Please contact us for our pet policy details.",
              },
              {
                question: "What dining options are available?",
                answer:
                  "We have an on-site restaurant serving breakfast, lunch, and dinner, plus 24/7 room service and a lobby bar.",
              },
            ].map((faq, index) => (
              <Card key={index} className="border-0 shadow-md bg-white">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-chocolate-900 mb-2">{faq.question}</h3>
                  <p className="text-neutral-600">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-luxury-primary text-white">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 lg:px-20 py-20">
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
