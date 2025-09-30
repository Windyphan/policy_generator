import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { 
  DocumentTextIcon, 
  MagnifyingGlassIcon, 
  CogIcon,
  ShieldCheckIcon,
  BoltIcon,
  GlobeAltIcon,
  ChartBarIcon,
  ClockIcon
} from '@heroicons/react/24/outline'

export default function FeaturesPage() {
  const features = [
    {
      name: 'Privacy Policy Generator',
      description: 'Create comprehensive, legally compliant privacy policies in minutes.',
      icon: DocumentTextIcon,
      details: [
        'GDPR, CCPA, and international compliance',
        'Simple questionnaire-based generation',
        'Professional legal language',
        'Automatic updates as laws change',
        'Multiple export formats (HTML, PDF, TXT)',
        'Version history and change tracking'
      ],
      screenshot: '/screenshots/policy-generator.png'
    },
    {
      name: 'Advanced Cookie Scanner',
      description: 'Detect all cookies and trackers with our powerful scanning technology.',
      icon: MagnifyingGlassIcon,
      details: [
        'Headless browser technology for complete coverage',
        'Automatic categorization by purpose',
        'Third-party service identification',
        'Deep page scanning beyond homepage',
        'Scheduled recurring scans',
        'Detailed compliance reports'
      ],
      screenshot: '/screenshots/cookie-scanner.png'
    },
    {
      name: 'Consent Management',
      description: 'Beautiful, customizable consent banners that boost compliance rates.',
      icon: CogIcon,
      details: [
        'Multiple banner styles and positions',
        'Full brand customization',
        'Granular consent categories',
        'Mobile-responsive design',
        'A/B testing capabilities',
        'Real-time consent analytics'
      ],
      screenshot: '/screenshots/consent-banner.png'
    },
    {
      name: 'Legal Compliance',
      description: 'Built-in compliance with major privacy laws worldwide.',
      icon: ShieldCheckIcon,
      details: [
        'GDPR Article 7 compliance',
        'CCPA "Do Not Sell" requirements',
        'Automatic consent logging',
        'Right to withdraw consent',
        'Data subject request handling',
        'Compliance audit trails'
      ],
      screenshot: '/screenshots/compliance.png'
    },
    {
      name: 'Lightning Fast Setup',
      description: 'Get compliant in minutes with our one-line installation.',
      icon: BoltIcon,
      details: [
        'Single script tag installation',
        'Works with all platforms and CMSs',
        'No impact on site performance',
        'Automatic updates without code changes',
        'CDN delivery for global speed',
        'Instant activation verification'
      ],
      screenshot: '/screenshots/installation.png'
    },
    {
      name: 'Global Ready',
      description: 'Multi-language support and international compliance features.',
      icon: GlobeAltIcon,
      details: [
        '25+ language translations',
        'Jurisdiction-specific templates',
        'Regional compliance requirements',
        'Localized consent preferences',
        'International data transfer notices',
        'Currency and date localization'
      ],
      screenshot: '/screenshots/global.png'
    },
    {
      name: 'Analytics & Insights',
      description: 'Understand your compliance performance with detailed analytics.',
      icon: ChartBarIcon,
      details: [
        'Consent rate tracking',
        'Category breakdown analytics',
        'Geographic compliance data',
        'Performance optimization suggestions',
        'Compliance score monitoring',
        'Custom reporting dashboards'
      ],
      screenshot: '/screenshots/analytics.png'
    },
    {
      name: 'Real-time Monitoring',
      description: 'Stay informed with continuous compliance monitoring.',
      icon: ClockIcon,
      details: [
        'Automatic compliance status updates',
        'Email alerts for issues',
        'Change detection notifications',
        'Scheduled compliance reports',
        'Integration with monitoring tools',
        'SLA monitoring and reporting'
      ],
      screenshot: '/screenshots/monitoring.png'
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <div className="bg-primary-600 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Powerful Features for Complete Compliance
            </h1>
            <p className="mt-6 text-lg leading-8 text-primary-100">
              Everything you need to make your website privacy-compliant, from policy generation 
              to consent management and ongoing monitoring.
            </p>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="space-y-24">
            {features.map((feature, index) => (
              <div key={feature.name} className={`flex flex-col lg:flex-row items-center gap-12 ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}>
                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center mb-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-100">
                      <feature.icon className="h-6 w-6 text-primary-600" />
                    </div>
                    <h2 className="ml-4 text-2xl font-bold text-gray-900 sm:text-3xl">
                      {feature.name}
                    </h2>
                  </div>
                  
                  <p className="text-lg text-gray-600 mb-8">
                    {feature.description}
                  </p>
                  
                  <ul className="space-y-4">
                    {feature.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-start">
                        <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 mr-4 flex-shrink-0" />
                        <span className="text-gray-700">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Screenshot Placeholder */}
                <div className="flex-1">
                  <div className="bg-gray-100 rounded-lg aspect-video w-full flex items-center justify-center">
                    <div className="text-center">
                      <feature.icon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500">Feature Screenshot</p>
                      <p className="text-sm text-gray-400">{feature.name}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Ready to experience these features?
            </h2>
            <p className="mt-4 text-lg leading-8 text-gray-600">
              Start your free trial today and see how easy compliance can be.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary text-lg px-8 py-3">
                Start Free Trial
              </button>
              <button className="btn-secondary text-lg px-8 py-3">
                Schedule Demo
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
