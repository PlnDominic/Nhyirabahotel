import type { Metadata } from 'next'
import Script from 'next/script'
import './globals.css'

const siteUrl = 'https://nhyirabahotel.com'
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Nhyiraba Hotel | Luxury Hotel in Wassa Nkonya, Ghana',
    template: '%s | Nhyiraba Hotel Wassa Nkonya',
  },
  description:
    'Experience Nhyiraba Hotel in Wassa Nkonya, Central Region, Ghana. Enjoy luxurious rooms, outstanding service, on-site dining, conference facilities, and easy access to the western corridor.',
  keywords: [
    'Nhyiraba Hotel',
    'Wassa Nkonya hotels',
    'Central Region accommodation',
    'luxury hotel Ghana',
    'hotel bookings Central Region',
    'business hotel Central Region',
    'event venue Central Region',
    'Ghana hospitality',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: siteUrl,
    title: 'Nhyiraba Hotel | Luxury Hotel in Wassa Nkonya, Ghana',
    description:
      "Stay at Nhyiraba Hotel in Wassa Nkonya for premium rooms, bespoke hospitality, fine dining, and modern amenities along Ghana's western corridor.",
    siteName: 'Nhyiraba Hotel',
    images: [
      {
        url: `${siteUrl}/images/hero-2.jpg`,
        width: 1200,
        height: 630,
        alt: 'Elegant lobby of Nhyiraba Hotel in Wassa Nkonya, Ghana',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nhyiraba Hotel | Luxury Hotel in Wassa Nkonya, Ghana',
    description:
      "Discover Nhyiraba Hotel in Wassa Nkonya for luxury stays, business travel, and events in Ghana's Central Region.",
    images: [`${siteUrl}/images/hero-2.jpg`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  other: {
    'geo.region': 'GH-CP',
    'geo.placename': 'Wassa Nkonya',
    'geo.position': '5.936443753859656;-1.9193011116415262',
    ICBM: '5.936443753859656, -1.9193011116415262',
    'format-detection': 'telephone=no,address=no,email=no',
  },
}

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Hotel',
  name: 'Nhyiraba Hotel',
  url: siteUrl,
  image: [`${siteUrl}/images/hero-1.jpg`, `${siteUrl}/images/hero-2.jpg`],
  telephone: '+233598569016',
  priceRange: 'GHS 150 - GHS 1500',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Wassa Nkonya, Central Region',
    addressLocality: 'Wassa Nkonya',
    addressRegion: 'Central Region',
    postalCode: '00233',
    addressCountry: 'GH',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 5.936443753859656,
    longitude: -1.9193011116415262,
  },
  hasMap: 'https://maps.google.com/?q=5.936443753859656,-1.9193011116415262',
  areaServed: {
    '@type': 'Town',
    name: 'Wassa Nkonya',
    address: {
      '@type': 'PostalAddress',
      addressRegion: 'Central Region',
      addressCountry: 'GH',
    },
  },
  checkinTime: '15:00',
  checkoutTime: '11:00',
  amenityFeature: [
    {
      '@type': 'LocationFeatureSpecification',
      name: 'Free WiFi',
      value: true,
    },
    {
      '@type': 'LocationFeatureSpecification',
      name: 'On-site Restaurant',
      value: true,
    },
    {
      '@type': 'LocationFeatureSpecification',
      name: 'Conference Facilities',
      value: true,
    },
    {
      '@type': 'LocationFeatureSpecification',
      name: 'Air Conditioning',
      value: true,
    },
    {
      '@type': 'LocationFeatureSpecification',
      name: 'Room Service',
      value: true,
    },
    {
      '@type': 'LocationFeatureSpecification',
      name: 'Complimentary Parking',
      value: true,
    },
  ],
  sameAs: [
    'https://www.facebook.com/nhyirabahotel',
    'https://www.instagram.com/nhyirabahotel',
  ],
  makesOffer: [
    {
      '@type': 'Offer',
      name: 'Standard Room',
      price: '170',
      priceCurrency: 'GHS',
      availability: 'https://schema.org/InStock',
      eligibleRegion: {
        '@type': 'Country',
        name: 'Ghana',
      },
      itemOffered: {
        '@type': 'Accommodation',
        name: 'Standard Room',
        description: 'Queen bed, ensuite bathroom, complimentary WiFi, and air conditioning.',
      },
    },
    {
      '@type': 'Offer',
      name: 'Presidential Suite',
      price: '1500',
      priceCurrency: 'GHS',
      availability: 'https://schema.org/InStock',
      eligibleRegion: {
        '@type': 'Country',
        name: 'Ghana',
      },
      itemOffered: {
        '@type': 'Accommodation',
        name: 'Presidential Suite',
        description: 'Panoramic views, private terrace, luxury amenities, and dedicated concierge.',
      },
    },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    reviewCount: 367,
  },
  review: [
    {
      '@type': 'Review',
      author: {
        '@type': 'Person',
        name: 'Ama Boateng',
      },
      datePublished: '2025-05-12',
      reviewBody:
        'Exceptional hospitality and beautiful rooms. The staff were incredibly attentive throughout our stay.',
      reviewRating: {
        '@type': 'Rating',
        ratingValue: '5',
        bestRating: '5',
      },
    },
    {
      '@type': 'Review',
      author: {
        '@type': 'Person',
        name: 'Kwame Mensah',
      },
      datePublished: '2025-08-04',
      reviewBody:
        'Perfect base for business travel in Bibiani. Conference facilities and on-site dining are superb.',
      reviewRating: {
        '@type': 'Rating',
        ratingValue: '4.7',
        bestRating: '5',
      },
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased" style={{ zoom: '0.9' }}>
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_MEASUREMENT_ID}', { anonymize_ip: true });
              `}
            </Script>
          </>
        )}

        <Script id="structured-data" type="application/ld+json" strategy="afterInteractive">
          {JSON.stringify(structuredData)}
        </Script>

        {children}
      </body>
    </html>
  )
}
