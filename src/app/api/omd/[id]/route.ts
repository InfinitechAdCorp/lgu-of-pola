import { NextResponse } from "next/server"

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/omd/operations/${id}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      cache: "no-store",
    })

    if (!response.ok) {
      throw new Error("Failed to fetch disaster operation")
    }

    const result = await response.json()
    return NextResponse.json(result)
  } catch (error) {
    console.error("OMD API Error:", error)
    return NextResponse.json(
      { success: false, message: "Failed to fetch disaster operation", error: String(error) },
      { status: 500 },
    )
  }
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const body = await request.json()

    console.log("[v0] Updating operation ID:", id)
    console.log("[v0] Request body:", JSON.stringify(body, null, 2))

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/omd/operations/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
    })

    console.log("[v0] Backend response status:", response.status)
    console.log("[v0] Backend response headers:", Object.fromEntries(response.headers.entries()))

    const result = await response.json()

    console.log("[v0] Backend response body:", JSON.stringify(result, null, 2))

    if (!response.ok) {
      return NextResponse.json(
        {
          success: false,
          message: result.message || "Failed to update disaster operation",
          errors: result.errors || null,
          details: result,
        },
        { status: response.status },
      )
    }

    return NextResponse.json(result)
  } catch (error) {
    console.error("[v0] OMD API Error:", error)
    return NextResponse.json(
      { success: false, message: "Failed to update disaster operation", error: String(error) },
      { status: 500 },
    )
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/omd/operations/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    })

    if (!response.ok) {
      throw new Error("Failed to delete disaster operation")
    }

    const result = await response.json()
    return NextResponse.json(result)
  } catch (error) {
    console.error("OMD API Error:", error)
    return NextResponse.json(
      { success: false, message: "Failed to delete disaster operation", error: String(error) },
      { status: 500 },
    )
  }
}
