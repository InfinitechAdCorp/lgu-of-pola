import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const queryString = searchParams.toString()
    
    const url = `${process.env.NEXT_PUBLIC_API_URL}/mao/assessments${queryString ? `?${queryString}` : ''}`
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      cache: 'no-store'
    })

    if (!response.ok) {
      throw new Error('Failed to fetch assessments')
    }

    const result = await response.json()
    
    // Return data directly without pagination for simplicity
    // If you need pagination, you can modify the frontend to handle it
    return NextResponse.json({
      success: result.success,
      data: result.data || [],
      pagination: result.pagination
    })
  } catch (error) {
    console.error('MAO API Error:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to fetch assessments', error: String(error) },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/mao/assessments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(body)
    })

    if (!response.ok) {
      throw new Error('Failed to create assessment')
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error('MAO API Error:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to create assessment', error: String(error) },
      { status: 500 }
    )
  }
}