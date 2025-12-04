import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "About Nhyiraba Hotel | Premier Hospitality in Bibiani, Western North Region Ghana",
  description: "Learn about Nhyiraba Hotel, the leading luxury accommodation in Bibiani. Discover our commitment to exceptional service, modern facilities, and award-winning hospitality in the heart of Western North Region, Ghana.",
  keywords: [
    "about Nhyiraba Hotel",
    "hotel history Bibiani",
    "luxury hospitality Bibiani",
    "hotel management Bibiani",
    "Western North Region tourism",
    "Ghana hospitality industry",
    "hotel services Bibiani",
    "accommodation excellence Bibiani",
    "hotel awards Ghana",
    "hospitality careers Bibiani",
    "hotel mission vision",
    "sustainable tourism Ghana"
  ],
  openGraph: {
    title: "About Nhyiraba Hotel | Premier Hospitality in Bibiani, Ghana",
    description: "Learn about Nhyiraba Hotel, the leading luxury accommodation in Bibiani. Discover our commitment to exceptional service and award-winning hospitality.",
    images: [
      {
        url: "https://nhyirabahotel.com/images/hero-4.jpg",
        width: 1200,
        height: 630,
        alt: "About Nhyiraba Hotel - Premier Hospitality in Bibiani"
      }
    ]
  }
}

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
} 