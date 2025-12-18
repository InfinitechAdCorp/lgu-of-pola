// app/api/omd/route.ts
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search')
    const status = searchParams.get('status')
    const priority = searchParams.get('priority')
    const type = searchParams.get('type')
    
    let url = `${process.env.NEXT_PUBLIC_API_URL}/omd/operations?`
    
    if (search) url += `search=${search}&`
    if (status) url += `status=${status}&`
    if (priority) url += `priority=${priority}&`
    if (type) url += `type=${type}&`

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      cache: 'no-store'
    })

    if (!response.ok) {
      throw new Error('Failed to fetch disaster operations')
    }

    const result = await response.json()
    return NextResponse.json(result)
  } catch (error) {
    console.error('OMD API Error:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to fetch disaster operations', error: String(error) },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/omd/operations`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(body)
      }
    )

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.message || 'Failed to create disaster operation')
    }

    const result = await response.json()
    return NextResponse.json(result, { status: 201 })
  } catch (error) {
    console.error('OMD API Error:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to create disaster operation', error: String(error) },
      { status: 500 }
    )
  }
}