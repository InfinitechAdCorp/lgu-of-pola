// app/api/mao/[id]/route.ts
import { NextResponse } from 'next/server'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/mao/assessments/${id}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        cache: 'no-store'
      }
    )

    if (!response.ok) {
      throw new Error('Failed to fetch assessment')
    }

    const result = await response.json()
    return NextResponse.json(result)
  } catch (error) {
    console.error('MAO API Error:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to fetch assessment', error: String(error) },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/mao/assessments/${id}`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(body)
      }
    )

    if (!response.ok) {
      throw new Error('Failed to update assessment')
    }

    const result = await response.json()
    return NextResponse.json(result)
  } catch (error) {
    console.error('MAO API Error:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to update assessment', error: String(error) },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/mao/assessments/${id}`,
      {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        }
      }
    )

    if (!response.ok) {
      throw new Error('Failed to delete assessment')
    }

    const result = await response.json()
    return NextResponse.json(result)
  } catch (error) {
    console.error('MAO API Error:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to delete assessment', error: String(error) },
      { status: 500 }
    )
  }
}