'use client'

import { useState } from 'react'
import {
  DocumentTextIcon,
  ClipboardDocumentIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  CodeBracketIcon,
  GlobeAltIcon,
  ShieldCheckIcon,
  ArrowRightIcon,
  CloudArrowDownIcon,
  ClockIcon
} from '@heroicons/react/24/outline'
import { Website } from '@/types'

interface InstallationProps {
  website: Website
}

export default function Installation({ website }: InstallationProps) {
  const [activeStep, setActiveStep] = useState(1)
  const [copiedCode, setCopiedCode] = useState<string | null>(null)

  const copyToClipboard = (code: string, type: string) => {
    navigator.clipboard.writeText(code).then(() => {
      setCopiedCode(type)
      setTimeout(() => setCopiedCode(null), 2000)
    })
  }

  const bannerScript = `<!-- ComplianceKit Cookie Consent Banner -->
<script>
(function() {
  const config = {
    style: '${website.banner?.style || 'bottom-bar'}',
    primaryColor: '${website.banner?.primaryColor || '#3b82f6'}',
    textColor: '${website.banner?.textColor || '#ffffff'}',
    title: '${website.banner?.title || 'We use cookies'}',
    message: '${website.banner?.message || 'This website uses cookies to enhance your browsing experience.'}',
    acceptText: '${website.banner?.acceptText || 'Accept All'}',
    declineText: '${website.banner?.declineText || 'Decline'}',
    showDecline: ${website.banner?.showDecline || true}
  };
  
  // Create and inject banner
  const createBanner = () => {
    const banner = document.createElement('div');
    banner.id = 'compliance-kit-banner';
    banner.style.cssText = getBannerStyles();
    banner.innerHTML = getBannerHTML();
    return banner;
  };

  const getBannerStyles = () => {
    const baseStyles = \`
      position: fixed; z-index: 10000;
      background-color: \${config.primaryColor};
      color: \${config.textColor};
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      transition: all 0.3s ease;
    \`;
    
    const positions = {
      'bottom-bar': 'bottom: 0; left: 0; right: 0; padding: 16px;',
      'top-bar': 'top: 0; left: 0; right: 0; padding: 16px;',
      'corner-box': 'bottom: 20px; right: 20px; max-width: 350px; padding: 20px; border-radius: 8px;',
      'center-modal': 'top: 50%; left: 50%; transform: translate(-50%, -50%); max-width: 500px; padding: 24px; border-radius: 12px;'
    };
    
    return baseStyles + positions[config.style];
  };

  const getBannerHTML = () => {
    return \`
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap;">
        <div style="flex: 1; min-width: 200px;">
          <h3 style="margin: 0 0 8px 0; font-size: 16px; font-weight: 600;">\${config.title}</h3>
          <p style="margin: 0; font-size: 14px; opacity: 0.9; line-height: 1.4;">\${config.message}</p>
        </div>
        <div style="display: flex; gap: 8px; flex-wrap: wrap;">
          \${config.showDecline ? \`
            <button onclick="declineCookies()" style="padding: 8px 16px; border: 1px solid currentColor; background: transparent; color: inherit; font-size: 14px; border-radius: 4px; cursor: pointer;">
              \${config.declineText}
            </button>
          \` : ''}
          <button onclick="acceptCookies()" style="padding: 8px 16px; border: none; background: rgba(255,255,255,0.2); color: inherit; font-size: 14px; border-radius: 4px; cursor: pointer; font-weight: 500;">
            \${config.acceptText}
          </button>
        </div>
      </div>
    \`;
  };

  // Cookie management
  window.acceptCookies = () => {
    setCookie('cookie-consent', 'accepted', 365);
    enableTracking();
    hideBanner();
  };

  window.declineCookies = () => {
    setCookie('cookie-consent', 'declined', 365);
    disableTracking();
    hideBanner();
  };

  const setCookie = (name, value, days) => {
    const expires = new Date(Date.now() + days * 864e5).toUTCString();
    document.cookie = name + '=' + encodeURIComponent(value) + '; expires=' + expires + '; path=/';
  };

  const getCookie = (name) => {
    return document.cookie.split('; ').find(row => row.startsWith(name + '='))?.split('=')[1];
  };

  const enableTracking = () => {
    // Google Analytics consent
    if (typeof gtag !== 'undefined') {
      gtag('consent', 'update', {
        'analytics_storage': 'granted',
        'ad_storage': 'granted'
      });
    }
    
    // Enable deferred scripts
    document.querySelectorAll('script[data-consent]').forEach(script => {
      const newScript = document.createElement('script');
      Array.from(script.attributes).forEach(attr => {
        if (attr.name !== 'data-consent') {
          newScript.setAttribute(attr.name, attr.value);
        }
      });
      newScript.innerHTML = script.innerHTML;
      script.parentNode.replaceChild(newScript, script);
    });
  };

  const disableTracking = () => {
    if (typeof gtag !== 'undefined') {
      gtag('consent', 'update', {
        'analytics_storage': 'denied',
        'ad_storage': 'denied'
      });
    }
  };

  const hideBanner = () => {
    const banner = document.getElementById('compliance-kit-banner');
    if (banner) {
      banner.style.opacity = '0';
      setTimeout(() => banner.remove(), 300);
    }
  };

  // Initialize
  if (!getCookie('cookie-consent')) {
    const banner = createBanner();
    document.body.appendChild(banner);
  } else if (getCookie('cookie-consent') === 'accepted') {
    enableTracking();
  }
})();
</script>`

  const googleAnalyticsCode = `<!-- Google Analytics with Consent Mode -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  
  // Set default consent mode
  gtag('consent', 'default', {
    'analytics_storage': 'denied',
    'ad_storage': 'denied'
  });
  
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>`

  const facebookPixelCode = `<!-- Facebook Pixel with Consent -->
<script data-consent="marketing">
  !function(f,b,e,v,n,t,s)
  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
  n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t,s)}(window, document,'script',
  'https://connect.facebook.net/en_US/fbevents.js');
  
  fbq('init', 'YOUR_PIXEL_ID');
  fbq('track', 'PageView');
</script>`

  const verificationSteps = [
    {
      title: 'Check Banner Appearance',
      description: 'Visit your website in an incognito/private browser window',
      status: 'pending'
    },
    {
      title: 'Test Accept Button',
      description: 'Click "Accept" and verify tracking scripts load',
      status: 'pending'
    },
    {
      title: 'Test Decline Button',
      description: 'Test in new session - click "Decline" and verify tracking is blocked',
      status: 'pending'
    },
    {
      title: 'Verify Persistence',
      description: 'Refresh page - banner should not reappear after choice is made',
      status: 'pending'
    }
  ]

  const installationSteps = [
    {
      title: 'Add Cookie Banner Script',
      description: 'Copy and paste the banner script into your website\'s <head> section',
      component: 'banner'
    },
    {
      title: 'Configure Tracking Scripts',
      description: 'Update your analytics and marketing scripts to respect consent',
      component: 'tracking'
    },
    {
      title: 'Test Implementation',
      description: 'Verify everything works correctly before going live',
      component: 'testing'
    },
    {
      title: 'Go Live',
      description: 'Deploy to production and monitor compliance',
      component: 'deploy'
    }
  ]

  const renderStepContent = () => {
    switch (activeStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start">
                <ShieldCheckIcon className="w-5 h-5 text-blue-600 mt-0.5 mr-3" />
                <div>
                  <h4 className="text-sm font-medium text-blue-800">Cookie Consent Banner</h4>
                  <p className="text-sm text-blue-700 mt-1">
                    This script creates a customizable cookie consent banner that appears to new visitors and manages their consent preferences.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-3">Installation Instructions</h4>
              <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700 mb-4">
                <li>Copy the script code below</li>
                <li>Paste it into your website's <code className="bg-gray-100 px-1 rounded">&lt;head&gt;</code> section</li>
                <li>Replace any placeholder values if needed</li>
                <li>Save and publish your changes</li>
              </ol>
            </div>

            <div className="relative">
              <div className="flex items-center justify-between mb-2">
                <h5 className="text-sm font-medium text-gray-900">Cookie Banner Script</h5>
                <button
                  onClick={() => copyToClipboard(bannerScript, 'banner')}
                  className="flex items-center text-sm text-blue-600 hover:text-blue-700"
                >
                  <ClipboardDocumentIcon className="w-4 h-4 mr-1" />
                  {copiedCode === 'banner' ? 'Copied!' : 'Copy Code'}
                </button>
              </div>
              <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-xs overflow-x-auto max-h-96 overflow-y-auto">
                <code>{bannerScript}</code>
              </pre>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex items-start">
                <ExclamationTriangleIcon className="w-5 h-5 text-yellow-600 mt-0.5 mr-3" />
                <div>
                  <h4 className="text-sm font-medium text-yellow-800">Important: Update Your Tracking Scripts</h4>
                  <p className="text-sm text-yellow-700 mt-1">
                    To comply with privacy laws, your analytics and marketing scripts must respect user consent choices.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-medium text-gray-900 mb-3">Google Analytics with Consent Mode</h4>
                <p className="text-sm text-gray-600 mb-3">
                  Replace your existing Google Analytics code with this consent-aware version:
                </p>
                <div className="relative">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-gray-500">Remember to replace GA_MEASUREMENT_ID with your actual ID</span>
                    <button
                      onClick={() => copyToClipboard(googleAnalyticsCode, 'ga')}
                      className="flex items-center text-sm text-blue-600 hover:text-blue-700"
                    >
                      <ClipboardDocumentIcon className="w-4 h-4 mr-1" />
                      {copiedCode === 'ga' ? 'Copied!' : 'Copy Code'}
                    </button>
                  </div>
                  <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-xs overflow-x-auto">
                    <code>{googleAnalyticsCode}</code>
                  </pre>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-900 mb-3">Facebook Pixel with Consent</h4>
                <p className="text-sm text-gray-600 mb-3">
                  Add the <code className="bg-gray-100 px-1 rounded">data-consent="marketing"</code> attribute to defer loading:
                </p>
                <div className="relative">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-gray-500">Replace YOUR_PIXEL_ID with your Facebook Pixel ID</span>
                    <button
                      onClick={() => copyToClipboard(facebookPixelCode, 'fb')}
                      className="flex items-center text-sm text-blue-600 hover:text-blue-700"
                    >
                      <ClipboardDocumentIcon className="w-4 h-4 mr-1" />
                      {copiedCode === 'fb' ? 'Copied!' : 'Copy Code'}
                    </button>
                  </div>
                  <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-xs overflow-x-auto">
                    <code>{facebookPixelCode}</code>
                  </pre>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <h5 className="text-sm font-medium text-gray-900 mb-2">General Rule</h5>
                <p className="text-sm text-gray-700">
                  For any other tracking scripts, add one of these attributes:
                </p>
                <ul className="text-sm text-gray-600 mt-2 space-y-1">
                  <li><code className="bg-gray-100 px-1 rounded">data-consent="analytics"</code> - For analytics tools</li>
                  <li><code className="bg-gray-100 px-1 rounded">data-consent="marketing"</code> - For advertising/marketing tools</li>
                </ul>
              </div>
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-start">
                <CheckCircleIcon className="w-5 h-5 text-green-600 mt-0.5 mr-3" />
                <div>
                  <h4 className="text-sm font-medium text-green-800">Testing Your Implementation</h4>
                  <p className="text-sm text-green-700 mt-1">
                    Before going live, thoroughly test your cookie consent system to ensure compliance.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-4">Verification Checklist</h4>
              <div className="space-y-3">
                {verificationSteps.map((step, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className="flex-shrink-0 mt-0.5">
                      <div className="w-5 h-5 rounded-full border-2 border-gray-300 flex items-center justify-center">
                        <span className="text-xs text-gray-600">{index + 1}</span>
                      </div>
                    </div>
                    <div>
                      <h5 className="text-sm font-medium text-gray-900">{step.title}</h5>
                      <p className="text-sm text-gray-600">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h5 className="text-sm font-medium text-blue-800 mb-2">Testing Tools</h5>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Use browser Developer Tools (F12) to check network requests</li>
                <li>• Test in multiple browsers and devices</li>
                <li>• Verify with privacy extensions like Ghostery or uBlock Origin</li>
                <li>• Use Google Tag Assistant for Google Analytics testing</li>
              </ul>
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center py-8">
              <CheckCircleIcon className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Ready to Go Live!</h3>
              <p className="text-gray-600 mb-6">Your cookie consent system is configured and tested.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Post-Launch Monitoring</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-center">
                    <CheckCircleIcon className="w-4 h-4 text-green-500 mr-2" />
                    Monitor consent rates in your dashboard
                  </li>
                  <li className="flex items-center">
                    <CheckCircleIcon className="w-4 h-4 text-green-500 mr-2" />
                    Check analytics data collection
                  </li>
                  <li className="flex items-center">
                    <CheckCircleIcon className="w-4 h-4 text-green-500 mr-2" />
                    Review user feedback and complaints
                  </li>
                  <li className="flex items-center">
                    <CheckCircleIcon className="w-4 h-4 text-green-500 mr-2" />
                    Stay updated on privacy law changes
                  </li>
                </ul>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Ongoing Compliance</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-center">
                    <ClockIcon className="w-4 h-4 text-blue-500 mr-2" />
                    Schedule monthly cookie scans
                  </li>
                  <li className="flex items-center">
                    <ClockIcon className="w-4 h-4 text-blue-500 mr-2" />
                    Update policies when you add new services
                  </li>
                  <li className="flex items-center">
                    <ClockIcon className="w-4 h-4 text-blue-500 mr-2" />
                    Review consent banner performance
                  </li>
                  <li className="flex items-center">
                    <ClockIcon className="w-4 h-4 text-blue-500 mr-2" />
                    Keep documentation up to date
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
              <h4 className="text-lg font-semibold text-green-800 mb-2">🎉 Congratulations!</h4>
              <p className="text-green-700">
                Your website is now compliant with major privacy regulations including GDPR, CCPA, and more.
              </p>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Easy Installation</h2>
          <p className="text-gray-600">Get your cookie consent banner up and running in minutes</p>
        </div>
        <div className="flex items-center space-x-2">
          <CloudArrowDownIcon className="w-5 h-5 text-gray-400" />
          <span className="text-sm text-gray-600">Single script tag installation</span>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          {installationSteps.map((step, index) => (
            <div key={index} className="flex items-center">
              <div className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    activeStep > index + 1
                      ? 'bg-green-500 text-white'
                      : activeStep === index + 1
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {activeStep > index + 1 ? '✓' : index + 1}
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-900">{step.title}</p>
                  <p className="text-xs text-gray-500">{step.description}</p>
                </div>
              </div>
              {index < installationSteps.length - 1 && (
                <ArrowRightIcon className="w-5 h-5 text-gray-400 mx-4" />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="border-t border-gray-200 pt-6">
          {renderStepContent()}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between pt-6 border-t border-gray-200 mt-6">
          <button
            onClick={() => setActiveStep(Math.max(1, activeStep - 1))}
            disabled={activeStep === 1}
            className={`flex items-center px-4 py-2 text-sm font-medium rounded-md ${
              activeStep === 1
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-gray-700 bg-white border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Previous
          </button>

          <div className="text-sm text-gray-500">
            Step {activeStep} of {installationSteps.length}
          </div>

          <button
            onClick={() => setActiveStep(Math.min(installationSteps.length, activeStep + 1))}
            disabled={activeStep === installationSteps.length}
            className={`flex items-center px-4 py-2 text-sm font-medium rounded-md ${
              activeStep === installationSteps.length
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-white bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {activeStep === installationSteps.length ? 'Complete' : 'Next'}
          </button>
        </div>
      </div>

      {/* Quick Reference */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Reference</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h4 className="text-sm font-medium text-gray-900 mb-2">Platform Guides</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• WordPress: Add to theme's header.php</li>
              <li>• Shopify: Add to theme.liquid</li>
              <li>• Squarespace: Code Injection settings</li>
              <li>• Wix: Custom Code in site settings</li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-900 mb-2">Common Issues</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Banner not showing: Check script placement</li>
              <li>• Styling conflicts: Adjust z-index values</li>
              <li>• Mobile display: Test responsive design</li>
              <li>• Script errors: Validate HTML syntax</li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-900 mb-2">Support Resources</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Documentation & guides</li>
              <li>• Video tutorials</li>
              <li>• Community forum</li>
              <li>• Developer API reference</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
