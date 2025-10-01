export interface Website {
  id: string
  userId?: string
  name: string
  url: string
  status: 'pending_scan' | 'scan_complete' | 'compliant' | 'needs-review' | 'action-required' | 'review_required'
  scanProgress?: number
  currentStep?: string
  consentRate?: number
  lastScan?: string
  visitors?: number
  createdAt?: string
  cookies?: Cookie[]
  banner?: {
    style: 'bottom-bar' | 'top-bar' | 'modal' | 'corner-popup'
    primaryColor: string
    textColor: string
    backgroundColor: string
    title: string
    message: string
    acceptText: string
    declineText: string
    showDecline: boolean
    showSettings: boolean
    position: 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right'
    animation: 'fade' | 'slide' | 'bounce'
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

export interface ScanJob {
  id: string
  websiteId: string
  url: string
  status: 'queued' | 'in-progress' | 'completed' | 'failed'
  createdAt: string
  completedAt?: string
  error?: string
}
