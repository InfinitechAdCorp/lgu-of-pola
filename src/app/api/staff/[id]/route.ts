// app/api/staff/[id]/route.ts

import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'

interface RouteParams {
  params: Promise<{ id: string }>
}

// Helper function to get auth headers
async function getAuthHeaders(request: NextRequest) {
  const cookieStore = await cookies()
  const token = cookieStore.get('token')?.value
  
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  }

  // Add Bearer token if exists
  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  // Forward all cookies for session-based auth
  const cookieHeader = request.headers.get('Cookie')
  if (cookieHeader) {
    headers['Cookie'] = cookieHeader
  }

  return headers
}

export async function GET(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    const { id } = await params
    const headers = await getAuthHeaders(request)

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/staff/${id}`, {
      headers,
      credentials: 'include',
    })

    const responseText = await response.text()
    
    let data
    try {
      data = JSON.parse(responseText)
    } catch {
      return NextResponse.json(
        { message: 'Invalid response from server' },
        { status: 500 }
      )
    }

    if (!response.ok) {
      return NextResponse.json(data, { status: response.status })
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error('Staff GET error:', error)
    return NextResponse.json(
      { message: 'Failed to fetch staff member' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    const { id } = await params
    const body = await request.json()
    const headers = await getAuthHeaders(request)

    console.log('PUT Request to:', `${process.env.NEXT_PUBLIC_API_URL}/staff/${id}`)
    console.log('Headers:', headers)

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/staff/${id}`, {
      method: 'PUT',
      headers,
      credentials: 'include',
      body: JSON.stringify(body),
    })

    console.log('Response status:', response.status)

    const responseText = await response.text()
    console.log('Response:', responseText.substring(0, 200))
    
    let data
    try {
      data = JSON.parse(responseText)
    } catch (parseError) {
      console.error('JSON parse error:', parseError)
      return NextResponse.json(
        { 
          message: 'Invalid response from server',
          details: responseText.substring(0, 200)
        },
        { status: 500 }
      )
    }

    if (!response.ok) {
      return NextResponse.json(data, { status: response.status })
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error('Staff PUT error:', error)
    return NextResponse.json(
      { 
        message: 'Failed to update staff member',
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    const { id } = await params
    const headers = await getAuthHeaders(request)

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/staff/${id}`, {
      method: 'DELETE',
      headers,
      credentials: 'include',
    })

    const responseText = await response.text()
    
    let data
    try {
      data = JSON.parse(responseText)
    } catch {
      return NextResponse.json(
        { message: 'Invalid response from server' },
        { status: 500 }
      )
    }

    if (!response.ok) {
      return NextResponse.json(data, { status: response.status })
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error('Staff DELETE error:', error)
    return NextResponse.json(
      { message: 'Failed to delete staff member' },
      { status: 500 }
    )
  }
}