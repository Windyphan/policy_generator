'use client'

import { useState } from 'react'
import { ChevronDownIcon } from '@heroicons/react/24/outline'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: 'Is this legally binding and will it hold up in court?',
      answer: 'Yes, our privacy policies are created using legally sound templates that comply with GDPR, CCPA, and other major privacy laws. However, we recommend having any policy reviewed by your legal counsel for your specific use case.'
    },
    {
      question: 'What types of websites does ComplianceKit work with?',
      answer: 'ComplianceKit works with any website - WordPress, Shopify, Wix, custom HTML sites, React, Vue, and more. Our scanner can analyze any publicly accessible website, and our consent banner integrates with all platforms.'
    },
    {
      question: 'How does the cookie scanner work?',
      answer: 'Our scanner uses advanced headless browser technology to visit your website just like a real user would. It detects all cookies, tracking pixels, and third-party scripts, then categorizes them by purpose (essential, analytics, marketing, etc.).'
    },
    {
      question: 'Will the consent banner slow down my website?',
      answer: 'No, our banner is designed to be ultra-lightweight (less than 15KB) and loads asynchronously. It won\'t impact your website\'s loading speed or user experience.'
    },
    {
      question: 'Can I customize the consent banner to match my brand?',
      answer: 'Absolutely! You can customize colors, fonts, text, position, and behavior. Our live preview shows exactly how it will look on your website before you publish.'
    },
    {
      question: 'What happens if privacy laws change?',
      answer: 'We continuously monitor privacy law changes and update our templates automatically. Your policies stay current without any action needed from you.'
    },
    {
      question: 'Do you provide support for implementation?',
      answer: 'Yes! We provide detailed installation guides, video tutorials, and email support. Pro and Agency plans include priority support with faster response times.'
    },
    {
      question: 'Can I export my privacy policy to use elsewhere?',
      answer: 'Yes, you can download your privacy policy as HTML, PDF, or plain text. You own the policy and can use it however you need.'
    }
  ]
  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <div className="py-24 sm:py-32 bg-white">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg leading-8 text-gray-600">
            Got questions? We've got answers. Can't find what you're looking for? 
            <a href="/contact" className="text-primary-600 hover:text-primary-700 ml-1">Contact us</a>.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-gray-200 rounded-lg">
              <button
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 focus:outline-none focus:bg-gray-50"
                onClick={() => toggleFAQ(index)}
              >
                <span className="font-medium text-gray-900">{faq.question}</span>
                <ChevronDownIcon 
                  className={`h-5 w-5 text-gray-500 transition-transform duration-200 ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                />
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-4">
                  <p className="text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-primary-50 rounded-xl p-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Still have questions?
            </h3>
            <p className="text-gray-600 mb-6">
              Our team is here to help you get compliant quickly and easily.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="btn-primary">
                Contact Support
              </a>
              <a href="/demo" className="btn-secondary">
                Schedule a Demo
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

