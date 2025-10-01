import { NextRequest, NextResponse } from 'next/server'

// Mock database for demo purposes
let savedPolicies: any[] = []

export async function POST(request: NextRequest) {
  try {
    const { websiteId, policies, formData } = await request.json()

    // In production, this would save to your actual database
    const policyRecord = {
      id: Date.now().toString(),
      websiteId,
      policies,
      formData,
      createdAt: new Date().toISOString(),
      version: '1.0'
    }

    // Remove any existing policies for this website
    savedPolicies = savedPolicies.filter(p => p.websiteId !== websiteId)

    // Add the new policy record
    savedPolicies.push(policyRecord)

    return NextResponse.json({
      success: true,
      message: 'Policies saved successfully',
      policyId: policyRecord.id
    })
  } catch (error) {
    console.error('Error saving policies:', error)
    return NextResponse.json(
      { error: 'Failed to save policies' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const websiteId = searchParams.get('websiteId')

    if (!websiteId) {
      return NextResponse.json({ error: 'Website ID required' }, { status: 400 })
    }

    const policy = savedPolicies.find(p => p.websiteId === websiteId)

    if (!policy) {
      return NextResponse.json({ error: 'No policies found for this website' }, { status: 404 })
    }

    return NextResponse.json({ policy })
  } catch (error) {
    console.error('Error fetching policies:', error)
    return NextResponse.json(
      { error: 'Failed to fetch policies' },
      { status: 500 }
    )
  }
}
