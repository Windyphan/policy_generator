import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { websiteId, url } = await request.json()

    if (!websiteId || !url) {
      return NextResponse.json(
        { error: 'Website ID and URL are required' },
        { status: 400 }
      )
    }

    // Simulate script verification by checking the website
    // In production, this would make an actual HTTP request to the user's website
    // and parse the HTML to look for the script tag

    try {
      // Mock verification process
      await new Promise(resolve => setTimeout(resolve, 2000)) // Simulate network delay

      const siteId = `w_${websiteId}`
      const expectedScript = `data-site-id="${siteId}"`

      // In production, you would:
      // 1. Fetch the HTML content from the user's URL
      // 2. Parse the HTML and look for script tags
      // 3. Check if any script tag contains the expected data-site-id
      // 4. Verify the script src matches your CDN URL

      // For demo purposes, we'll randomly return success/failure
      const isInstalled = Math.random() > 0.3 // 70% success rate for demo

      if (isInstalled) {
        // Update website record to mark as installed
        // In production: UPDATE websites SET is_installed = true WHERE id = websiteId

        return NextResponse.json({
          verified: true,
          message: 'Script successfully detected on your website',
          details: {
            scriptFound: true,
            siteIdMatch: true,
            cdnUrlCorrect: true,
            lastChecked: new Date().toISOString()
          }
        })
      } else {
        return NextResponse.json({
          verified: false,
          error: 'Script not found on the specified URL',
          suggestions: [
            'Ensure the script is placed in the <head> section',
            'Check that the website URL is correct and accessible',
            'Clear browser cache and try again',
            'Verify there are no JavaScript errors preventing the script from loading'
          ]
        })
      }
    } catch (fetchError) {
      return NextResponse.json({
        verified: false,
        error: 'Unable to access the website. Please check the URL and try again.',
        details: {
          networkError: true,
          message: 'The website may be down or the URL may be incorrect'
        }
      })
    }
  } catch (error) {
    console.error('Error verifying installation:', error)
    return NextResponse.json(
      { error: 'Failed to verify installation' },
      { status: 500 }
    )
  }
}
