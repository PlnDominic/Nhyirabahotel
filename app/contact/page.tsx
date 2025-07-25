"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from "lucide-react"
import Link from "next/link"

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
      details: ["Bibiani - Lineso Barrier, Behind Engen Filling Station"],
    },
    {
      icon: Phone,
      title: "Phone",
      details: ["0207687679", "0500079786", "0500079785"],
    },
    {
      icon: Mail,
      title: "Email",
      details: ["info@jokranhotel.com", "reservations@jokranhotel.com"],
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
      <nav className="bg-white shadow-sm border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="text-2xl font-bold">
              <span className="text-success-600">JOKRAN</span> <span className="text-error-600">HOTEL</span>
            </Link>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/rooms" className="text-neutral-700 hover:text-chocolate-800 transition-colors">
                Rooms
              </Link>
              <Link href="/about" className="text-neutral-700 hover:text-chocolate-800 transition-colors">
                About
              </Link>
              <Link href="/contact" className="text-chocolate-800 font-medium">
                Contact
              </Link>
            </div>
            <Link href="/booking">
              <Button className="bg-chocolate-800 hover:bg-chocolate-900 text-white">Book Now</Button>
            </Link>
          </div>
        </div>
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
            <div className="relative h-96 lg:h-full rounded-xl overflow-hidden shadow-xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.8267842159!2d-2.2872296!3d6.460804799999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMjcnMzguOSJOIDLCsDE3JzA2LjEiVw!5e0!3m2!1sen!2sus!4v1234567890123"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-xl"
              ></iframe>
            </div>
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
    </div>
  )
}
