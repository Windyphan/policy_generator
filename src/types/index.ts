export interface Website {
  id: string
  name: string
  url: string
  status: 'compliant' | 'needs-review' | 'action-required'
  consentRate: number
  lastScan: string
  visitors: number
  cookies?: Array<{
    name: string
    domain: string
    category: string
    provider: string
    description: string
    duration: string
  }>
  banner?: {
    style: string
    primaryColor: string
    textColor: string
    title: string
    message: string
    acceptText: string
    declineText: string
    showDecline: boolean
  }
}

export interface PolicyFormData {
  // Step 1: Company Information
  companyName: string
  businessAddress: string
  contactEmail: string
  phoneNumber: string

  // Step 2: Data Collection
  userAccounts: boolean
  contactForms: boolean
  newsletter: boolean
  ecommerce: boolean
  analytics: boolean

  // Step 3: Third-Party Services
  googleAnalytics: boolean
  facebookPixel: boolean
  stripe: boolean
  mailchimp: boolean
  hubspot: boolean

  // Step 4: Additional Options
  jurisdiction: string
  childrenData: boolean
  dataRetention: string
}

export interface Cookie {
  name: string
  domain: string
  category: 'necessary' | 'analytics' | 'marketing' | 'functional'
  provider: string
  description: string
  duration: string
}

export interface ScanResult {
  websiteId: string
  cookies: Cookie[]
  trackers: string[]
  scanDate: string
  status: 'completed' | 'in-progress' | 'failed'
}
