import { Suspense } from 'react'
import DashboardLayout from '@/components/dashboard/DashboardLayout'
import WebsiteDetailClient from '@/components/dashboard/WebsiteDetailClient'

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
  return (
    <DashboardLayout>
      <Suspense fallback={<div className="animate-pulse">Loading...</div>}>
        <WebsiteDetailClient />
      </Suspense>
    </DashboardLayout>
  )
}
