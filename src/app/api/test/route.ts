//export const revalidate = 0

import { cookies } from "next/headers"

export async function GET() {
  cookies()
  const url =  `${process.env.NEXT_PUBLIC_API_URL}/status`
  try {
    const before = Date.now()
    await fetch(url)
    const elapesedMs = Date.now() - before
    return Response.json({ url, elapesedMs })
    
  } catch (error: any) {
    return Response.json({ error: error.message })
  }
}