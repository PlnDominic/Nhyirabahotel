import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Contact Nhyiraba Hotel Bibiani | Phone, Email & Location Details",
  description: "Contact Nhyiraba Hotel in Bibiani for reservations, inquiries, and customer service. Call us at 0598569016, email nhyirabahotel@gmail.com, or visit us at Bibiani-Lineso Barrier. 24/7 support available.",
  keywords: [
    "contact Nhyiraba Hotel",
    "Nhyiraba Hotel phone number",
    "hotel reservations Bibiani",
    "Nhyiraba Hotel address",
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
    title: "Contact Nhyiraba Hotel Bibiani | Get in Touch Today",
    description: "Contact Nhyiraba Hotel for reservations and inquiries. Phone: 0598569016, Email: nhyirabahotel@gmail.com. Located in Bibiani-Lineso Barrier, Ghana.",
    images: [
      {
        url: "https://nhyirabahotel.com/images/hero-3.jpg",
        width: 1200,
        height: 630,
        alt: "Contact Nhyiraba Hotel - Located in Bibiani, Ghana"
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