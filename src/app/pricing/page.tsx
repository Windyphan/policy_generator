'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { CheckIcon, XMarkIcon } from '@heroicons/react/24/outline'

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly')

  const plans = [
    {
      name: 'Basic',
      id: 'basic',
      monthly: 19,
      annual: 15, // 20% discount
      description: 'Perfect for small websites and startups',
      features: {
        websites: '1 website',
        visitors: '10K visitors/month',
        policies: true,
        scanner: 'Monthly scans',
        banner: 'Basic banner',
        customization: 'Limited',
        support: 'Email support',
        analytics: false,
        whiteLabel: false,
        team: false,
        api: false,
        sla: false
      }
    },
    {
      name: 'Pro',
      id: 'pro',
      monthly: 49,
      annual: 39, // 20% discount
      description: 'Ideal for growing businesses',
      popular: true,
      features: {
        websites: '5 websites',
        visitors: '100K visitors/month',
        policies: true,
        scanner: 'Weekly scans',
        banner: 'Advanced banner',
        customization: 'Full customization',
        support: 'Priority support',
        analytics: true,
        whiteLabel: false,
        team: 'Up to 3 users',
        api: 'Basic API',
        sla: false
      }
    },
    {
      name: 'Agency',
      id: 'agency',
      monthly: 149,
      annual: 119, // 20% discount
      description: 'For agencies and enterprises',
      features: {
        websites: 'Unlimited websites',
        visitors: 'Unlimited visitors',
        policies: true,
        scanner: 'Daily scans',
        banner: 'White-label banner',
        customization: 'Complete control',
        support: 'Dedicated support',
        analytics: true,
        whiteLabel: true,
        team: 'Unlimited users',
        api: 'Full API access',
        sla: '99.9% uptime SLA'
      }
    }
  ]

  const allFeatures = [
    {
      category: 'Core Features',
      items: [
        { name: 'Privacy Policy Generator', key: 'policies' },
        { name: 'Cookie Scanner', key: 'scanner' },
        { name: 'Consent Banner', key: 'banner' },
        { name: 'Banner Customization', key: 'customization' }
      ]
    },
    {
      category: 'Scale & Limits',
      items: [
        { name: 'Websites Included', key: 'websites' },
        { name: 'Monthly Visitors', key: 'visitors' }
      ]
    },
    {
      category: 'Advanced Features',
      items: [
        { name: 'Analytics & Reporting', key: 'analytics' },
        { name: 'White-label Options', key: 'whiteLabel' },
        { name: 'Team Collaboration', key: 'team' },
        { name: 'API Access', key: 'api' }
      ]
    },
    {
      category: 'Support & SLA',
      items: [
        { name: 'Customer Support', key: 'support' },
        { name: 'Uptime Guarantee', key: 'sla' }
      ]
    }
  ]

  const faqs = [
    {
      question: 'What happens if I go over my visitor limit?',
      answer: 'We use a soft limit approach. If you consistently exceed your plan\'s visitor limit, we\'ll reach out to discuss upgrading to a higher tier. We never cut off service unexpectedly.'
    },
    {
      question: 'Can I upgrade or downgrade anytime?',
      answer: 'Yes! You can change your plan at any time. Upgrades take effect immediately, while downgrades take effect at your next billing cycle.'
    },
    {
      question: 'Do you offer refunds?',
      answer: 'We offer a 30-day money-back guarantee for annual plans and a 14-day guarantee for monthly plans. If you\'re not satisfied, we\'ll provide a full refund.'
    },
    {
      question: 'Is there a setup fee?',
      answer: 'No setup fees ever. The price you see is the price you pay. We believe in transparent, straightforward pricing.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, Mastercard, American Express) and PayPal. Enterprise customers can also pay via bank transfer.'
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <div className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              Simple, Transparent Pricing
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Choose the plan that fits your needs. All plans include a 14-day free trial, 
              no setup fees, and you can cancel anytime.
            </p>
          </div>
          
          {/* Billing Toggle */}
          <div className="mt-8 flex justify-center">
            <div className="bg-gray-100 p-1 rounded-lg">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  billingCycle === 'monthly'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle('annual')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  billingCycle === 'annual'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                Annual
                <span className="ml-1.5 inline-flex items-center rounded-full bg-primary-100 px-2 py-0.5 text-xs font-medium text-primary-800">
                  Save 20%
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`card relative ${
                  plan.popular 
                    ? 'ring-2 ring-primary-600 shadow-xl scale-105' 
                    : 'hover:shadow-lg'
                } transition-all duration-300`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {plan.name}
                  </h3>
                  
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-gray-900">
                      ${billingCycle === 'monthly' ? plan.monthly : plan.annual}
                    </span>
                    <span className="text-gray-600">/month</span>
                    {billingCycle === 'annual' && (
                      <div className="text-sm text-gray-500 mt-1">
                        Billed annually (${plan.annual * 12}/year)
                      </div>
                    )}
                  </div>
                  
                  <p className="text-gray-600 mb-6">
                    {plan.description}
                  </p>
                  
                  <button
                    className={`w-full py-3 px-4 rounded-md font-medium transition-colors ${
                      plan.popular
                        ? 'bg-primary-600 hover:bg-primary-700 text-white'
                        : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                    }`}
                  >
                    Start {plan.name} Plan
                  </button>
                </div>
                
                <div className="mt-8 space-y-3">
                  <div className="text-sm">
                    <strong>{plan.features.websites}</strong>
                  </div>
                  <div className="text-sm">
                    <strong>{plan.features.visitors}</strong>
                  </div>
                  <div className="text-sm">
                    Scanner: <strong>{plan.features.scanner}</strong>
                  </div>
                  <div className="text-sm">
                    Banner: <strong>{plan.features.banner}</strong>
                  </div>
                  <div className="text-sm">
                    Support: <strong>{plan.features.support}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Detailed Feature Comparison */}
      <div className="bg-gray-50 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Compare All Features
            </h2>
            <p className="mt-4 text-lg leading-8 text-gray-600">
              See exactly what's included in each plan
            </p>
          </div>

          <div className="overflow-hidden bg-white shadow-sm ring-1 ring-gray-900/5 rounded-xl">
            <table className="min-w-full divide-y divide-gray-300">
              <thead>
                <tr>
                  <th className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900">
                    Features
                  </th>
                  {plans.map((plan) => (
                    <th key={plan.id} className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">
                      {plan.name}
                      <div className="text-xs font-normal text-gray-500">
                        ${billingCycle === 'monthly' ? plan.monthly : plan.annual}/month
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {allFeatures.map((category) => (
                  <>
                    <tr key={category.category} className="bg-gray-50">
                      <td colSpan={4} className="py-3 pl-4 pr-3 text-sm font-medium text-gray-900">
                        {category.category}
                      </td>
                    </tr>
                    {category.items.map((feature) => (
                      <tr key={feature.key}>
                        <td className="py-4 pl-4 pr-3 text-sm text-gray-900">
                          {feature.name}
                        </td>
                        {plans.map((plan) => (
                          <td key={plan.id} className="px-3 py-4 text-center text-sm">
                            {typeof plan.features[feature.key as keyof typeof plan.features] === 'boolean' ? (
                              plan.features[feature.key as keyof typeof plan.features] ? (
                                <CheckIcon className="h-5 w-5 text-green-600 mx-auto" />
                              ) : (
                                <XMarkIcon className="h-5 w-5 text-gray-300 mx-auto" />
                              )
                            ) : (
                              <span className="text-gray-900">
                                {plan.features[feature.key as keyof typeof plan.features] as string}
                              </span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Pricing FAQ
            </h2>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-600">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
