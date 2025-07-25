import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Hotel Rooms & Accommodation | Jokran Hotel Bibiani - Best Rates Guaranteed",
  description: "Explore our luxury hotel rooms in Bibiani. Standard, Deluxe, and Executive Suites with modern amenities, air conditioning, and premium service. Book now for best rates at Jokran Hotel.",
  keywords: [
    "hotel rooms Bibiani",
    "accommodation Bibiani", 
    "luxury rooms Bibiani",
    "Jokran Hotel rooms",
    "hotel booking Bibiani",
    "standard rooms Bibiani",
    "deluxe rooms Bibiani",
    "executive suite Bibiani",
    "Western North Region hotels",
    "Ghana hotel rooms",
    "affordable hotel Bibiani",
    "air conditioned rooms Bibiani"
  ],
  openGraph: {
    title: "Hotel Rooms & Accommodation | Jokran Hotel Bibiani",
    description: "Explore our luxury hotel rooms in Bibiani. Standard, Deluxe, and Executive Suites with modern amenities and premium service.",
    images: [
      {
        url: "/images/room-1.jpg",
        width: 1200,
        height: 630,
        alt: "Deluxe Room at Jokran Hotel Bibiani"
      }
    ]
  }
}

export default function RoomsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
} 