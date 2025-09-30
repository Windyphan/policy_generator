'use client'

import { useState, useEffect } from 'react'
import {
  EyeIcon,
  PaintBrushIcon,
  Cog6ToothIcon,
  DocumentTextIcon,
  SwatchIcon,
  DevicePhoneMobileIcon,
  ComputerDesktopIcon,
  CheckCircleIcon,
  ClipboardDocumentIcon
} from '@heroicons/react/24/outline'
import { Website } from '@/types'

interface ConsentBannerProps {
  website: Website
}

export default function ConsentBanner({ website }: ConsentBannerProps) {
  const [bannerConfig, setBannerConfig] = useState(website.banner || {
    style: 'bottom-bar',
    primaryColor: '#3b82f6',
    textColor: '#ffffff',
    title: 'We use cookies',
    message: 'This website uses cookies to enhance your browsing experience and provide personalized content. By continuing to use this site, you consent to our use of cookies.',
    acceptText: 'Accept All',
    declineText: 'Decline',
    showDecline: true
  })

  const [activeTab, setActiveTab] = useState('design')
  const [previewDevice, setPreviewDevice] = useState('desktop')
  const [showCodeModal, setShowCodeModal] = useState(false)

  const updateConfig = (key: string, value: any) => {
    setBannerConfig(prev => ({ ...prev, [key]: value }))
  }

  const bannerStyles = [
    {
      id: 'bottom-bar',
      name: 'Bottom Bar',
      description: 'Fixed bar at the bottom of the page',
      preview: 'bg-gray-200 h-16 w-full flex items-center justify-center text-xs border-t-2 border-blue-500'
    },
    {
      id: 'top-bar',
      name: 'Top Bar',
      description: 'Fixed bar at the top of the page',
      preview: 'bg-gray-200 h-16 w-full flex items-center justify-center text-xs border-b-2 border-blue-500'
    },
    {
      id: 'corner-box',
      name: 'Corner Box',
      description: 'Small box in the corner',
      preview: 'bg-gray-200 h-32 w-48 rounded-lg flex items-center justify-center text-xs border-2 border-blue-500'
    },
    {
      id: 'center-modal',
      name: 'Center Modal',
      description: 'Modal dialog in the center',
      preview: 'bg-gray-200 h-40 w-64 rounded-lg flex items-center justify-center text-xs border-2 border-blue-500 shadow-lg'
    },
    {
      id: 'slide-in',
      name: 'Slide In',
      description: 'Slides in from the side',
      preview: 'bg-gray-200 h-48 w-56 rounded-l-lg flex items-center justify-center text-xs border-l-4 border-blue-500'
    }
  ]

  const presetColors = [
    { name: 'Blue', primary: '#3b82f6', text: '#ffffff' },
    { name: 'Green', primary: '#10b981', text: '#ffffff' },
    { name: 'Purple', primary: '#8b5cf6', text: '#ffffff' },
    { name: 'Red', primary: '#ef4444', text: '#ffffff' },
    { name: 'Orange', primary: '#f97316', text: '#ffffff' },
    { name: 'Teal', primary: '#14b8a6', text: '#ffffff' },
    { name: 'Dark', primary: '#1f2937', text: '#ffffff' },
    { name: 'Light', primary: '#f3f4f6', text: '#374151' }
  ]

  const generateScript = () => {
    return `<!-- ComplianceKit Cookie Consent Banner -->
<script>
(function() {
  const config = ${JSON.stringify(bannerConfig, null, 2)};
  
  // Create banner HTML
  const createBanner = () => {
    const banner = document.createElement('div');
    banner.id = 'compliance-kit-banner';
    banner.style.cssText = getBannerStyles();
    banner.innerHTML = getBannerHTML();
    return banner;
  };

  const getBannerStyles = () => {
    const baseStyles = \`
      position: fixed;
      z-index: 10000;
      background-color: \${config.primaryColor};
      color: \${config.textColor};
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      transition: all 0.3s ease;
    \`;
    
    const positionStyles = {
      'bottom-bar': 'bottom: 0; left: 0; right: 0; padding: 16px;',
      'top-bar': 'top: 0; left: 0; right: 0; padding: 16px;',
      'corner-box': 'bottom: 20px; right: 20px; max-width: 350px; padding: 20px; border-radius: 8px;',
      'center-modal': 'top: 50%; left: 50%; transform: translate(-50%, -50%); max-width: 500px; padding: 24px; border-radius: 12px;',
      'slide-in': 'bottom: 20px; right: -400px; max-width: 380px; padding: 20px; border-radius: 8px 0 0 8px;'
    };
    
    return baseStyles + positionStyles[config.style];
  };

  const getBannerHTML = () => {
    return \`
      <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px;">
        <div style="flex: 1; min-width: 200px;">
          <h3 style="margin: 0 0 8px 0; font-size: 16px; font-weight: 600;">\${config.title}</h3>
          <p style="margin: 0; font-size: 14px; opacity: 0.9; line-height: 1.4;">\${config.message}</p>
        </div>
        <div style="display: flex; gap: 8px; flex-wrap: wrap;">
          \${config.showDecline ? \`<button onclick="declineCookies()" style="padding: 8px 16px; border: 1px solid currentColor; background: transparent; color: inherit; font-size: 14px; border-radius: 4px; cursor: pointer;">\${config.declineText}</button>\` : ''}
          <button onclick="acceptCookies()" style="padding: 8px 16px; border: none; background: rgba(255,255,255,0.2); color: inherit; font-size: 14px; border-radius: 4px; cursor: pointer; font-weight: 500;">\${config.acceptText}</button>
        </div>
      </div>
    \`;
  };

  // Cookie management functions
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
    // Enable Google Analytics
    if (typeof gtag !== 'undefined') {
      gtag('consent', 'update', {
        'analytics_storage': 'granted'
      });
    }
    
    // Enable other tracking scripts
    document.querySelectorAll('script[data-consent="analytics"], script[data-consent="marketing"]').forEach(script => {
      const newScript = document.createElement('script');
      Array.from(script.attributes).forEach(attr => newScript.setAttribute(attr.name, attr.value));
      newScript.innerHTML = script.innerHTML;
      script.parentNode.replaceChild(newScript, script);
    });
  };

  const disableTracking = () => {
    // Disable Google Analytics
    if (typeof gtag !== 'undefined') {
      gtag('consent', 'update', {
        'analytics_storage': 'denied'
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

  const showBanner = () => {
    const banner = createBanner();
    document.body.appendChild(banner);
    
    // Animate slide-in banner
    if (config.style === 'slide-in') {
      setTimeout(() => {
        banner.style.right = '20px';
      }, 100);
    }
  };

  // Initialize
  if (!getCookie('cookie-consent')) {
    showBanner();
  } else if (getCookie('cookie-consent') === 'accepted') {
    enableTracking();
  }
})();
</script>`
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      // You could add a toast notification here
      alert('Code copied to clipboard!')
    })
  }

  const renderBannerPreview = () => {
    const containerClass = previewDevice === 'mobile' ? 'w-80 h-96' : 'w-full h-96'
    const bannerClass = `absolute ${bannerConfig.style === 'bottom-bar' ? 'bottom-0 left-0 right-0' :
      bannerConfig.style === 'top-bar' ? 'top-0 left-0 right-0' :
      bannerConfig.style === 'corner-box' ? 'bottom-4 right-4 max-w-xs' :
      bannerConfig.style === 'center-modal' ? 'top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 max-w-md' :
      'bottom-4 right-4 max-w-sm'} p-4 rounded-lg shadow-lg text-sm`

    return (
      <div className={`relative ${containerClass} bg-gray-100 border border-gray-300 rounded-lg overflow-hidden mx-auto`}>
        {/* Mockup website content */}
        <div className="p-4 space-y-4">
          <div className="h-4 bg-gray-300 rounded w-3/4"></div>
          <div className="h-4 bg-gray-300 rounded w-1/2"></div>
          <div className="h-20 bg-gray-200 rounded"></div>
          <div className="h-4 bg-gray-300 rounded w-2/3"></div>
        </div>

        {/* Banner preview */}
        <div
          className={bannerClass}
          style={{
            backgroundColor: bannerConfig.primaryColor,
            color: bannerConfig.textColor
          }}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <h3 className="font-semibold mb-2">{bannerConfig.title}</h3>
              <p className="text-xs opacity-90 leading-tight">{bannerConfig.message}</p>
            </div>
            <div className="flex flex-col gap-2 min-w-0">
              {bannerConfig.showDecline && (
                <button
                  className="px-3 py-1 text-xs border border-current rounded"
                  style={{ color: bannerConfig.textColor }}
                >
                  {bannerConfig.declineText}
                </button>
              )}
              <button
                className="px-3 py-1 text-xs rounded font-medium"
                style={{
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  color: bannerConfig.textColor
                }}
              >
                {bannerConfig.acceptText}
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">Consent Banner Designer</h2>
        <div className="flex items-center space-x-3">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setPreviewDevice('desktop')}
              className={`p-2 rounded ${previewDevice === 'desktop' ? 'bg-white shadow-sm' : ''}`}
            >
              <ComputerDesktopIcon className="w-4 h-4" />
            </button>
            <button
              onClick={() => setPreviewDevice('mobile')}
              className={`p-2 rounded ${previewDevice === 'mobile' ? 'bg-white shadow-sm' : ''}`}
            >
              <DevicePhoneMobileIcon className="w-4 h-4" />
            </button>
          </div>
          <button
            onClick={() => setShowCodeModal(true)}
            className="btn-primary flex items-center"
          >
            <DocumentTextIcon className="w-4 h-4 mr-2" />
            Get Code
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Configuration Panel */}
        <div className="space-y-6">
          {/* Tabs */}
          <div className="flex border-b border-gray-200">
            {[
              { id: 'design', name: 'Design', icon: PaintBrushIcon },
              { id: 'content', name: 'Content', icon: DocumentTextIcon },
              { id: 'behavior', name: 'Behavior', icon: Cog6ToothIcon }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-4 py-2 text-sm font-medium border-b-2 ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <tab.icon className="w-4 h-4 mr-2" />
                {tab.name}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === 'design' && (
            <div className="space-y-6">
              {/* Banner Style */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Banner Style</label>
                <div className="grid grid-cols-1 gap-3">
                  {bannerStyles.map((style) => (
                    <div
                      key={style.id}
                      onClick={() => updateConfig('style', style.id)}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                        bannerConfig.style === style.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-gray-900">{style.name}</h4>
                        {bannerConfig.style === style.id && (
                          <CheckCircleIcon className="w-5 h-5 text-blue-500" />
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{style.description}</p>
                      <div className="flex justify-center">
                        <div className={style.preview}>
                          {style.name}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Color Presets */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Color Presets</label>
                <div className="grid grid-cols-4 gap-3">
                  {presetColors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => {
                        updateConfig('primaryColor', color.primary)
                        updateConfig('textColor', color.text)
                      }}
                      className="flex flex-col items-center p-3 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
                    >
                      <div
                        className="w-8 h-8 rounded-full mb-2"
                        style={{ backgroundColor: color.primary }}
                      />
                      <span className="text-xs text-gray-600">{color.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Colors */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Background Color</label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="color"
                      value={bannerConfig.primaryColor}
                      onChange={(e) => updateConfig('primaryColor', e.target.value)}
                      className="w-10 h-10 rounded border border-gray-300"
                    />
                    <input
                      type="text"
                      value={bannerConfig.primaryColor}
                      onChange={(e) => updateConfig('primaryColor', e.target.value)}
                      className="flex-1 text-sm border border-gray-300 rounded px-3 py-2"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Text Color</label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="color"
                      value={bannerConfig.textColor}
                      onChange={(e) => updateConfig('textColor', e.target.value)}
                      className="w-10 h-10 rounded border border-gray-300"
                    />
                    <input
                      type="text"
                      value={bannerConfig.textColor}
                      onChange={(e) => updateConfig('textColor', e.target.value)}
                      className="flex-1 text-sm border border-gray-300 rounded px-3 py-2"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'content' && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                <input
                  type="text"
                  value={bannerConfig.title}
                  onChange={(e) => updateConfig('title', e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:border-blue-500 focus:outline-none"
                  placeholder="Banner title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea
                  value={bannerConfig.message}
                  onChange={(e) => updateConfig('message', e.target.value)}
                  rows={4}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:border-blue-500 focus:outline-none"
                  placeholder="Cookie consent message"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Accept Button Text</label>
                  <input
                    type="text"
                    value={bannerConfig.acceptText}
                    onChange={(e) => updateConfig('acceptText', e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Decline Button Text</label>
                  <input
                    type="text"
                    value={bannerConfig.declineText}
                    onChange={(e) => updateConfig('declineText', e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:border-blue-500 focus:outline-none"
                    disabled={!bannerConfig.showDecline}
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'behavior' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-medium text-gray-900">Show Decline Button</h4>
                  <p className="text-sm text-gray-600">Allow users to decline non-essential cookies</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={bannerConfig.showDecline}
                    onChange={(e) => updateConfig('showDecline', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <h4 className="text-sm font-medium text-yellow-800 mb-2">Legal Requirement</h4>
                <p className="text-sm text-yellow-700">
                  Under GDPR and similar privacy laws, you must provide users with a genuine choice to decline non-essential cookies.
                  Hiding the decline button may not be compliant in all jurisdictions.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Preview Panel */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Live Preview</h3>
          {renderBannerPreview()}
        </div>
      </div>

      {/* Installation Code Modal */}
      {showCodeModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Installation Code</h3>
                <button
                  onClick={() => setShowCodeModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-900 mb-2">Step 1: Add this script to your website's &lt;head&gt; section</h4>
                <div className="relative">
                  <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-sm overflow-x-auto max-h-96 overflow-y-auto">
                    <code>{generateScript()}</code>
                  </pre>
                  <button
                    onClick={() => copyToClipboard(generateScript())}
                    className="absolute top-2 right-2 p-2 bg-gray-700 hover:bg-gray-600 rounded text-white"
                  >
                    <ClipboardDocumentIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="text-sm font-medium text-blue-800 mb-2">Important Notes:</h4>
                <ul className="text-sm text-blue-700 space-y-1 list-disc list-inside">
                  <li>The banner will automatically appear to new visitors</li>
                  <li>User consent preferences are stored in cookies</li>
                  <li>The script includes consent management for Google Analytics</li>
                  <li>Add <code className="bg-blue-100 px-1 rounded">data-consent="analytics"</code> or <code className="bg-blue-100 px-1 rounded">data-consent="marketing"</code> attributes to scripts that require consent</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
