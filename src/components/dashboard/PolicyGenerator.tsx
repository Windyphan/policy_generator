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
  EnvelopeIcon,
  BuildingOfficeIcon,
  UserGroupIcon,
  Cog6ToothIcon
} from '@heroicons/react/24/outline'
import { Website, PolicyFormData } from '@/types'

interface PolicyGeneratorProps {
  website: Website
}

export default function PolicyGenerator({ website }: PolicyGeneratorProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const [isGenerating, setIsGenerating] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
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

    try {
      const response = await fetch('/api/policies/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ websiteId: website.id, formData })
      })

      if (!response.ok) throw new Error('Failed to generate policies')

      const result = await response.json()
      setGeneratedPolicies(result.policies)
    } catch (error) {
      console.error('Error generating policies:', error)
    }

    setIsGenerating(false)
  }

  const savePolicies = async () => {
    if (!generatedPolicies) return

    setIsSaving(true)

    try {
      const response = await fetch('/api/policies/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          websiteId: website.id,
          policies: generatedPolicies,
          formData
        })
      })

      if (!response.ok) throw new Error('Failed to save policies')

      // Show success message or redirect
    } catch (error) {
      console.error('Error saving policies:', error)
    }

    setIsSaving(false)
  }

  const downloadPolicy = (policy: string, filename: string) => {
    const blob = new Blob([policy], { type: 'text/html' })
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
                <BuildingOfficeIcon className="w-8 h-8 text-blue-600" />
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
                  Business Address *
                </label>
                <textarea
                  value={formData.businessAddress}
                  onChange={(e) => handleInputChange('businessAddress', e.target.value)}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  rows={3}
                  placeholder="123 Main St, City, State, ZIP Code, Country"
                  required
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
                <UserGroupIcon className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Data Collection</h3>
              <p className="text-gray-600">What type of user data do you collect?</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { key: 'userAccounts', label: 'User Accounts & Registration', icon: UserGroupIcon, desc: 'Users can create accounts on your website' },
                { key: 'contactForms', label: 'Contact Forms', icon: EnvelopeIcon, desc: 'You have contact forms that collect user information' },
                { key: 'newsletter', label: 'Newsletter & Email Marketing', icon: EnvelopeIcon, desc: 'You collect emails for newsletters or marketing' },
                { key: 'ecommerce', label: 'E-commerce & Payments', icon: CreditCardIcon, desc: 'You sell products or services online' },
                { key: 'analytics', label: 'Website Analytics', icon: ChartBarIcon, desc: 'You use analytics tools to track user behavior' }
              ].map(({ key, label, icon: Icon, desc }) => (
                <div key={key} className="relative flex items-start p-4 border rounded-lg hover:bg-gray-50">
                  <div className="flex items-center h-5">
                    <input
                      type="checkbox"
                      checked={formData[key as keyof PolicyFormData] as boolean}
                      onChange={(e) => handleInputChange(key as keyof PolicyFormData, e.target.checked)}
                      className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                  </div>
                  <div className="ml-3 flex items-start space-x-3">
                    <Icon className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <label className="text-sm font-medium text-gray-900 cursor-pointer">
                        {label}
                      </label>
                      <p className="text-xs text-gray-500 mt-1">{desc}</p>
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
                <Cog6ToothIcon className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Third-Party Services</h3>
              <p className="text-gray-600">Which external services do you use?</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { key: 'googleAnalytics', label: 'Google Analytics', desc: 'Website analytics and tracking' },
                { key: 'facebookPixel', label: 'Facebook Pixel', desc: 'Facebook advertising and tracking' },
                { key: 'stripe', label: 'Stripe', desc: 'Payment processing' },
                { key: 'mailchimp', label: 'Mailchimp', desc: 'Email marketing automation' },
                { key: 'hubspot', label: 'HubSpot', desc: 'CRM and marketing automation' }
              ].map(({ key, label, desc }) => (
                <div key={key} className="relative flex items-start p-4 border rounded-lg hover:bg-gray-50">
                  <div className="flex items-center h-5">
                    <input
                      type="checkbox"
                      checked={formData[key as keyof PolicyFormData] as boolean}
                      onChange={(e) => handleInputChange(key as keyof PolicyFormData, e.target.checked)}
                      className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                  </div>
                  <div className="ml-3">
                    <label className="text-sm font-medium text-gray-900 cursor-pointer">
                      {label}
                    </label>
                    <p className="text-xs text-gray-500 mt-1">{desc}</p>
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
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Legal Preferences</h3>
              <p className="text-gray-600">Configure compliance and legal options</p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Primary Jurisdiction *
                </label>
                <select
                  value={formData.jurisdiction}
                  onChange={(e) => handleInputChange('jurisdiction', e.target.value)}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option value="US">United States (CCPA)</option>
                  <option value="EU">European Union (GDPR)</option>
                  <option value="UK">United Kingdom (UK GDPR)</option>
                  <option value="CA">Canada (PIPEDA)</option>
                  <option value="AU">Australia (Privacy Act)</option>
                </select>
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
                  <option value="6-months">6 Months</option>
                  <option value="1-year">1 Year</option>
                  <option value="2-years">2 Years</option>
                  <option value="3-years">3 Years</option>
                  <option value="indefinite">Indefinite (until deletion request)</option>
                </select>
              </div>

              <div className="flex items-start p-4 border rounded-lg">
                <div className="flex items-center h-5">
                  <input
                    type="checkbox"
                    checked={formData.childrenData}
                    onChange={(e) => handleInputChange('childrenData', e.target.checked)}
                    className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                </div>
                <div className="ml-3">
                  <label className="text-sm font-medium text-gray-900 cursor-pointer">
                    Children's Data Collection
                  </label>
                  <p className="text-xs text-gray-500 mt-1">
                    Your website knowingly collects data from children under 13 (COPPA compliance required)
                  </p>
                </div>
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
          <CheckCircleIcon className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Policies Generated Successfully!</h3>
          <p className="text-gray-600">Review your generated policies below and save them when ready.</p>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {[
            { key: 'privacyPolicy', title: 'Privacy Policy', content: generatedPolicies.privacyPolicy },
            { key: 'cookiePolicy', title: 'Cookie Policy', content: generatedPolicies.cookiePolicy },
            { key: 'termsOfService', title: 'Terms of Service', content: generatedPolicies.termsOfService }
          ].map(({ key, title, content }) => (
            <div key={key} className="bg-white border rounded-lg">
              <div className="px-6 py-4 border-b flex items-center justify-between">
                <h4 className="text-lg font-medium text-gray-900">{title}</h4>
                <button
                  onClick={() => downloadPolicy(content, `${title.toLowerCase().replace(/\s+/g, '-')}.html`)}
                  className="btn-secondary flex items-center text-sm"
                >
                  <DocumentArrowDownIcon className="w-4 h-4 mr-2" />
                  Download
                </button>
              </div>
              <div className="p-6">
                <div
                  className="prose max-w-none text-sm text-gray-700 max-h-64 overflow-y-auto"
                  dangerouslySetInnerHTML={{ __html: content }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <button
            onClick={savePolicies}
            disabled={isSaving}
            className="btn-primary disabled:opacity-50"
          >
            {isSaving ? 'Saving...' : 'Save All Policies'}
          </button>
        </div>
      </div>
    )
  }

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.companyName && formData.contactEmail && formData.businessAddress
      case 2:
      case 3:
      case 4:
        return true
      default:
        return false
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {[1, 2, 3, 4].map((step) => (
            <div key={step} className="flex items-center">
              <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium ${
                step < currentStep ? 'bg-green-500 text-white' :
                step === currentStep ? 'bg-blue-500 text-white' :
                'bg-gray-200 text-gray-600'
              }`}>
                {step < currentStep ? '✓' : step}
              </div>
              {step < 4 && (
                <div className={`flex-1 h-1 mx-4 ${
                  step < currentStep ? 'bg-green-500' : 'bg-gray-200'
                }`} />
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-2 text-xs text-gray-500">
          <span>Company Info</span>
          <span>Data Collection</span>
          <span>Third-Party Services</span>
          <span>Legal Options</span>
        </div>
      </div>

      {/* Form Content */}
      <div className="bg-white rounded-lg border p-8 mb-6">
        {renderStep()}
      </div>

      {/* Navigation */}
      <div className="flex justify-between">
        <button
          onClick={prevStep}
          disabled={currentStep === 1}
          className="btn-secondary disabled:opacity-50 flex items-center"
        >
          <ArrowLeftIcon className="w-4 h-4 mr-2" />
          Previous
        </button>

        {currentStep === totalSteps ? (
          <button
            onClick={generatePolicies}
            disabled={!canProceed() || isGenerating}
            className="btn-primary disabled:opacity-50 flex items-center"
          >
            {isGenerating ? (
              <>
                <ClockIcon className="w-4 h-4 mr-2 animate-spin" />
                Generating...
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
            disabled={!canProceed()}
            className="btn-primary disabled:opacity-50 flex items-center"
          >
            Next
            <ArrowRightIcon className="w-4 h-4 ml-2" />
          </button>
        )}
      </div>
    </div>
  )
}

