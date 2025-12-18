// app/api/omd/[id]/status/route.ts
import { NextResponse } from "next/server"

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const body = await request.json()

    // Validate status
    const validStatuses = ["Active", "Resolved", "Monitoring"]
    if (!body.status || !validStatuses.includes(body.status)) {
      return NextResponse.json({ success: false, message: "Invalid status value" }, { status: 400 })
    }

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/omd/operations/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ status: body.status }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error("Laravel API Error:", errorText)
      throw new Error("Failed to update operation status")
    }

    const result = await response.json()
    return NextResponse.json(result)
  } catch (error) {
    console.error("OMD Status Update Error:", error)
    return NextResponse.json(
      { success: false, message: "Failed to update status", error: String(error) },
      { status: 500 },
    )
  }
}
