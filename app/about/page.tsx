import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Heart, Shield, Leaf, Coffee, Facebook, Instagram, Twitter, Linkedin, MapPin, Phone, Mail } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { TopNav } from "@/components/TopNav"

export default function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: "Exceptional Service",
      description: "We go above and beyond to ensure every guest feels valued and cared for throughout their stay.",
    },
    {
      icon: Shield,
      title: "Trust & Safety",
      description: "Your safety and security are our top priorities, with 24/7 monitoring and professional staff.",
    },
    {
      icon: Leaf,
      title: "Sustainability",
      description: "We're committed to eco-friendly practices and reducing our environmental footprint.",
    },
    {
      icon: Coffee,
      title: "Local Experience",
      description: "We help you discover the best of our city with insider knowledge and personalized recommendations.",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <TopNav active="about" />
      </nav>

      {/* Hero Section */}
      <section className="relative h-96 bg-chocolate-900 overflow-hidden">
        <Image src="/images/hero-1.jpg" alt="About Nhyiraba Hotel" fill className="object-cover opacity-50" />
        <div className="absolute inset-0 bg-chocolate-900/60"></div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl font-bold text-white mb-4">About Nhyiraba Hotel</h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Discover the story behind our commitment to luxury, service, and creating unforgettable experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-chocolate-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-neutral-600 leading-relaxed">
                <p>
                  Founded in 2022, Nhyiraba Hotel began as a vision to create a hospitality experience that seamlessly
                  blends modern luxury with warm, personalized service. Our founders, passionate about travel and
                  hospitality, wanted to create a place where every guest feels like family.
                </p>
                <p>
                  Over the years, we've grown from a boutique hotel to a renowned destination, but our core values
                  remain unchanged. We believe that true luxury lies not just in beautiful spaces and premium amenities,
                  but in the genuine care and attention we provide to each and every guest.
                </p>
                <p>
                  Today, Nhyiraba Hotel stands as a testament to our commitment to excellence, having welcomed thousands
                  of guests from around the world and earned numerous awards for our service and hospitality.
                </p>
              </div>
            </div>
            <div className="relative h-96 overflow-hidden shadow-xl">
              <Image src="/images/hero-2.jpg" alt="Nhyiraba Hotel History" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-chocolate-900 mb-4">Our Values</h2>
            <p className="text-lg text-neutral-600">The principles that guide everything we do</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <Card key={value.title} className="text-center p-6 border-0 shadow-lg bg-white">
                <div className="bg-chocolate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-8 w-8 text-chocolate-800" />
                </div>
                <h3 className="text-xl font-semibold text-chocolate-900 mb-3">{value.title}</h3>
                <p className="text-neutral-600 text-sm leading-relaxed">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-chocolate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Experience the Nhyiraba Difference</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied guests who have made Nhyiraba Hotel their home away from home.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/booking">
              <Button size="lg" className="bg-white text-chocolate-900 hover:bg-neutral-100">
                Book Your Stay
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 bg-transparent">
                Contact Us
              </Button>
            </Link>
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
