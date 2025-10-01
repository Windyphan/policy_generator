import {
  GlobeAltIcon,
  ShieldCheckIcon,
  ExclamationTriangleIcon,
  XCircleIcon,
  UsersIcon
} from '@heroicons/react/24/outline'
import { Website } from '@/types'

interface DashboardStatsProps {
  websites: Website[]
}

export default function DashboardStats({ websites }: DashboardStatsProps) {
  const totalWebsites = websites.length
  const compliantWebsites = websites.filter(w => w.status === 'compliant').length
  const needsReviewWebsites = websites.filter(w => w.status === 'needs-review').length
  const actionRequiredWebsites = websites.filter(w => w.status === 'action-required').length
  const totalVisitors = websites.reduce((sum, w) => sum + (w.visitors || 0), 0)
  const averageConsentRate = websites.length > 0
    ? Math.round(websites.reduce((sum, w) => sum + (w.consentRate || 0), 0) / websites.length)
    : 0

  const stats = [
    {
      name: 'Total Websites',
      value: totalWebsites,
      icon: GlobeAltIcon,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      name: 'Compliant',
      value: compliantWebsites,
      icon: ShieldCheckIcon,
      color: 'text-success-600',
      bgColor: 'bg-success-100'
    },
    {
      name: 'Needs Review',
      value: needsReviewWebsites,
      icon: ExclamationTriangleIcon,
      color: 'text-warning-600',
      bgColor: 'bg-warning-100'
    },
    {
      name: 'Action Required',
      value: actionRequiredWebsites,
      icon: XCircleIcon,
      color: 'text-danger-600',
      bgColor: 'bg-danger-100'
    },
    {
      name: 'Total Visitors',
      value: totalVisitors.toLocaleString(),
      icon: UsersIcon,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      name: 'Avg Consent Rate',
      value: `${averageConsentRate}%`,
      icon: ShieldCheckIcon,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-100'
    }
  ]

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      {stats.map((stat) => (
        <div key={stat.name} className="card">
          <div className="flex items-center">
            <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${stat.bgColor}`}>
              <stat.icon className={`h-6 w-6 ${stat.color}`} aria-hidden="true" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">{stat.name}</p>
              <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
