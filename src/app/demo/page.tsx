'use client'

import Script from 'next/script'

export default function DemoPage() {
  const showBanner = () => {
    if (typeof window !== 'undefined' && (window as any).ComplianceKit) {
      (window as any).ComplianceKit.showBanner()
    }
  }

  const resetAndReload = () => {
    if (typeof window !== 'undefined') {
      document.cookie = 'compliancekit_consent=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;'
      window.location.reload()
    }
  }

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        {/* Demo Website Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <div className="flex items-center">
                <h1 className="text-2xl font-bold text-gray-900">Demo Store</h1>
                <span className="ml-3 text-sm text-gray-500 bg-blue-100 px-2 py-1 rounded">
                  ComplianceKit Demo
                </span>
              </div>
              <nav className="hidden md:flex space-x-8">
                <a href="#" className="text-gray-600 hover:text-gray-900">Home</a>
                <a href="#" className="text-gray-600 hover:text-gray-900">Products</a>
                <a href="#" className="text-gray-600 hover:text-gray-900">About</a>
                <a href="#" className="text-gray-600 hover:text-gray-900">Contact</a>
              </nav>
            </div>
          </div>
        </header>

        {/* Demo Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Hero Section */}
          <div className="text-center py-12 mb-8">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Cookie Consent Banner Demo
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              This page demonstrates how the ComplianceKit cookie consent banner appears
              on your website. The banner will show automatically for first-time visitors
              and handle all cookie compliance requirements.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={showBanner}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Show Banner Again
              </button>
              <button
                onClick={resetAndReload}
                className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors"
              >
                Reset & Reload
              </button>
            </div>
          </div>

          {/* Demo Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                🍪 Cookie Detection
              </h3>
              <p className="text-gray-600">
                Automatically scans and categorizes all cookies on your website,
                including third-party tracking scripts.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                🎨 Custom Design
              </h3>
              <p className="text-gray-600">
                Fully customizable banner design that matches your website's
                branding and user experience.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                ⚡ Performance
              </h3>
              <p className="text-gray-600">
                Lightweight script (&lt;5kb) that loads asynchronously without
                affecting your page speed.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                🔒 Compliance
              </h3>
              <p className="text-gray-600">
                GDPR, CCPA, and other privacy law compliant with automatic
                script blocking until consent is given.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                📱 Responsive
              </h3>
              <p className="text-gray-600">
                Works perfectly on desktop, tablet, and mobile devices with
                touch-friendly interactions.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                📊 Analytics
              </h3>
              <p className="text-gray-600">
                Track consent rates and cookie preferences to optimize your
                compliance strategy.
              </p>
            </div>
          </div>

          {/* Simulated Tracking Scripts Section */}
          <div className="bg-white p-8 rounded-lg shadow-sm border mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Simulated Third-Party Scripts
            </h3>
            <p className="text-gray-600 mb-6">
              This demo page includes simulated tracking scripts that would normally
              be blocked until consent is given. Open your browser's developer console
              to see the script blocking in action.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 rounded border">
                <div className="flex items-center mb-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                  <span className="font-medium">Google Analytics</span>
                </div>
                <p className="text-sm text-gray-600">Blocked until consent</p>
              </div>

              <div className="p-4 bg-gray-50 rounded border">
                <div className="flex items-center mb-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                  <span className="font-medium">Facebook Pixel</span>
                </div>
                <p className="text-sm text-gray-600">Blocked until consent</p>
              </div>
            </div>
          </div>

          {/* Technical Details */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-900 mb-3">
              How It Works
            </h3>
            <ul className="text-blue-800 space-y-2">
              <li>1. Script loads asynchronously when page starts rendering</li>
              <li>2. Checks for existing consent cookie in visitor's browser</li>
              <li>3. If no consent found, blocks tracking scripts and shows banner</li>
              <li>4. Fetches your custom banner configuration from our API</li>
              <li>5. Records user's choice and manages cookie preferences</li>
              <li>6. Unblocks approved scripts after consent is given</li>
            </ul>
          </div>
        </main>
      </div>

      {/* ComplianceKit Script */}
      <Script
        src="/script.js"
        strategy="afterInteractive"
        data-site-id="w_1"
      />
    </>
  )
}
