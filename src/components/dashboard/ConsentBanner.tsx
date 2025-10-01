'use client'

import { useState, useEffect } from 'react'
import {
  EyeIcon,
  PaintBrushIcon,
  Cog6ToothIcon,
  CheckIcon,
  DevicePhoneMobileIcon,
  ComputerDesktopIcon
} from '@heroicons/react/24/outline'
import { Website } from '@/types'

interface BannerConfig {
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

interface ConsentBannerProps {
  website: Website
}

export default function ConsentBanner({ website }: ConsentBannerProps) {
  const [config, setConfig] = useState<BannerConfig>({
    style: 'bottom-bar',
    primaryColor: '#3b82f6',
    textColor: '#374151',
    backgroundColor: '#ffffff',
    title: 'We use cookies',
    message: 'This website uses cookies to enhance your browsing experience and provide personalized content. By continuing to use this site, you consent to our use of cookies.',
    acceptText: 'Accept All',
    declineText: 'Decline',
    showDecline: true,
    showSettings: true,
    position: 'bottom-left',
    animation: 'slide'
  })

  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop')
  const [isSaving, setIsSaving] = useState(false)
  const [activeTab, setActiveTab] = useState<'design' | 'content' | 'behavior'>('design')

  useEffect(() => {
    // Load existing banner config if available
    if (website.banner) {
      setConfig(prev => ({ ...prev, ...website.banner }))
    }
  }, [website])

  const handleConfigChange = (key: keyof BannerConfig, value: any) => {
    setConfig(prev => ({ ...prev, [key]: value }))
  }

  const saveBannerConfig = async () => {
    setIsSaving(true)
    try {
      const response = await fetch('/api/banner/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          websiteId: website.id,
          config
        })
      })

