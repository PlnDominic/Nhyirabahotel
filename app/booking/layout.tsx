import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Book Your Stay at Nhyiraba Hotel Bibiani | Online Reservations & Best Rates",
  description: "Book your luxury accommodation at Nhyiraba Hotel Bibiani. Secure online reservations, instant confirmation, and best rate guarantee. Choose from Standard, Deluxe, and Executive rooms in Bibiani, Ghana.",
  keywords: [
    "book Nhyiraba Hotel",
    "Hotels in Bibiani",
    "hotel reservations Bibiani",
    "online booking Bibiani",
    "hotel booking Ghana",
    "Nhyiraba Hotel rates",
    "luxury hotel booking Bibiani",
    "accommodation booking Bibiani",
    "Western North Region hotel booking",
    "instant confirmation hotel Bibiani",
    "secure hotel booking",
    "best rates Nhyiraba Hotel",
    "room reservation Bibiani"
  ],
  openGraph: {
    title: "Book Your Stay at Nhyiraba Hotel Bibiani | Best Rates Guaranteed",
    description: "Best Hotel in Bibiani. Secure online reservations with instant confirmation and best rate guarantee.",
    images: [
      {
        url: "https://nhyirabahotel.com/images/1500a.jpg",
        width: 1200,
        height: 630,
        alt: "Book Your Stay at Nhyiraba Hotel Bibiani"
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