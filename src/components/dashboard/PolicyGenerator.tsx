'use client'

import { useState } from 'react'
import {
  DocumentTextIcon,
  CheckCircleIcon,
  ClockIcon,
  ArrowRightIcon,
  ArrowLeftIcon,
  DocumentArrowDownIcon,
  ShieldCheckIcon,
  GlobeAltIcon,
  CreditCardIcon,
  ChartBarIcon,
  EnvelopeIcon
} from '@heroicons/react/24/outline'
import { Website, PolicyFormData } from '@/types'

interface PolicyGeneratorProps {
  website: Website
}

export default function PolicyGenerator({ website }: PolicyGeneratorProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedPolicies, setGeneratedPolicies] = useState<{
    privacyPolicy: string
    termsOfService: string
    cookiePolicy: string
  } | null>(null)

  const [formData, setFormData] = useState<PolicyFormData>({
    // Step 1: Company Information
    companyName: '',
    businessAddress: '',
    contactEmail: '',
    phoneNumber: '',

    // Step 2: Data Collection
    userAccounts: false,
    contactForms: false,
    newsletter: false,
    ecommerce: false,
    analytics: false,

    // Step 3: Third-Party Services
    googleAnalytics: false,
    facebookPixel: false,
    stripe: false,
    mailchimp: false,
    hubspot: false,

    // Step 4: Additional Options
    jurisdiction: 'US',
    childrenData: false,
    dataRetention: '2-years'
  })

  const totalSteps = 4

  const handleInputChange = (field: keyof PolicyFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const generatePolicies = async () => {
    setIsGenerating(true)

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 3000))

    // Generate comprehensive policies based on form data
    const privacyPolicy = generatePrivacyPolicy(formData)
    const termsOfService = generateTermsOfService(formData)
    const cookiePolicy = generateCookiePolicy(formData)

    setGeneratedPolicies({
      privacyPolicy,
      termsOfService,
      cookiePolicy
    })

    setIsGenerating(false)
  }

  const downloadPolicy = (policy: string, filename: string) => {
    const blob = new Blob([policy], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <GlobeAltIcon className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Company Information</h3>
              <p className="text-gray-600">Tell us about your business to personalize your policies</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Company Name *
                </label>
                <input
                  type="text"
                  value={formData.companyName}
                  onChange={(e) => handleInputChange('companyName', e.target.value)}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  placeholder="Enter your company name"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Contact Email *
                </label>
                <input
                  type="email"
                  value={formData.contactEmail}
                  onChange={(e) => handleInputChange('contactEmail', e.target.value)}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  placeholder="contact@company.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={formData.phoneNumber}
                  onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Business Address
                </label>
                <textarea
                  value={formData.businessAddress}
                  onChange={(e) => handleInputChange('businessAddress', e.target.value)}
                  rows={3}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  placeholder="Enter your business address"
                />
              </div>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                <ShieldCheckIcon className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Data Collection</h3>
              <p className="text-gray-600">What types of data does your website collect?</p>
            </div>

            <div className="space-y-4">
              {[
                {
                  key: 'userAccounts',
                  icon: <GlobeAltIcon className="w-5 h-5" />,
                  label: 'User Accounts',
                  description: 'Users can create accounts and profiles on your website',
                  question: 'Do you allow users to create accounts?'
                },
                {
                  key: 'contactForms',
                  icon: <EnvelopeIcon className="w-5 h-5" />,
                  label: 'Contact Forms',
                  description: 'Contact forms, support tickets, inquiries, feedback forms',
                  question: 'Do you have contact forms or collect inquiries?'
                },
                {
                  key: 'newsletter',
                  icon: <EnvelopeIcon className="w-5 h-5" />,
                  label: 'Newsletter Signups',
                  description: 'Email subscriptions, marketing communications, updates',
                  question: 'Do you collect emails for newsletters or marketing?'
                },
                {
                  key: 'ecommerce',
                  icon: <CreditCardIcon className="w-5 h-5" />,
                  label: 'E-commerce',
                  description: 'Online store, payments, order history, billing information',
                  question: 'Do you sell products or services online?'
                },
                {
                  key: 'analytics',
                  icon: <ChartBarIcon className="w-5 h-5" />,
                  label: 'Website Analytics',
                  description: 'Usage tracking, performance monitoring, visitor behavior',
                  question: 'Do you use analytics tools to track website usage?'
                }
              ].map((item) => (
                <div key={item.key} className="bg-gray-50 rounded-lg p-6 border-2 border-transparent hover:border-blue-200 transition-colors">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 mt-1">
                      <div className="text-blue-600">
                        {item.icon}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-medium text-gray-900 mb-1">{item.question}</h4>
                      <p className="text-sm text-gray-600 mb-3">{item.description}</p>
                      <div className="flex space-x-4">
                        <label className="flex items-center">
                          <input
                            type="radio"
                            name={item.key}
                            checked={formData[item.key as keyof PolicyFormData] === true}
                            onChange={() => handleInputChange(item.key as keyof PolicyFormData, true)}
                            className="text-blue-600 focus:ring-blue-500"
                          />
                          <span className="ml-2 text-sm font-medium text-gray-900">Yes</span>
                        </label>
                        <label className="flex items-center">
                          <input
                            type="radio"
                            name={item.key}
                            checked={formData[item.key as keyof PolicyFormData] === false}
                            onChange={() => handleInputChange(item.key as keyof PolicyFormData, false)}
                            className="text-blue-600 focus:ring-blue-500"
                          />
                          <span className="ml-2 text-sm font-medium text-gray-900">No</span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-4">
                <DocumentTextIcon className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Third-Party Services</h3>
              <p className="text-gray-600">Which external services do you integrate with?</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { key: 'googleAnalytics', label: 'Google Analytics', description: 'Website traffic and user behavior tracking' },
                { key: 'facebookPixel', label: 'Facebook Pixel', description: 'Social media advertising and tracking' },
                { key: 'stripe', label: 'Stripe', description: 'Payment processing for online transactions' },
                { key: 'mailchimp', label: 'Mailchimp', description: 'Email marketing and newsletter management' },
                { key: 'hubspot', label: 'HubSpot', description: 'CRM, marketing automation, and sales tools' }
              ].map((service) => (
                <div key={service.key} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      checked={formData[service.key as keyof PolicyFormData] as boolean}
                      onChange={(e) => handleInputChange(service.key as keyof PolicyFormData, e.target.checked)}
                      className="mt-1 text-blue-600 focus:ring-blue-500 rounded"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{service.label}</h4>
                      <p className="text-sm text-gray-600 mt-1">{service.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-4">
                <ShieldCheckIcon className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Legal Requirements</h3>
              <p className="text-gray-600">Final details to ensure compliance</p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Primary Jurisdiction
                </label>
                <select
                  value={formData.jurisdiction}
                  onChange={(e) => handleInputChange('jurisdiction', e.target.value)}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option value="US">United States (CCPA, CPRA)</option>
                  <option value="EU">European Union (GDPR)</option>
                  <option value="UK">United Kingdom (UK GDPR)</option>
                  <option value="CA">Canada (PIPEDA)</option>
                  <option value="AU">Australia (Privacy Act)</option>
                  <option value="BR">Brazil (LGPD)</option>
                </select>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    checked={formData.childrenData}
                    onChange={(e) => handleInputChange('childrenData', e.target.checked)}
                    className="mt-1 text-blue-600 focus:ring-blue-500 rounded"
                  />
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">Children's Data</h4>
                    <p className="text-sm text-gray-700 mt-1">
                      Do you knowingly collect personal information from children under 13 (or 16 in EU)?
                      This requires special handling under COPPA/GDPR.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Data Retention Period
                </label>
                <select
                  value={formData.dataRetention}
                  onChange={(e) => handleInputChange('dataRetention', e.target.value)}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option value="1-year">1 Year</option>
                  <option value="2-years">2 Years</option>
                  <option value="3-years">3 Years</option>
                  <option value="5-years">5 Years</option>
                  <option value="as-needed">As Long As Necessary</option>
                </select>
                <p className="text-sm text-gray-600 mt-1">
                  How long do you retain user data after account deletion or service termination?
                </p>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  if (generatedPolicies) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
            <CheckCircleIcon className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Policies Generated Successfully!</h2>
          <p className="text-gray-600">Your custom policies are ready for download and implementation.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: 'Privacy Policy', content: generatedPolicies.privacyPolicy, filename: 'privacy-policy.txt' },
            { name: 'Terms of Service', content: generatedPolicies.termsOfService, filename: 'terms-of-service.txt' },
            { name: 'Cookie Policy', content: generatedPolicies.cookiePolicy, filename: 'cookie-policy.txt' }
          ].map((policy) => (
            <div key={policy.name} className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">{policy.name}</h3>
              <div className="bg-gray-50 rounded-md p-4 max-h-48 overflow-y-auto text-sm text-gray-700 mb-4">
                {policy.content.substring(0, 200)}...
              </div>
              <button
                onClick={() => downloadPolicy(policy.content, policy.filename)}
                className="w-full btn-primary flex items-center justify-center"
              >
                <DocumentArrowDownIcon className="w-4 h-4 mr-2" />
                Download {policy.name}
              </button>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={() => {
              setGeneratedPolicies(null)
              setCurrentStep(1)
            }}
            className="btn-secondary"
          >
            Generate New Policies
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-gray-700">Step {currentStep} of {totalSteps}</span>
          <span className="text-sm text-gray-500">{Math.round((currentStep / totalSteps) * 100)}% Complete</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300 ease-in-out"
            style={{ width: `${(currentStep / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      {/* Step Content */}
      <div className="bg-white rounded-lg border border-gray-200 p-8">
        {renderStep()}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between mt-8">
        <button
          onClick={prevStep}
          disabled={currentStep === 1}
          className={`flex items-center px-4 py-2 rounded-md ${
            currentStep === 1
              ? 'text-gray-400 cursor-not-allowed'
              : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
          }`}
        >
          <ArrowLeftIcon className="w-4 h-4 mr-2" />
          Previous
        </button>

        {currentStep === totalSteps ? (
          <button
            onClick={generatePolicies}
            disabled={isGenerating || !formData.companyName || !formData.contactEmail}
            className="btn-primary flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <>
                <ClockIcon className="w-4 h-4 mr-2 animate-spin" />
                Generating Policies...
              </>
            ) : (
              <>
                <DocumentTextIcon className="w-4 h-4 mr-2" />
                Generate Policies
              </>
            )}
          </button>
        ) : (
          <button
            onClick={nextStep}
            disabled={currentStep === 1 && (!formData.companyName || !formData.contactEmail)}
            className="btn-primary flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
            <ArrowRightIcon className="w-4 h-4 ml-2" />
          </button>
        )}
      </div>
    </div>
  )
}

// Policy generation functions
function generatePrivacyPolicy(data: PolicyFormData): string {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  return `PRIVACY POLICY

Last updated: ${currentDate}

This Privacy Policy describes how ${data.companyName} ("we," "us," or "our") collects, uses, and protects your personal information when you use our website.

1. INFORMATION WE COLLECT

${data.userAccounts ? '• Account Information: When you create an account, we collect your name, email address, and password.' : ''}
${data.contactForms ? '• Contact Information: When you contact us, we collect your name, email, and message content.' : ''}
${data.newsletter ? '• Email Subscriptions: We collect your email address when you subscribe to our newsletter.' : ''}
${data.ecommerce ? '• Payment Information: We collect billing information and payment details for transactions.' : ''}
${data.analytics ? '• Usage Data: We automatically collect information about how you interact with our website.' : ''}

2. HOW WE USE YOUR INFORMATION

We use the collected information to:
• Provide and maintain our service
• Process transactions and send confirmations
${data.newsletter ? '• Send you newsletters and marketing communications' : ''}
• Respond to your comments and questions
• Improve our website and services
• Comply with legal obligations

3. THIRD-PARTY SERVICES

${data.googleAnalytics ? '• Google Analytics: We use Google Analytics to analyze website traffic and user behavior.' : ''}
${data.facebookPixel ? '• Facebook Pixel: We use Facebook Pixel for advertising and tracking purposes.' : ''}
${data.stripe ? '• Stripe: We use Stripe for secure payment processing.' : ''}
${data.mailchimp ? '• Mailchimp: We use Mailchimp for email marketing and newsletter management.' : ''}
${data.hubspot ? '• HubSpot: We use HubSpot for customer relationship management and marketing automation.' : ''}

4. DATA RETENTION

We retain your personal information for ${data.dataRetention.replace('-', ' ')} or as long as necessary to fulfill the purposes outlined in this Privacy Policy.

${data.childrenData ? '5. CHILDREN\'S PRIVACY\n\nWe knowingly collect personal information from children under 13 (or 16 in the EU). We take special care to protect children\'s privacy and comply with applicable laws including COPPA and GDPR.' : '5. CHILDREN\'S PRIVACY\n\nWe do not knowingly collect personal information from children under 13 (or 16 in the EU).'}

6. YOUR RIGHTS

${data.jurisdiction === 'EU' || data.jurisdiction === 'UK' ? 'Under GDPR, you have the right to access, update, delete, and port your personal data. You also have the right to object to processing and withdraw consent.' : ''}
${data.jurisdiction === 'US' ? 'Under CCPA, California residents have the right to know what personal information is collected, delete personal information, and opt-out of the sale of personal information.' : ''}

7. CONTACT US

If you have any questions about this Privacy Policy, please contact us at:
Email: ${data.contactEmail}
${data.phoneNumber ? `Phone: ${data.phoneNumber}` : ''}
${data.businessAddress ? `Address: ${data.businessAddress}` : ''}

This policy is effective as of ${currentDate} and will remain in effect except with respect to any changes in its provisions in the future.`
}

function generateTermsOfService(data: PolicyFormData): string {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  return `TERMS OF SERVICE

Last updated: ${currentDate}

Welcome to ${data.companyName}. These Terms of Service ("Terms") govern your use of our website and services.

1. ACCEPTANCE OF TERMS

By accessing and using our website, you accept and agree to be bound by the terms and provision of this agreement.

2. DESCRIPTION OF SERVICE

${data.companyName} provides privacy compliance tools and services including policy generation, cookie scanning, and consent management.

${data.ecommerce ? '3. PURCHASES AND PAYMENTS\n\n• All purchases are subject to availability\n• Prices are subject to change without notice\n• Payment processing is handled securely through third-party providers\n• Refunds are subject to our refund policy' : ''}

${data.userAccounts ? '4. USER ACCOUNTS\n\n• You are responsible for maintaining the confidentiality of your account\n• You agree to provide accurate and complete information\n• You are responsible for all activities under your account\n• We reserve the right to terminate accounts that violate these terms' : ''}

5. ACCEPTABLE USE

You agree not to:
• Use the service for any unlawful purpose
• Interfere with or disrupt the service
• Attempt to gain unauthorized access to our systems
• Upload malicious code or content
• Violate any applicable laws or regulations

6. INTELLECTUAL PROPERTY

The service and its original content, features, and functionality are owned by ${data.companyName} and are protected by copyright, trademark, and other intellectual property laws.

7. LIMITATION OF LIABILITY

${data.companyName} shall not be liable for any indirect, incidental, special, or consequential damages resulting from your use of the service.

8. GOVERNING LAW

These Terms shall be governed by the laws of ${getJurisdictionLaw(data.jurisdiction)}.

9. CONTACT INFORMATION

For questions about these Terms, please contact us at:
Email: ${data.contactEmail}
${data.phoneNumber ? `Phone: ${data.phoneNumber}` : ''}
${data.businessAddress ? `Address: ${data.businessAddress}` : ''}

These terms are effective as of ${currentDate}.`
}

function generateCookiePolicy(data: PolicyFormData): string {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  return `COOKIE POLICY

Last updated: ${currentDate}

This Cookie Policy explains how ${data.companyName} uses cookies and similar technologies on our website.

1. WHAT ARE COOKIES

Cookies are small text files that are stored on your device when you visit our website. They help us provide you with a better experience and allow certain features to work properly.

2. TYPES OF COOKIES WE USE

ESSENTIAL COOKIES
• These cookies are necessary for the website to function properly
• They enable core functionality such as page navigation and access to secure areas

${data.analytics ? 'ANALYTICS COOKIES\n• We use analytics cookies to understand how visitors interact with our website\n• This helps us improve our website and services' : ''}

${data.googleAnalytics ? 'GOOGLE ANALYTICS\n• We use Google Analytics to collect information about website usage\n• This includes pages visited, time spent, and general location data' : ''}

${data.facebookPixel ? 'MARKETING COOKIES\n• We use marketing cookies for advertising purposes\n• Facebook Pixel helps us show relevant ads on social media platforms' : ''}

3. MANAGING COOKIES

You can control cookies through your browser settings:
• Most browsers allow you to delete or block cookies
• You can set your browser to warn you before accepting cookies
• Disabling cookies may affect website functionality

${data.jurisdiction === 'EU' || data.jurisdiction === 'UK' ? '4. CONSENT\n\nUnder GDPR, we require your consent for non-essential cookies. You can withdraw your consent at any time through our cookie banner or by contacting us.' : ''}

5. THIRD-PARTY COOKIES

${data.googleAnalytics ? '• Google Analytics: Privacy Policy at https://policies.google.com/privacy' : ''}
${data.facebookPixel ? '• Facebook: Privacy Policy at https://www.facebook.com/privacy/explanation' : ''}
${data.stripe ? '• Stripe: Privacy Policy at https://stripe.com/privacy' : ''}

6. UPDATES TO THIS POLICY

We may update this Cookie Policy from time to time. We will notify you of any changes by posting the new policy on this page.

7. CONTACT US

If you have questions about our use of cookies, please contact us at:
Email: ${data.contactEmail}
${data.phoneNumber ? `Phone: ${data.phoneNumber}` : ''}

This policy is effective as of ${currentDate}.`
}

function getJurisdictionLaw(jurisdiction: string): string {
  switch (jurisdiction) {
    case 'US': return 'the United States'
    case 'EU': return 'the European Union'
    case 'UK': return 'the United Kingdom'
    case 'CA': return 'Canada'
    case 'AU': return 'Australia'
    case 'BR': return 'Brazil'
    default: return 'the applicable jurisdiction'
  }
}
