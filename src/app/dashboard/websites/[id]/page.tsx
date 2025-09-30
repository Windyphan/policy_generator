import { Suspense } from 'react'
import DashboardLayout from '@/components/dashboard/DashboardLayout'
import WebsiteDetailClient from '@/components/dashboard/WebsiteDetailClient'
import { Website } from '@/types'

// This function is required for static export
export async function generateStaticParams() {
  // In production, you would fetch all website IDs from your database
  // For now, return some example IDs
  return [
    { id: '1' },
    { id: '2' },
    { id: '3' },
  ]
}

interface WebsiteDetailPageProps {
  params: { id: string }
}

export default function WebsiteDetailPage({ params }: WebsiteDetailPageProps) {
  // In production, fetch website data from database using params.id
  const website: Website & {
    policies?: {
      privacyPolicy: string
      termsOfService: string
      cookiePolicy: string
    }
  } = {
    id: params.id,
    name: 'My Business Website',
    url: 'https://mybusiness.com',
    status: 'compliant' as const,
    consentRate: 87,
    lastScan: '2025-09-28',
    visitors: 15420,
    policies: {
      privacyPolicy: 'Generated on 2025-09-15',
      termsOfService: 'Generated on 2025-09-15',
      cookiePolicy: 'Generated on 2025-09-15'
    },
    cookies: [
      {
        name: '_ga',
        domain: 'mybusiness.com',
        category: 'analytics',
        provider: 'Google Analytics',
        description: 'Used to distinguish users',
        duration: '2 years'
      },
      {
        name: '_fbp',
        domain: 'mybusiness.com',
        category: 'marketing',
        provider: 'Facebook',
        description: 'Facebook Pixel tracking',
        duration: '3 months'
      }
    ],
    banner: {
      style: 'bottom-bar',
      primaryColor: '#3b82f6',
      textColor: '#ffffff',
      title: 'We use cookies',
      message: 'This website uses cookies to enhance your browsing experience and provide personalized content.',
      acceptText: 'Accept All',
      declineText: 'Decline',
      showDecline: true
    }
  }

  return (
    <DashboardLayout>
      <Suspense fallback={<div className="animate-pulse">Loading...</div>}>
        <WebsiteDetailClient website={website} />
      </Suspense>
    </DashboardLayout>
  )
}
