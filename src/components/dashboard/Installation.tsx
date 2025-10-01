'use client'

import { useState, useEffect } from 'react'
import {
  ClipboardDocumentIcon,
  CheckIcon,
  CodeBracketIcon,
  GlobeAltIcon,
  ExclamationTriangleIcon,
  ShieldCheckIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline'
import { Website } from '@/types'

interface InstallationProps {
  website: Website
}

export default function Installation({ website }: InstallationProps) {
  const [scriptCode, setScriptCode] = useState('')
  const [isCopied, setIsCopied] = useState(false)
  const [isVerifying, setIsVerifying] = useState(false)
  const [verificationStatus, setVerificationStatus] = useState<'pending' | 'verified' | 'failed' | null>(null)
  const [verificationError, setVerificationError] = useState('')

  useEffect(() => {
    generateScript()
  }, [website.id])

  const generateScript = async () => {
    try {
      const response = await fetch('/api/installation/generate-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ websiteId: website.id })
      })

      if (response.ok) {
        const result = await response.json()
        setScriptCode(result.script)
      }
    } catch (error) {
      console.error('Error generating script:', error)
    }
  }

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(scriptCode)
      setIsCopied(true)
      setTimeout(() => setIsCopied(false), 2000)
    } catch (error) {
      console.error('Failed to copy:', error)
    }
  }

  const verifyInstallation = async () => {
    setIsVerifying(true)
    setVerificationStatus('pending')
    setVerificationError('')

    try {
      const response = await fetch('/api/installation/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          websiteId: website.id,
          url: website.url
        })
      })

      const result = await response.json()

      if (result.verified) {
        setVerificationStatus('verified')
      } else {
        setVerificationStatus('failed')
        setVerificationError(result.error || 'Script not found on your website')
      }
    } catch (error) {
      setVerificationStatus('failed')
      setVerificationError('Unable to verify installation. Please check your website URL.')
    }

    setIsVerifying(false)
  }

  const getStatusIcon = () => {
    switch (verificationStatus) {
      case 'verified':
        return <CheckIcon className="w-5 h-5 text-green-600" />
      case 'failed':
        return <ExclamationTriangleIcon className="w-5 h-5 text-red-600" />
      case 'pending':
        return <ArrowPathIcon className="w-5 h-5 text-blue-600 animate-spin" />
      default:
        return <GlobeAltIcon className="w-5 h-5 text-gray-400" />
    }
  }

  const getStatusMessage = () => {
    switch (verificationStatus) {
      case 'verified':
        return {
          title: 'Installation Verified!',
          message: 'The consent banner script is properly installed on your website.',
          color: 'text-green-600'
        }
      case 'failed':
        return {
          title: 'Installation Not Detected',
          message: verificationError || 'We could not find the script on your website.',
          color: 'text-red-600'
        }
      case 'pending':
        return {
          title: 'Verifying Installation...',
          message: 'Checking your website for the consent banner script.',
          color: 'text-blue-600'
        }
      default:
        return {
          title: 'Ready to Install',
          message: 'Copy and paste the script below into your website.',
          color: 'text-gray-600'
        }
    }
  }

  const statusInfo = getStatusMessage()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Installation</h3>
          <p className="text-sm text-gray-600">
            Add the consent banner to your website with a single script tag
          </p>
        </div>
        <button
          onClick={verifyInstallation}
          disabled={isVerifying}
          className="btn-secondary disabled:opacity-50 flex items-center"
        >
          {isVerifying ? (
            <ArrowPathIcon className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <ShieldCheckIcon className="w-4 h-4 mr-2" />
          )}
          Verify Installation
        </button>
      </div>

      {/* Status Card */}
      <div className="bg-white border rounded-lg p-6">
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0">
            {getStatusIcon()}
          </div>
          <div className="flex-1">
            <h4 className={`text-lg font-medium ${statusInfo.color}`}>
              {statusInfo.title}
            </h4>
            <p className="text-sm text-gray-600 mt-1">
              {statusInfo.message}
            </p>
            {verificationStatus === 'verified' && (
              <div className="mt-3 text-sm text-gray-600">
                <p>✓ Script detected and properly configured</p>
                <p>✓ Banner configuration loaded successfully</p>
                <p>✓ Cookie consent system is active</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Installation Steps */}
      <div className="bg-white border rounded-lg">
        <div className="px-6 py-4 border-b">
          <h4 className="text-lg font-medium text-gray-900">Installation Instructions</h4>
        </div>
        <div className="p-6">
          <div className="space-y-6">
            {/* Step 1 */}
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium">
                1
              </div>
              <div className="flex-1">
                <h5 className="text-sm font-medium text-gray-900 mb-2">Copy the Script Tag</h5>
                <p className="text-sm text-gray-600 mb-3">
                  Copy the generated script tag below. This contains your unique website ID and configuration.
                </p>

                <div className="relative">
                  <pre className="bg-gray-50 border rounded-lg p-4 text-sm font-mono overflow-x-auto">
                    <code>{scriptCode}</code>
                  </pre>
                  <button
                    onClick={copyToClipboard}
                    className="absolute top-3 right-3 p-2 bg-white border rounded-md hover:bg-gray-50 transition-colors"
                    title="Copy to clipboard"
                  >
                    {isCopied ? (
                      <CheckIcon className="w-4 h-4 text-green-600" />
                    ) : (
                      <ClipboardDocumentIcon className="w-4 h-4 text-gray-600" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium">
                2
              </div>
              <div className="flex-1">
                <h5 className="text-sm font-medium text-gray-900 mb-2">Add to Your Website</h5>
                <p className="text-sm text-gray-600 mb-3">
                  Paste the script tag into the <code className="bg-gray-100 px-1 rounded">&lt;head&gt;</code> section of your HTML template, before the closing <code className="bg-gray-100 px-1 rounded">&lt;/head&gt;</code> tag.
                </p>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h6 className="text-sm font-medium text-blue-900 mb-2">Platform-Specific Instructions:</h6>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li><strong>WordPress:</strong> Add to theme's header.php or use a header/footer plugin</li>
                    <li><strong>Shopify:</strong> Add to theme.liquid in the &lt;head&gt; section</li>
                    <li><strong>Squarespace:</strong> Go to Settings → Advanced → Code Injection → Header</li>
                    <li><strong>Wix:</strong> Use the Custom Code app to add to site header</li>
                    <li><strong>Custom HTML:</strong> Add directly to your HTML template's &lt;head&gt; section</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium">
                3
              </div>
              <div className="flex-1">
                <h5 className="text-sm font-medium text-gray-900 mb-2">Verify Installation</h5>
                <p className="text-sm text-gray-600 mb-3">
                  Click the "Verify Installation" button above to check if the script is properly installed and working on your website.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Script Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border rounded-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <CodeBracketIcon className="w-5 h-5 text-gray-400" />
            <h4 className="text-lg font-medium text-gray-900">How It Works</h4>
          </div>
          <ul className="text-sm text-gray-600 space-y-2">
            <li>• Loads asynchronously without blocking your website</li>
            <li>• Automatically shows the consent banner to new visitors</li>
            <li>• Remembers user preferences across visits</li>
            <li>• Blocks non-essential cookies until consent is given</li>
            <li>• Updates automatically when you change settings</li>
          </ul>
        </div>

        <div className="bg-white border rounded-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <ShieldCheckIcon className="w-5 h-5 text-green-500" />
            <h4 className="text-lg font-medium text-gray-900">Privacy & Performance</h4>
          </div>
          <ul className="text-sm text-gray-600 space-y-2">
            <li>• Hosted on high-speed CDN for fast loading</li>
            <li>• No tracking or data collection by our script</li>
            <li>• GDPR and CCPA compliant by design</li>
            <li>• Minimal impact on page load speed (&lt;5kb)</li>
            <li>• Works with all modern browsers</li>
          </ul>
        </div>
      </div>

      {/* Troubleshooting */}
      <div className="bg-gray-50 border rounded-lg p-6">
        <h4 className="text-lg font-medium text-gray-900 mb-4">Troubleshooting</h4>
        <div className="space-y-4">
          <div>
            <h5 className="text-sm font-medium text-gray-900">Banner not appearing?</h5>
            <ul className="text-sm text-gray-600 mt-1 space-y-1">
              <li>• Check that the script is in the &lt;head&gt; section, not the body</li>
              <li>• Clear your browser cache and cookies</li>
              <li>• Try viewing in an incognito/private browser window</li>
              <li>• Ensure there are no JavaScript errors in the console</li>
            </ul>
          </div>

          <div>
            <h5 className="text-sm font-medium text-gray-900">Need help?</h5>
            <p className="text-sm text-gray-600 mt-1">
              Contact our support team if you're having trouble with installation. We're here to help you get compliant quickly.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
