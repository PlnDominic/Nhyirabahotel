import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Users, Award, Clock, Heart, Shield, Leaf, Coffee } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function AboutPage() {
  const stats = [
    { icon: Users, number: "500+", label: "Happy Guests" },
    { icon: Award, number: "15", label: "Awards Won" },
    { icon: Clock, number: "24/7", label: "Service" },
    { icon: Star, number: "4.9", label: "Rating" },
  ]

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

  const team = [
    {
      name: "Sarah Johnson",
      role: "General Manager",
      image: "/placeholder.svg?height=300&width=300",
      description: "With over 15 years in hospitality, Sarah ensures every guest receives world-class service.",
    },
    {
      name: "Michael Chen",
      role: "Head Chef",
      image: "/placeholder.svg?height=300&width=300",
      description: "Award-winning chef bringing innovative culinary experiences to our restaurant.",
    },
    {
      name: "Emily Davis",
      role: "Guest Relations Director",
      image: "/placeholder.svg?height=300&width=300",
      description: "Emily specializes in creating memorable experiences and exceeding guest expectations.",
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
              <Link href="/about" className="text-chocolate-800 font-medium">
                About
              </Link>
              <Link href="/contact" className="text-neutral-700 hover:text-chocolate-800 transition-colors">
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
      <section className="relative h-96 bg-chocolate-900 overflow-hidden">
        <Image src="/images/hero-1.jpg" alt="About Jokran Hotel" fill className="object-cover opacity-50" />
        <div className="absolute inset-0 bg-chocolate-900/60"></div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl font-bold text-white mb-4">About Jokran Hotel</h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Discover the story behind our commitment to luxury, service, and creating unforgettable experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="bg-chocolate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="h-8 w-8 text-chocolate-800" />
                </div>
                <div className="text-3xl font-bold text-chocolate-900 mb-2">{stat.number}</div>
                <div className="text-neutral-600">{stat.label}</div>
              </div>
            ))}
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
                  Founded in 2010, Jokran Hotel began as a vision to create a hospitality experience that seamlessly
                  blends modern luxury with warm, personalized service. Our founders, passionate about travel and
                  hospitality, wanted to create a place where every guest feels like family.
                </p>
                <p>
                  Over the years, we've grown from a boutique hotel to a renowned destination, but our core values
                  remain unchanged. We believe that true luxury lies not just in beautiful spaces and premium amenities,
                  but in the genuine care and attention we provide to each and every guest.
                </p>
                <p>
                  Today, Jokran Hotel stands as a testament to our commitment to excellence, having welcomed thousands
                  of guests from around the world and earned numerous awards for our service and hospitality.
                </p>
              </div>
            </div>
            <div className="relative h-96 rounded-xl overflow-hidden shadow-xl">
              <Image src="/images/hero-2.jpg" alt="Jokran Hotel History" fill className="object-cover" />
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

      {/* Our Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-chocolate-900 mb-4">Meet Our Team</h2>
            <p className="text-lg text-neutral-600">The passionate professionals behind your exceptional experience</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member) => (
              <Card key={member.name} className="overflow-hidden border-0 shadow-lg bg-white">
                <div className="relative h-64">
                  <Image src={member.image || "/placeholder.svg"} alt={member.name} fill className="object-cover" />
                </div>
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-semibold text-chocolate-900 mb-1">{member.name}</h3>
                  <Badge className="bg-chocolate-100 text-chocolate-800 mb-3">{member.role}</Badge>
                  <p className="text-neutral-600 text-sm leading-relaxed">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-chocolate-900 mb-4">Awards & Recognition</h2>
            <p className="text-lg text-neutral-600">Honored to be recognized for our commitment to excellence</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center p-8 border-0 shadow-lg bg-white">
              <div className="text-4xl mb-4">🏆</div>
              <h3 className="text-xl font-semibold text-chocolate-900 mb-2">Best Luxury Hotel 2023</h3>
              <p className="text-neutral-600">Hospitality Excellence Awards</p>
            </Card>
            <Card className="text-center p-8 border-0 shadow-lg bg-white">
              <div className="text-4xl mb-4">⭐</div>
              <h3 className="text-xl font-semibold text-chocolate-900 mb-2">5-Star Rating</h3>
              <p className="text-neutral-600">Travel Excellence Council</p>
            </Card>
            <Card className="text-center p-8 border-0 shadow-lg bg-white">
              <div className="text-4xl mb-4">🌿</div>
              <h3 className="text-xl font-semibold text-chocolate-900 mb-2">Green Hotel Certification</h3>
              <p className="text-neutral-600">Sustainable Tourism Board</p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-chocolate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Experience the Jokran Difference</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied guests who have made Jokran Hotel their home away from home.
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
    </div>
  )
}
