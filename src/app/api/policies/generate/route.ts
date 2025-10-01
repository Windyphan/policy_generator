import { NextRequest, NextResponse } from 'next/server'
import { PolicyFormData } from '@/types'

interface PolicyTemplate {
  [key: string]: {
    condition: (data: PolicyFormData) => boolean
    content: string
  }[]
}

// Policy Engine - Pre-written legal clauses with conditions
const policyTemplates: PolicyTemplate = {
  privacyPolicy: [
    {
      condition: () => true, // Always include
      content: `
        <h1>Privacy Policy</h1>
        <p><strong>Last updated:</strong> ${new Date().toLocaleDateString()}</p>
        <p>This Privacy Policy describes how {{companyName}} ("we," "us," or "our") collects, uses, and shares your personal information when you visit or make a purchase from {{websiteUrl}}.</p>
      `
    },
    {
      condition: (data) => !!data.companyName && !!data.businessAddress,
      content: `
        <h2>Contact Information</h2>
        <p>If you have any questions about this Privacy Policy, please contact us:</p>
        <ul>
          <li>By email: {{contactEmail}}</li>
          <li>By mail: {{businessAddress}}</li>
          {{phoneNumber}}
        </ul>
      `
    },
    {
      condition: (data) => data.userAccounts,
      content: `
        <h2>Account Information</h2>
        <p>When you create an account with us, we collect your name, email address, and any other information you provide during registration. This information is used to:</p>
        <ul>
          <li>Provide and maintain your account</li>
          <li>Authenticate your identity</li>
          <li>Send you account-related communications</li>
        </ul>
      `
    },
    {
      condition: (data) => data.contactForms,
      content: `
        <h2>Contact Forms</h2>
        <p>When you submit a contact form, we collect the information you provide, including your name, email address, and message. This information is used solely to respond to your inquiry.</p>
      `
    },
    {
      condition: (data) => data.newsletter,
      content: `
        <h2>Email Marketing</h2>
        <p>With your consent, we may send you marketing emails about our products and services. You can unsubscribe at any time by clicking the unsubscribe link in our emails or contacting us directly.</p>
      `
    },
    {
      condition: (data) => data.ecommerce,
      content: `
        <h2>Payment Information</h2>
        <p>When you make a purchase, we collect payment information necessary to process your transaction. Payment information is processed securely through our payment processors and is not stored on our servers.</p>
      `
    },
    {
      condition: (data) => data.analytics,
      content: `
        <h2>Website Analytics</h2>
        <p>We use analytics tools to understand how visitors interact with our website. This helps us improve our services and user experience. Analytics data is collected in an anonymized format.</p>
      `
    },
    {
      condition: (data) => data.googleAnalytics,
      content: `
        <h2>Google Analytics</h2>
        <p>We use Google Analytics to analyze website traffic and usage patterns. Google Analytics may collect information such as your IP address, browser type, and pages visited. For more information, see Google's Privacy Policy.</p>
      `
    },
    {
      condition: (data) => data.facebookPixel,
      content: `
        <h2>Facebook Pixel</h2>
        <p>We use Facebook Pixel for advertising and analytics purposes. This allows us to measure the effectiveness of our advertising campaigns and show you relevant ads on Facebook and Instagram.</p>
      `
    },
    {
      condition: (data) => data.jurisdiction === 'EU',
      content: `
        <h2>Your Rights Under GDPR</h2>
        <p>If you are a resident of the European Union, you have the following rights:</p>
        <ul>
          <li>Right to access your personal data</li>
          <li>Right to rectification of incorrect data</li>
          <li>Right to erasure ("right to be forgotten")</li>
          <li>Right to restrict processing</li>
          <li>Right to data portability</li>
          <li>Right to object to processing</li>
        </ul>
        <p>To exercise these rights, please contact us using the information provided above.</p>
      `
    },
    {
      condition: (data) => data.jurisdiction === 'US',
      content: `
        <h2>Your Rights Under CCPA</h2>
        <p>If you are a California resident, you have the following rights:</p>
        <ul>
          <li>Right to know what personal information is collected</li>
          <li>Right to delete personal information</li>
          <li>Right to opt-out of the sale of personal information</li>
          <li>Right to non-discrimination for exercising your rights</li>
        </ul>
      `
    },
    {
      condition: (data) => data.childrenData,
      content: `
        <h2>Children's Privacy (COPPA)</h2>
        <p>Our website may collect information from children under 13. We comply with the Children's Online Privacy Protection Act (COPPA). Parents can review, delete, or refuse further collection of their child's information by contacting us.</p>
      `
    },
    {
      condition: (data) => !!data.dataRetention,
      content: `
        <h2>Data Retention</h2>
        <p>We retain your personal information for {{dataRetention}} or until you request deletion, whichever comes first. Some information may be retained longer if required by law.</p>
      `
    }
  ],

  cookiePolicy: [
    {
      condition: () => true,
      content: `
        <h1>Cookie Policy</h1>
        <p><strong>Last updated:</strong> ${new Date().toLocaleDateString()}</p>
        <p>This Cookie Policy explains how {{companyName}} uses cookies and similar technologies on {{websiteUrl}}.</p>
        
        <h2>What Are Cookies</h2>
        <p>Cookies are small text files that are stored on your device when you visit a website. They help websites function properly and provide information about how the website is being used.</p>
      `
    },
    {
      condition: (data) => data.analytics || data.googleAnalytics,
      content: `
        <h2>Analytics Cookies</h2>
        <p>We use analytics cookies to understand how visitors interact with our website. These cookies collect information such as:</p>
        <ul>
          <li>Pages visited and time spent on each page</li>
          <li>How you arrived at our website</li>
          <li>What device and browser you're using</li>
        </ul>
      `
    },
    {
      condition: (data) => data.facebookPixel,
      content: `
        <h2>Marketing Cookies</h2>
        <p>We use marketing cookies to show you relevant advertisements and measure the effectiveness of our marketing campaigns. These cookies may track your browsing behavior across different websites.</p>
      `
    }
  ],

  termsOfService: [
    {
      condition: () => true,
      content: `
        <h1>Terms of Service</h1>
        <p><strong>Last updated:</strong> ${new Date().toLocaleDateString()}</p>
        <p>These Terms of Service govern your use of {{websiteUrl}} operated by {{companyName}}.</p>
        
        <h2>Acceptance of Terms</h2>
        <p>By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement.</p>
      `
    },
    {
      condition: (data) => data.ecommerce,
      content: `
        <h2>Products and Services</h2>
        <p>We reserve the right to refuse service to anyone for any reason at any time. Product prices are subject to change without notice.</p>
        
        <h2>Payment Terms</h2>
        <p>Payment is due at the time of purchase. We accept various payment methods as displayed during checkout.</p>
      `
    },
    {
      condition: (data) => data.userAccounts,
      content: `
        <h2>User Accounts</h2>
        <p>You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.</p>
      `
    }
  ]
}

