import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Contact Jokran Hotel Bibiani | Phone, Email & Location Details",
  description: "Contact Jokran Hotel in Bibiani for reservations, inquiries, and customer service. Call us at 0207687679, email info@jokranhotel.com, or visit us at Bibiani-Lineso Barrier. 24/7 support available.",
  keywords: [
    "contact Jokran Hotel",
    "Jokran Hotel phone number",
    "hotel reservations Bibiani",
    "Jokran Hotel address",
    "hotel customer service Bibiani",
    "hotel inquiries Bibiani",
    "Bibiani hotel contact",
    "hotel location Bibiani",
    "Western North Region hotel contact",
    "Ghana hotel contact information",
    "hotel booking phone Bibiani",
    "hotel support Bibiani"
  ],
  openGraph: {
    title: "Contact Jokran Hotel Bibiani | Get in Touch Today",
    description: "Contact Jokran Hotel for reservations and inquiries. Phone: 0207687679, Email: info@jokranhotel.com. Located in Bibiani-Lineso Barrier, Ghana.",
    images: [
      {
        url: "/images/hero-3.jpg",
        width: 1200,
        height: 630,
        alt: "Contact Jokran Hotel - Located in Bibiani, Ghana"
      }
    ]
  }
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
} 