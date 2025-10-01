import { NextRequest, NextResponse } from 'next/server'

// Mock database for banner configurations and website data
let bannerConfigurations: any[] = [
  {
    siteId: 'w_1',
    banner: {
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
    },
    cookies: [
      {
        name: '_ga',
        category: 'analytics',
        provider: 'Google Analytics',
        description: 'Used to distinguish users and sessions',
        duration: '2 years'
      },
      {
        name: '_fbp',
        category: 'marketing',
        provider: 'Facebook',
        description: 'Facebook Pixel cookie for conversion tracking',
        duration: '3 months'
      },
      {
        name: 'PHPSESSID',
        category: 'necessary',
        provider: 'Website',
        description: 'Preserves user session state',
        duration: 'Session'
      }
    ]
  }
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const siteId = searchParams.get('site_id')

    if (!siteId) {
      return NextResponse.json(
        { error: 'Missing site_id parameter' },
        { status: 400 }
      )
    }

    // Find configuration for this site
    const config = bannerConfigurations.find(c => c.siteId === siteId)

    if (!config) {
      // Return default configuration if none found
      const defaultConfig = {
        banner: {
          style: 'bottom-bar',
          primaryColor: '#3b82f6',
          textColor: '#374151',
          backgroundColor: '#ffffff',
          title: 'We use cookies',
          message: 'This website uses cookies to enhance your browsing experience. By continuing to use this site, you consent to our use of cookies.',
          acceptText: 'Accept All',
          declineText: 'Decline',
          showDecline: true,
          showSettings: false,
          position: 'bottom-left',
          animation: 'slide'
        },
        cookies: [
          {
            name: 'session',
            category: 'necessary',
            provider: 'Website',
            description: 'Essential for website functionality',
            duration: 'Session'
          }
        ]
      }

      return NextResponse.json(defaultConfig, {
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET',
          'Cache-Control': 'public, max-age=300' // Cache for 5 minutes
        }
      })
    }

    return NextResponse.json({
      banner: config.banner,
      cookies: config.cookies
    }, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET',
        'Cache-Control': 'public, max-age=300'
      }
    })

  } catch (error) {
    console.error('Error serving banner config:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