function generatePolicyFromTemplate(
  templateKey: keyof PolicyTemplate,
  formData: PolicyFormData,
  websiteUrl: string
): string {
  const template = policyTemplates[templateKey]
  let content = ''

  for (const section of template) {
    if (section.condition(formData)) {
      content += section.content
    }
  }

  // Replace placeholders with actual data
  content = content
    .replace(/{{companyName}}/g, formData.companyName || '[Company Name]')
    .replace(/{{websiteUrl}}/g, websiteUrl)
    .replace(/{{contactEmail}}/g, formData.contactEmail || '[Contact Email]')
    .replace(/{{businessAddress}}/g, formData.businessAddress || '[Business Address]')
    .replace(/{{phoneNumber}}/g, formData.phoneNumber ? `<li>By phone: ${formData.phoneNumber}</li>` : '')
    .replace(/{{dataRetention}}/g, formData.dataRetention.replace('-', ' ') || '2 years')

  return content
}

export async function POST(request: NextRequest) {
  try {
    const { websiteId, formData } = await request.json()

    // In production, fetch website URL from database
    const websiteUrl = 'https://example.com' // Mock URL

    // Generate policies using the template engine
    const policies = {
      privacyPolicy: generatePolicyFromTemplate('privacyPolicy', formData, websiteUrl),
      cookiePolicy: generatePolicyFromTemplate('cookiePolicy', formData, websiteUrl),
      termsOfService: generatePolicyFromTemplate('termsOfService', formData, websiteUrl)
    }

    return NextResponse.json({ policies })
  } catch (error) {
    console.error('Error generating policies:', error)
    return NextResponse.json(
      { error: 'Failed to generate policies' },
      { status: 500 }
    )
  }
}
