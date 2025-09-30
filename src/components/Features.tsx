import Link from 'next/link'
import { 
  ShieldCheckIcon, 
  MagnifyingGlassIcon, 
  CogIcon,
  DocumentTextIcon,
  GlobeAltIcon,
  BoltIcon 
} from '@heroicons/react/24/outline'

export default function Features() {
  const features = [
    {
      name: 'Privacy Policy Generator',
      description: 'Generate GDPR and CCPA compliant privacy policies tailored to your business needs.',
      icon: DocumentTextIcon,
      details: [
        'Automatically adapts to GDPR, CCPA, and other regulations',
        'Simple questionnaire creates comprehensive policies',
        'Professional legal language and formatting',
        'Regular updates as laws change'
      ]
    },
    {
      name: 'Cookie Scanner',
      description: 'Advanced technology detects all cookies and trackers across your entire website.',
      icon: MagnifyingGlassIcon,
      details: [
        'Headless browser technology for complete coverage',
        'Categorizes cookies by purpose (Essential, Analytics, Marketing)',
        'Identifies third-party services and data processors',
        'Detailed reports with recommendations'
      ]
    },
    {
      name: 'Consent Management',
      description: 'Customizable consent banners that match your brand and boost compliance rates.',
      icon: CogIcon,
      details: [
        'Multiple banner styles (bar, modal, corner)',
        'Full color and text customization',
        'Granular consent options for different cookie categories',
        'Mobile-responsive and accessible design'
      ]
    },
    {
      name: 'Legal Compliance',
      description: 'Stay compliant with major privacy laws including GDPR, CCPA, and more.',
      icon: ShieldCheckIcon,
      details: [
        'Built-in GDPR Article 7 compliance',
        'CCPA "Do Not Sell" requirements',
        'Automatic consent logging and proof',
        'Right to withdraw consent functionality'
      ]
    },
    {
      name: 'Easy Installation',
      description: 'Single line of code installation works with any website or CMS platform.',
      icon: BoltIcon,
      details: [
        'Works with WordPress, Shopify, Wix, and custom sites',
        'No impact on website loading speed',
        'Automatic updates without code changes',
        'CDN-delivered for global performance'
      ]
    },
    {
      name: 'Global Ready',
      description: 'Multi-language support and international compliance features.',
      icon: GlobeAltIcon,
      details: [
        'Supports 20+ languages for consent banners',
        'Jurisdiction-specific policy templates',
        'International cookie law compliance',
        'Localized consent preferences'
      ]
    }
  ]

  return (
    <div className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Everything You Need for Privacy Compliance
          </h2>
          <p className="mt-4 text-lg leading-8 text-gray-600">
            Our comprehensive platform handles every aspect of website privacy compliance, 
            from policy generation to consent management.
          </p>
        </div>
        
        <div className="mx-auto mt-16 max-w-6xl">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.name} className="card hover:shadow-xl transition-all duration-300 group">
                <div className="flex items-center mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-100 group-hover:bg-primary-200 transition-colors">
                    <feature.icon className="h-6 w-6 text-primary-600" aria-hidden="true" />
                  </div>
                  <h3 className="ml-4 text-lg font-semibold text-gray-900">
                    {feature.name}
                  </h3>
                </div>
                
                <p className="text-gray-600 mb-4">
                  {feature.description}
                </p>
                
                <ul className="space-y-2">
                  {feature.details.map((detail, index) => (
                    <li key={index} className="flex items-start text-sm text-gray-500">
                      <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-16 text-center">
          <Link href="/features" className="btn-primary text-lg px-8 py-3 inline-block">
            Explore All Features
          </Link>
        </div>
      </div>
    </div>
  )
}
