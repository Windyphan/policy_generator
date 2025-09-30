"use client";

import { useState } from 'react'
import DashboardStats from './DashboardStats'
import WebsiteList from './WebsiteList'
import { Website } from '@/types'

const Dashboard = () => {
  // Mock data with proper types to fix TypeScript errors
  const [websites] = useState<Website[]>([
    {
      id: '1',
      name: 'My Business Website',
      url: 'https://mybusiness.com',
      status: 'compliant' as const,
      consentRate: 85,
      lastScan: '2024-01-15',
      visitors: 12500
    },
    {
      id: '2',
      name: 'E-commerce Store',
      url: 'https://mystore.com',
      status: 'needs-review' as const,
      consentRate: 72,
      lastScan: '2024-01-10',
      visitors: 8300
    },
    {
      id: '3',
      name: 'Blog Site',
      url: 'https://myblog.com',
      status: 'action-required' as const,
      consentRate: 45,
      lastScan: '2024-01-05',
      visitors: 3200
    }
  ])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-gray-600">
          Monitor your websites' compliance status and manage cookie consent banners.
        </p>
      </div>

      <DashboardStats websites={websites} />

      <div className="mt-8">
        <WebsiteList websites={websites} />
      </div>
    </div>
  );
};

export default Dashboard;
