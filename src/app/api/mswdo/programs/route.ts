import { NextRequest, NextResponse } from "next/server"

const LARAVEL_API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api"

// GET all programs
export async function GET(request: NextRequest) {
  try {
    const token = request.headers.get("authorization") || request.cookies.get("auth_token")?.value

    console.log("Fetching from:", `${LARAVEL_API_URL}/mswdo/programs`)

    const response = await fetch(`${LARAVEL_API_URL}/mswdo/programs`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        ...(token && { "Authorization": `Bearer ${token}` }),
      },
      cache: 'no-store'
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error("Laravel API error:", errorText)
      
      let errorMessage = "Failed to fetch programs"
      try {
        const errorJson = JSON.parse(errorText)
        errorMessage = errorJson.message || errorMessage
      } catch (e) {
        // If not JSON, use text as message
        errorMessage = errorText || errorMessage
      }
      
      return NextResponse.json(
        { message: errorMessage },
        { status: response.status }
      )
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error("Error fetching programs:", error)
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Internal server error" },
      { status: 500 }
    )
  }
}

// POST create new program
export async function POST(request: NextRequest) {
  try {
    const token = request.headers.get("authorization") || request.cookies.get("auth_token")?.value
    const body = await request.json()

    console.log("Posting to:", `${LARAVEL_API_URL}/mswdo/programs`)
    console.log("Request body:", body)

    const response = await fetch(`${LARAVEL_API_URL}/mswdo/programs`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        ...(token && { "Authorization": `Bearer ${token}` }),
      },
      body: JSON.stringify(body),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error("Laravel API error:", errorText)
      
      let errorMessage = "Failed to create program"
      try {
        const errorJson = JSON.parse(errorText)
        errorMessage = errorJson.message || errorMessage
      } catch (e) {
        errorMessage = errorText || errorMessage
      }
      
      return NextResponse.json(
        { message: errorMessage },
        { status: response.status }
      )
    }

    const data = await response.json()
    return NextResponse.json(data, { status: 201 })
  } catch (error) {
    console.error("Error creating program:", error)
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Internal server error" },
      { status: 500 }
    )
  }
}