      if (response.ok) {
        // Show success message
      }
    } catch (error) {
      console.error('Error saving banner config:', error)
    }
    setIsSaving(false)
  }

  const BannerPreview = () => {
    const bannerStyles = {
      'bottom-bar': 'fixed bottom-0 left-0 right-0 p-4',
      'top-bar': 'fixed top-0 left-0 right-0 p-4',
      'modal': 'fixed inset-0 flex items-center justify-center p-4 bg-black bg-opacity-50',
      'corner-popup': `fixed ${config.position.includes('bottom') ? 'bottom-4' : 'top-4'} ${config.position.includes('right') ? 'right-4' : 'left-4'} max-w-sm`
    }

    const contentStyle = {
      backgroundColor: config.backgroundColor,
      color: config.textColor,
      borderRadius: config.style === 'corner-popup' ? '12px' : '0'
    }

    return (
      <div className={`${bannerStyles[config.style]} z-50 shadow-lg border-t transition-all duration-300`} style={contentStyle}>
        <div className={`${config.style === 'modal' ? 'bg-white rounded-lg p-6 max-w-md mx-auto' : ''}`}>
          <div className="flex flex-col space-y-4">
            {config.title && (
              <h3 className="text-lg font-semibold" style={{ color: config.textColor }}>
                {config.title}
              </h3>
            )}

            <p className="text-sm leading-relaxed" style={{ color: config.textColor }}>
              {config.message}
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                className="px-4 py-2 rounded-md text-sm font-medium text-white transition-colors"
                style={{ backgroundColor: config.primaryColor }}
              >
                {config.acceptText}
              </button>

              {config.showDecline && (
                <button
                  className="px-4 py-2 rounded-md text-sm font-medium border transition-colors"
                  style={{
                    borderColor: config.primaryColor,
                    color: config.primaryColor
                  }}
                >
                  {config.declineText}
                </button>
              )}

              {config.showSettings && (
                <button
                  className="px-4 py-2 rounded-md text-sm font-medium underline transition-colors"
                  style={{ color: config.textColor }}
                >
                  Customize Settings
                </button>
              )}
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
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Consent Banner</h3>
          <p className="text-sm text-gray-600">
            Customize your cookie consent banner with live preview
          </p>
        </div>
        <button
          onClick={saveBannerConfig}
          disabled={isSaving}
          className="btn-primary disabled:opacity-50"
        >
          {isSaving ? 'Saving...' : 'Save Banner Settings'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Configuration Panel */}
        <div className="space-y-6">
          {/* Tabs */}
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { key: 'design', label: 'Design', icon: PaintBrushIcon },
                { key: 'content', label: 'Content', icon: Cog6ToothIcon },
                { key: 'behavior', label: 'Behavior', icon: EyeIcon }
              ].map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key as any)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                    activeTab === key
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="bg-white border rounded-lg p-6">
            {activeTab === 'design' && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Banner Style
                  </label>
                  <select
                    value={config.style}
                    onChange={(e) => handleConfigChange('style', e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  >
                    <option value="bottom-bar">Bottom Bar</option>
                    <option value="top-bar">Top Bar</option>
                    <option value="modal">Modal Dialog</option>
                    <option value="corner-popup">Corner Popup</option>
                  </select>
                </div>

                {config.style === 'corner-popup' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Position
                    </label>
                    <select
                      value={config.position}
                      onChange={(e) => handleConfigChange('position', e.target.value)}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      <option value="bottom-left">Bottom Left</option>
                      <option value="bottom-right">Bottom Right</option>
                      <option value="top-left">Top Left</option>
                      <option value="top-right">Top Right</option>
                    </select>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Primary Color
                    </label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="color"
                        value={config.primaryColor}
                        onChange={(e) => handleConfigChange('primaryColor', e.target.value)}
                        className="w-12 h-10 border border-gray-300 rounded-md cursor-pointer"
                      />
                      <input
                        type="text"
                        value={config.primaryColor}
                        onChange={(e) => handleConfigChange('primaryColor', e.target.value)}
                        className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                        placeholder="#3b82f6"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Text Color
                    </label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="color"
                        value={config.textColor}
                        onChange={(e) => handleConfigChange('textColor', e.target.value)}
                        className="w-12 h-10 border border-gray-300 rounded-md cursor-pointer"
                      />
                      <input
                        type="text"
                        value={config.textColor}
                        onChange={(e) => handleConfigChange('textColor', e.target.value)}
                        className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                        placeholder="#374151"
                      />
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Background Color
                    </label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="color"
                        value={config.backgroundColor}
                        onChange={(e) => handleConfigChange('backgroundColor', e.target.value)}
                        className="w-12 h-10 border border-gray-300 rounded-md cursor-pointer"
                      />
                      <input
                        type="text"
                        value={config.backgroundColor}
                        onChange={(e) => handleConfigChange('backgroundColor', e.target.value)}
                        className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                        placeholder="#ffffff"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'content' && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Banner Title
                  </label>
                  <input
                    type="text"
                    value={config.title}
                    onChange={(e) => handleConfigChange('title', e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder="We use cookies"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Banner Message
                  </label>
                  <textarea
                    value={config.message}
                    onChange={(e) => handleConfigChange('message', e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    rows={4}
                    placeholder="This website uses cookies to enhance your browsing experience..."
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Accept Button Text
                    </label>
                    <input
                      type="text"
                      value={config.acceptText}
                      onChange={(e) => handleConfigChange('acceptText', e.target.value)}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      placeholder="Accept All"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Decline Button Text
                    </label>
                    <input
                      type="text"
                      value={config.declineText}
                      onChange={(e) => handleConfigChange('declineText', e.target.value)}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      placeholder="Decline"
                      disabled={!config.showDecline}
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'behavior' && (
              <div className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <label className="text-sm font-medium text-gray-900">Show Decline Button</label>
                      <p className="text-xs text-gray-500">Allow users to decline non-essential cookies</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={config.showDecline}
                        onChange={(e) => handleConfigChange('showDecline', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <label className="text-sm font-medium text-gray-900">Show Settings Link</label>
                      <p className="text-xs text-gray-500">Allow users to customize cookie preferences</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={config.showSettings}
                        onChange={(e) => handleConfigChange('showSettings', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Animation Style
                  </label>
                  <select
                    value={config.animation}
                    onChange={(e) => handleConfigChange('animation', e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  >
                    <option value="fade">Fade In</option>
                    <option value="slide">Slide In</option>
                    <option value="bounce">Bounce In</option>
                  </select>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Preview Panel */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-medium text-gray-900">Live Preview</h4>
            <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setPreviewDevice('desktop')}
                className={`p-2 rounded-md ${previewDevice === 'desktop' ? 'bg-white shadow-sm' : ''}`}
              >
                <ComputerDesktopIcon className="w-4 h-4" />
              </button>
              <button
                onClick={() => setPreviewDevice('mobile')}
                className={`p-2 rounded-md ${previewDevice === 'mobile' ? 'bg-white shadow-sm' : ''}`}
              >
                <DevicePhoneMobileIcon className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className={`relative border rounded-lg overflow-hidden bg-gray-50 ${previewDevice === 'mobile' ? 'max-w-sm mx-auto' : ''}`}>
            <div className={`${previewDevice === 'mobile' ? 'h-96' : 'h-64'} relative`}>
              {/* Mock Website Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <div className="h-4 bg-gray-200 rounded mb-4"></div>
                  <div className="h-3 bg-gray-100 rounded mb-2"></div>
                  <div className="h-3 bg-gray-100 rounded mb-2"></div>
                  <div className="h-3 bg-gray-100 rounded w-2/3"></div>
                </div>
              </div>

              {/* Banner Preview */}
              <BannerPreview />
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h5 className="text-sm font-medium text-blue-900 mb-2">Preview Tips</h5>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Changes are reflected instantly in the preview</li>
              <li>• Test both desktop and mobile views</li>
              <li>• Ensure text is readable against your background</li>
              <li>• Consider your website's existing color scheme</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
