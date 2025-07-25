import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Book Your Stay at Jokran Hotel Bibiani | Online Reservations & Best Rates",
  description: "Book your luxury accommodation at Jokran Hotel Bibiani. Secure online reservations, instant confirmation, and best rate guarantee. Choose from Standard, Deluxe, and Executive rooms in Bibiani, Ghana.",
  keywords: [
    "book Jokran Hotel",
    "Hotels in Bibiani",
    "hotel reservations Bibiani",
    "online booking Bibiani",
    "hotel booking Ghana",
    "Jokran Hotel rates",
    "luxury hotel booking Bibiani",
    "accommodation booking Bibiani",
    "Western North Region hotel booking",
    "instant confirmation hotel Bibiani",
    "secure hotel booking",
    "best rates Jokran Hotel",
    "room reservation Bibiani"
  ],
  openGraph: {
    title: "Book Your Stay at Jokran Hotel Bibiani | Best Rates Guaranteed",
    description: "Best Hotel in Bibiani. Secure online reservations with instant confirmation and best rate guarantee.",
    images: [
      {
        url: "/images/room-1.jpg",
        width: 1200,
        height: 630,
        alt: "Book Your Stay at Jokran Hotel Bibiani"
      }
    ]
  }
}

export default function BookingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
} 