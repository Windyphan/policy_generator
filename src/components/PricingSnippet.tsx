import Link from 'next/link'
import { CheckIcon } from '@heroicons/react/24/outline'

export default function PricingSnippet() {
  const plans = [
    {
      name: 'Basic',
      price: '$19',
      period: '/month',
      description: 'Perfect for small websites and startups',
      features: [
        '1 website',
        'Privacy policy generator',
        'Cookie scanner (monthly)',
        'Basic consent banner',
        'Up to 10K visitors/month'
      ],
      cta: 'Start Basic Plan',
      popular: false
    },
    {
      name: 'Pro',
      price: '$49',
      period: '/month',
      description: 'Ideal for growing businesses',
      features: [
        '5 websites',
        'All Basic features',
        'Advanced customization',
        'Weekly cookie scans',
        'Up to 100K visitors/month',
        'Priority support'
      ],
      cta: 'Start Pro Plan',
      popular: true
    },
    {
      name: 'Agency',
      price: '$149',
      period: '/month',
      description: 'For agencies and enterprises',
      features: [
        'Unlimited websites',
        'All Pro features',
        'White-label options',
        'Daily cookie scans',
        'Unlimited visitors',
        'Team collaboration',
        'Dedicated support'
      ],
      cta: 'Start Agency Plan',
      popular: false
    }
  ]

  return (
    <div className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 text-lg leading-8 text-gray-600">
            Choose the plan that fits your needs. All plans include a 14-day free trial.
          </p>
        </div>
        
        <div className="mx-auto mt-16 max-w-6xl">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.name}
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
                    <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                    <span className="text-gray-600">{plan.period}</span>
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
                    {plan.cta}
                  </button>
                </div>
                
                <ul className="mt-8 space-y-3">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <CheckIcon className="h-5 w-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-4">
            All plans include 14-day free trial • No setup fees • Cancel anytime
          </p>
          <Link href="/pricing" className="text-primary-600 hover:text-primary-700 font-medium">
            View detailed pricing and features →
          </Link>
        </div>
      </div>
    </div>
  )
}
